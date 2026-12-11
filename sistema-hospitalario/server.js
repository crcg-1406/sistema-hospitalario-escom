const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const { spawn } = require('node:child_process');
const { URL } = require('node:url');
const { DatabaseSync } = require('node:sqlite');

const PORT = process.env.PORT || 3000;
const DB_DIR = path.join(__dirname, 'database');
const DB_PATH = process.env.HOSPITAL_TEST_DATABASE === 'memory'
  ? ':memory:'
  : path.join(DB_DIR, 'hospital.db');
const SCHEMA_PATH = path.join(DB_DIR, 'schema.sql');
const PUBLIC_DIR = path.join(__dirname, 'public');
const LOGS_DIR = path.join(__dirname, 'logs');
const ACCESS_LOG_PATH = path.join(LOGS_DIR, 'accesos.log');

if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}
if (!fs.existsSync(LOGS_DIR)) {
  fs.mkdirSync(LOGS_DIR, { recursive: true });
}

const db = new DatabaseSync(DB_PATH);
db.exec('PRAGMA foreign_keys = ON;');

// ============================================================================
// FUNCIONES AUXILIARES DE NEGOCIO (REGLAS RN-01 A RN-12)
// ============================================================================

function calcularEdad(fechaNacimientoStr) {
  const hoy = new Date();
  const nac = new Date(fechaNacimientoStr + 'T00:00:00');
  let edad = hoy.getFullYear() - nac.getFullYear();
  const m = hoy.getMonth() - nac.getMonth();
  if (m < 0 || (m === 0 && hoy.getDate() < nac.getDate())) {
    edad--;
  }
  return Math.max(0, edad);
}

// RN-02: Clasificación automática de Cartilla Médica por edad
// <12: Menores de edad o infantes (ID 1)
// 12-17: Adolescentes (ID 2)
// 18-39: Adultos jóvenes (ID 3)
// 40-64: Adultos de mediana edad (ID 4)
// >=65: Adultos mayores (ID 5)
function obtenerIdCategoriaCartilla(edad) {
  if (edad < 12) return 1;
  if (edad < 18) return 2;
  if (edad < 40) return 3;
  if (edad < 65) return 4;
  return 5;
}

function sumarMinutosHora(horaStr, minutos) {
  const [hh, mm] = horaStr.split(':').map(Number);
  const totalMin = hh * 60 + mm + Number(minutos);
  const nh = Math.floor(totalMin / 60);
  const nm = totalMin % 60;
  return `${String(nh).padStart(2, '0')}:${String(nm).padStart(2, '0')}`;
}

function horaAMinutos(horaStr) {
  const [hh, mm] = horaStr.split(':').map(Number);
  return hh * 60 + mm;
}

function horarioConsultaValido(tipo, inicio, fin) {
  if (tipo === 'GENERAL') return inicio >= '09:00' && fin <= '16:00';
  if (tipo === 'ESPECIALIDAD') {
    return (inicio >= '09:00' && fin <= '14:00') || (inicio >= '15:00' && fin <= '20:00');
  }
  return false;
}

function buscarTraslape(fecha, inicio, fin, idMedico, idPaciente, idExcluir = 0) {
  return db.prepare(`
    SELECT folio_cita, hora_inicio, hora_fin
    FROM citas
    WHERE fecha_cita = ?
      AND estado IN ('PROGRAMADA', 'REPROGRAMADA')
      AND (id_medico = ? OR id_paciente = ?)
      AND id_cita <> ?
      AND hora_inicio < ? AND hora_fin > ?
    LIMIT 1
  `).get(fecha, idMedico, idPaciente, idExcluir, fin, inicio);
}

function responderTraslape(res, cita) {
  return sendJson(res, 409, {
    error_id: 'ERR-04',
    mensaje: `Conflicto de horario con la cita ${cita.folio_cita} (${cita.hora_inicio} - ${cita.hora_fin}). El médico o el paciente ya tiene una cita en ese horario.`
  });
}

function esDiaLaboralLunesAViernes(fechaStr) {
  const d = new Date(fechaStr + 'T12:00:00');
  const day = d.getDay(); // 0 = Domingo, 6 = Sábado
  return day >= 1 && day <= 5;
}

function obtenerFechaHoyLocal() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function validarFechaYHoraNoPasada(fechaStr, horaStr) {
  const fecha = new Date(fechaStr + 'T00:00:00Z');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fechaStr) || Number.isNaN(fecha.getTime()) ||
      fecha.toISOString().slice(0, 10) !== fechaStr || !/^([01]\d|2[0-3]):[0-5]\d$/.test(horaStr)) {
    return 'Seleccione una fecha y hora válidas.';
  }
  const hoy = obtenerFechaHoyLocal();
  if (fechaStr < hoy) {
    return `ERR-03: No se pueden agendar ni reprogramar citas en fechas pasadas (${fechaStr} es anterior a hoy ${hoy}).`;
  }
  if (fechaStr === hoy && horaStr) {
    const now = new Date();
    const minActuales = now.getHours() * 60 + now.getMinutes();
    if (horaAMinutos(horaStr) <= minActuales) {
      return `ERR-03: La hora seleccionada (${horaStr}) ya transcurrió el día de hoy. Elija un horario futuro.`;
    }
  }
  return null;
}

function sumar72HorasNaturales(fechaStr) {
  const d = new Date(fechaStr + 'T12:00:00');
  d.setDate(d.getDate() + 3);
  return d.toISOString().split('T')[0];
}

// ============================================================================
// INICIALIZACIÓN Y DATOS SEMILLA (SEED)
// ============================================================================
function initDatabase() {
  const schemaSql = fs.readFileSync(SCHEMA_PATH, 'utf8');
  db.exec(schemaSql);

  const countParentesco = db.prepare('SELECT COUNT(*) as c FROM cat_parentesco').get().c;
  if (countParentesco === 0) {
    const insPar = db.prepare('INSERT INTO cat_parentesco (id_parentesco, codigo, descripcion) VALUES (?, ?, ?)');
    insPar.run(1, 1, '1 - Titular (Derechohabiente principal)');
    insPar.run(2, 2, '2 - Esposa o Cónyuge');
    insPar.run(3, 3, '3 - Hijos');
    insPar.run(4, 4, '4 - Padres');
    insPar.run(5, 5, '5 - Hermanos');
  }

  const countCat = db.prepare('SELECT COUNT(*) as c FROM cat_categoria_cartilla').get().c;
  if (countCat === 0) {
    const insCat = db.prepare(
      'INSERT INTO cat_categoria_cartilla (id_categoria, clave, nombre, edad_min, edad_max, descripcion) VALUES (?, ?, ?, ?, ?, ?)'
    );
    insCat.run(1, 'CART-INF', 'Menores de Edad / Infantes', 0, 11, 'Cartilla pediátrica e infantil (0 a 11 años)');
    insCat.run(2, 'CART-ADO', 'Adolescentes', 12, 17, 'Cartilla del adolescente (12 a 17 años)');
    insCat.run(3, 'CART-ADU-JOV', 'Adultos Jóvenes', 18, 39, 'Cartilla de adulto joven (18 a 39 años)');
    insCat.run(4, 'CART-ADU-MED', 'Adultos de Mediana Edad', 40, 64, 'Cartilla de adulto de mediana edad (40 a 64 años)');
    insCat.run(5, 'CART-ADU-MAY', 'Adultos Mayores', 65, 130, 'Cartilla geriátrica de adulto mayor (65 años y más)');
  }

  // Mínimo 20 especialidades médicas requeridas por el profesor (insertamos 22)
  const countEsp = db.prepare('SELECT COUNT(*) as c FROM cat_especialidades').get().c;
  if (countEsp === 0) {
    const especialidades = [
      ['ESP-01', 'Cardiología', 1800],
      ['ESP-02', 'Pediatría', 1300],
      ['ESP-03', 'Ginecología y Obstetricia', 1500],
      ['ESP-04', 'Traumatología y Ortopedia', 1700],
      ['ESP-05', 'Neurología', 2000],
      ['ESP-06', 'Dermatología', 1400],
      ['ESP-07', 'Oftalmología', 1400],
      ['ESP-08', 'Otorrinolaringología', 1500],
      ['ESP-09', 'Psiquiatría', 1600],
      ['ESP-10', 'Oncología Médica', 2000],
      ['ESP-11', 'Nefrología', 1800],
      ['ESP-12', 'Urología', 1600],
      ['ESP-13', 'Gastroenterología', 1600],
      ['ESP-14', 'Endocrinología', 1500],
      ['ESP-15', 'Neumología', 1600],
      ['ESP-16', 'Reumatología', 1500],
      ['ESP-17', 'Geriatría', 1400],
      ['ESP-18', 'Medicina Interna', 1500],
      ['ESP-19', 'Cirugía General', 1900],
      ['ESP-20', 'Anestesiología', 1800],
      ['ESP-21', 'Angiología y Cirugía Vascular', 1850],
      ['ESP-22', 'Infectología', 1650]
    ];
    const insEsp = db.prepare(
      'INSERT INTO cat_especialidades (codigo, nombre, costo_consulta) VALUES (?, ?, ?)'
    );
    for (const [cod, nom, costo] of especialidades) {
      insEsp.run(cod, nom, costo);
    }
  }

  // Médicos Generales y Especialistas
  const countMed = db.prepare('SELECT COUNT(*) as c FROM medicos').get().c;
  if (countMed === 0) {
    const insMed = db.prepare(`
      INSERT INTO medicos (
        codigo_medico, nombre_completo, tipo_medico, id_especialidad,
        cedula_profesional, institucion_egreso, horario_inicio, horario_fin,
        telefono_contacto, honorarios_base, disponible
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    // Médicos Generales (Consulta de 09:00 a 16:00 L-V, Honorarios $500)
    insMed.run('MED-GEN-01', 'Dr. Alejandro Ramírez Mendoza', 'GENERAL', null, '7845123', 'Universidad Nacional Autónoma de México (UNAM)', '09:00', '16:00', '55-4123-8901', 500.0, 1);
    insMed.run('MED-GEN-02', 'Dra. Sofía Castellanos Vega', 'GENERAL', null, '8192034', 'Instituto Politécnico Nacional (IPN - ESM)', '09:00', '16:00', '55-4123-8902', 500.0, 1);
    insMed.run('MED-GEN-03', 'Dr. Héctor Morales Solís', 'GENERAL', null, '6938471', 'Universidad Autónoma Metropolitana (UAM)', '09:00', '16:00', '55-4123-8903', 500.0, 1);

    // Médicos Especialistas para agendar citas con referencia (09:00-14:00 y 15:00-20:00)
    insMed.run('MED-ESP-01', 'Dr. Roberto Villanueva Silva', 'ESPECIALISTA', 1, '5410928', 'UNAM / Instituto Nacional de Cardiología', '09:00', '20:00', '55-4123-9001', 1800.0, 1);
    insMed.run('MED-ESP-02', 'Dra. Mariana Ortega Salinas', 'ESPECIALISTA', 2, '6019283', 'IPN / Hospital Infantil de México', '09:00', '20:00', '55-4123-9002', 1300.0, 1);
    insMed.run('MED-ESP-03', 'Dr. Fernando Guzmán Laredo', 'ESPECIALISTA', 4, '5981234', 'Universidad de Guadalajara (UdeG)', '09:00', '20:00', '55-4123-9004', 1700.0, 1);
    insMed.run('MED-ESP-04', 'Dra. Claudia Domínguez Mena', 'ESPECIALISTA', 13, '6123984', 'Tecnológico de Monterrey (ITESM)', '09:00', '20:00', '55-4123-9013', 1600.0, 1);
  }

  completarEspecialistasDeDemostracion();

  // Catálogo de Medicamentos (Distribución libre/general vs Controlados)
  // Precio público incluye margen del 18% (entre 15% y 20% indicado por el profesor)
  const countMeds = db.prepare('SELECT COUNT(*) as c FROM cat_medicamentos').get().c;
  if (countMeds === 0) {
    const insFarm = db.prepare(`
      INSERT INTO cat_medicamentos (
        codigo_med, nombre_generico, forma_farmaceutica, posologia_gramaje,
        presentacion, es_controlado, laboratorio, stock_actual, fecha_caducidad,
        costo_base, precio_publico
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    // Medicamentos que SÍ puede recetar el Médico General (es_controlado = 0, incluye antibióticos)
    insFarm.run('FAR-001', 'Paracetamol', 'Tableta', '500 mg', 'Caja con 20 tabletas', 0, 'Laboratorios Pisa', 120, '2027-08-30', 40.0, 47.20);
    insFarm.run('FAR-002', 'Ibuprofeno', 'Cápsula', '400 mg', 'Caja con 10 cápsulas', 0, 'Pfizer México', 85, '2027-06-15', 55.0, 64.90);
    insFarm.run('FAR-003', 'Amoxicilina con Ácido Clavulánico (Antibiótico General)', 'Tableta', '500 mg / 125 mg', 'Caja con 12 tabletas', 0, 'Sandoz', 60, '2027-05-20', 160.0, 188.80);
    insFarm.run('FAR-004', 'Loratadina', 'Tableta', '10 mg', 'Caja con 10 tabletas', 0, 'Bayer', 95, '2027-11-10', 48.0, 56.64);
    insFarm.run('FAR-005', 'Omeprazol', 'Cápsula', '20 mg', 'Frasco con 14 cápsulas', 0, 'Liomont', 110, '2027-09-01', 65.0, 76.70);
    insFarm.run('FAR-006', 'Ambroxol', 'Jarabe', '300 mg / 100 mL', 'Frasco de 120 mL con vaso dosificador', 0, 'Boehringer Ingelheim', 45, '2027-04-25', 80.0, 94.40);
    insFarm.run('FAR-007', 'Losartán Potásico', 'Tableta', '50 mg', 'Caja con 30 tabletas', 0, 'Silanes', 70, '2027-12-15', 110.0, 129.80);
    insFarm.run('FAR-008', 'Metformina', 'Tableta', '850 mg', 'Caja con 30 tabletas', 0, 'Merck', 90, '2027-10-12', 75.0, 88.50);

    // Medicamentos CONTROLADOS (es_controlado = 1): Exclusivos de Especialistas (Médico General NO puede recetarlos)
    insFarm.run('FAR-C01', 'Sulfato de Morfina (Psicotrópico / Opioide)', 'Inyección', '10 mg / mL', 'Caja con 5 ampolletas', 1, 'Laboratorios Pisa', 30, '2027-03-15', 450.0, 531.00);
    insFarm.run('FAR-C02', 'Clonazepam (Psiquiátrico / Sedante)', 'Tableta', '2 mg', 'Caja con 30 tabletas', 1, 'Roche', 40, '2027-07-20', 320.0, 377.60);
    insFarm.run('FAR-C03', 'Tacrolimus (Inmunosupresor)', 'Cápsula', '1 mg', 'Caja con 50 cápsulas', 1, 'Astellas Pharma', 20, '2027-05-01', 1800.0, 2124.00);
    insFarm.run('FAR-C04', 'Cisplatino (Oncológico)', 'Inyección', '50 mg / 50 mL', 'Frasco ámpula 50 mL', 1, 'Pfizer Oncology', 15, '2027-02-28', 2400.0, 2832.00);
  }

  // Pacientes Semilla (Representando todas las categorías de edad y parentescos)
  const countPac = db.prepare('SELECT COUNT(*) as c FROM pacientes').get().c;
  if (countPac === 0) {
    const insPac = db.prepare(`
      INSERT INTO pacientes (
        folio_expediente, curp, rfc, nombre_completo, fecha_nacimiento,
        sexo, tipo_sangre, peso_kg, talla_cm, direccion, telefono,
        contacto_emergencia_nombre, contacto_emergencia_telefono,
        id_parentesco, curp_titular, id_categoria_cartilla,
        padecimientos_cronicos, alergias
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    // 1. Titular Adulto de Mediana Edad (45 años -> Categoría 4)
    insPac.run(
      'EXP-GARC81-1',
      'GARC810514HDFRRL09',
      'GARC810514AB1',
      'Carlos García Rodríguez',
      '1981-05-14',
      'M',
      'O+',
      78.5,
      174.0,
      'Av. Insurgentes Sur 1450, Col. Del Valle, CDMX',
      '55-3011-2233',
      'Laura Méndez Pérez (Esposa)',
      '55-3011-2234',
      1,
      'GARC810514HDFRRL09',
      4,
      'Hipertensión arterial controlada',
      'Penicilina'
    );

    // 2. Esposa / Cónyuge Adulto Joven (34 años -> Categoría 3, Código Parentesco 2)
    insPac.run(
      'EXP-MEPL92-2',
      'MEPL920822MDFNNA04',
      'MEPL920822XY9',
      'Laura Méndez Pérez',
      '1992-08-22',
      'F',
      'A+',
      62.0,
      163.0,
      'Av. Insurgentes Sur 1450, Col. Del Valle, CDMX',
      '55-3011-2234',
      'Carlos García Rodríguez (Esposo)',
      '55-3011-2233',
      2,
      'GARC810514HDFRRL09',
      3,
      'Ninguno',
      'Ninguna conocida'
    );

    // 3. Hijo Menor de Edad / Infante (8 años -> Categoría 1, Código Parentesco 3)
    insPac.run(
      'EXP-GAML18-3',
      'GAML180310HDFRRL02',
      'GARC810514AB1',
      'Mateo García Méndez',
      '2018-03-10',
      'M',
      'O+',
      27.5,
      128.0,
      'Av. Insurgentes Sur 1450, Col. Del Valle, CDMX',
      '55-3011-2233',
      'Carlos García Rodríguez (Padre)',
      '55-3011-2233',
      3,
      'GARC810514HDFRRL09',
      1,
      'Asma leve estacional',
      'Polen'
    );

    // 4. Padre Adulto Mayor (70 años -> Categoría 5, Código Parentesco 4)
    insPac.run(
      'EXP-GARJ56-4',
      'GARJ560120HDFRRL01',
      'GARJ560120KL8',
      'Jorge García Hernández',
      '1956-01-20',
      'M',
      'O+',
      71.0,
      168.0,
      'Calle Chihuahua 88, Col. Roma Norte, CDMX',
      '55-4455-6677',
      'Carlos García Rodríguez (Hijo)',
      '55-3011-2233',
      4,
      'GARC810514HDFRRL09',
      5,
      'Diabetes Mellitus Tipo 2',
      'Sulfas'
    );

    // 5. Hija Adolescente (15 años -> Categoría 2, Código Parentesco 3)
    insPac.run(
      'EXP-GAMV11-3',
      'GAMV110719MDFRRL07',
      'GARC810514AB1',
      'Valeria García Méndez',
      '2011-07-19',
      'F',
      'A+',
      51.0,
      158.0,
      'Av. Insurgentes Sur 1450, Col. Del Valle, CDMX',
      '55-3011-2234',
      'Laura Méndez Pérez (Madre)',
      '55-3011-2234',
      3,
      'GARC810514HDFRRL09',
      2,
      'Ninguno',
      'Ninguna conocida'
    );

    // Vacunas semilla para la cartilla
    const insVac = db.prepare(`
      INSERT INTO cartilla_vacunas (id_paciente, nombre_vacuna, dosis, fecha_aplicacion, lote, observaciones)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    insVac.run(1, 'Influenza Estacional Tetravalente', 'Refuerzo Anual', '2026-10-15', 'LOTE-INF-2026A', 'Sin reacciones adversas');
    insVac.run(1, 'Toxoide Tetánico y Diftérico (Td)', 'Refuerzo 10 años', '2025-04-10', 'LOTE-TD-882', 'Aplicada en brazo izquierdo');
    insVac.run(3, 'SRP (Sarampión, Rubéola y Parotiditis)', '2da Dosis Infantil', '2024-03-15', 'LOTE-SRP-119', 'Esquema infantil completo');
    insVac.run(4, 'Neumococo Polivalente 23', 'Dosis Adulto Mayor', '2026-02-20', 'LOTE-NEU-650', 'Cartilla Adulto Mayor actualizada');

    // Citas semilla (Una atendida con consulta, receta y referencia; dos programadas para hoy/mañana)
    const insCita = db.prepare(`
      INSERT INTO citas (
        folio_cita, id_paciente, id_medico, tipo_cita, id_especialidad,
        id_referencia_origen, fecha_cita, hora_inicio, hora_fin, duracion_min,
        motivo_consulta, estado, token_reprogramacion
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insCita.run('CIT-2026-0001', 1, 1, 'GENERAL', null, null, '2026-12-09', '09:30', '09:50', 20, 'Control de presión arterial y cefalea matutina', 'ATENDIDA', 'TOK-0001');
    insCita.run('CIT-2026-0002', 2, 1, 'GENERAL', null, null, '2026-12-09', '10:00', '10:20', 20, 'Dolor faríngeo y fiebre moderada de 2 días', 'PROGRAMADA', 'TOK-0002');
    insCita.run('CIT-2026-0003', 3, 2, 'GENERAL', null, null, '2026-12-09', '11:00', '11:20', 20, 'Revisión pediátrica general y actualización de cartilla', 'PROGRAMADA', 'TOK-0003');
    insCita.run('CIT-2026-0004', 4, 1, 'GENERAL', null, null, '2026-12-09', '12:00', '12:30', 30, 'Seguimiento glucémico y valoración geriátrica', 'PROGRAMADA', 'TOK-0004');

    // Consulta médica de la cita 1
    const insCons = db.prepare(`
      INSERT INTO consultas_medicas (
        folio_consulta, id_cita, id_paciente, id_medico, fecha_hora_atencion,
        peso_registrado_kg, talla_registrada_cm, presion_arterial, temperatura_c,
        frecuencia_cardiaca, sintomas_subjetivos, exploracion_fisica,
        diagnostico, plan_tratamiento, requiere_especialidad
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insCons.run(
      'CON-2026-0001',
      1,
      1,
      1,
      '2026-12-09 09:45:00',
      78.5,
      174.0,
      '145/92',
      36.5,
      78,
      'Cefalea occipital opresiva matutina y acúfenos leves desde hace 4 días.',
      'Paciente consciente, orientado, ruidos cardíacos rítmicos de buena intensidad, TA elevada 145/92 mmHg.',
      'Hipertensión Arterial Sistémica descompensada (CIE-10: I10) + Cefalea tensional',
      'Ajuste farmacológico con Losartán 50mg c/24h y Paracetamol 500mg en caso de dolor. Se refiere a Cardiología para valoración integral.',
      1
    );

    // Referencia a Especialidad (Cardiología) generada por el Médico General en la Consulta 1
    const insRef = db.prepare(`
      INSERT INTO referencias_especialidad (
        folio_referencia, id_consulta, id_paciente, id_medico_general,
        id_especialidad_destino, motivo_referencia, resumen_clinico,
        prioridad, estado
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insRef.run(
      'REF-2026-0001',
      1,
      1,
      1,
      1,
      'Valoración cardiológica por hipertensión arterial persistente (145/92 mmHg)',
      'Masculino de 45 años con antecedente de HAS, presenta cifras tensionales elevadas pese a manejo inicial. Solicito ecocardiograma y ajuste por Cardiología.',
      'ALTA',
      'PENDIENTE_CITA'
    );

    // Receta Médica NOM-024-SSA3-2012 de la Consulta 1
    const insRec = db.prepare(`
      INSERT INTO recetas_medicas (
        folio_receta, id_consulta, id_paciente, id_medico,
        fecha_expedicion, fecha_surtimiento, fecha_vencimiento_72h,
        diagnostico_receta, peso_paciente_kg, talla_paciente_cm, edad_paciente,
        firma_digital, leyenda_normativa, estado
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insRec.run(
      'REC-2026-0001',
      1,
      1,
      1,
      '2026-12-09',
      '2026-12-09',
      '2026-12-12',
      'Hipertensión Arterial Sistémica (CIE-10: I10) + Cefalea',
      78.5,
      174.0,
      45,
      'FIRMA-NOM024-MEDGEN01-7845123-SHA256',
      'NORMA NOM-024-SSA3-2012: Esta receta de medicina general tiene una vigencia máxima de 72 horas naturales (incluyendo sábado y domingo) a partir de su fecha de surtimiento para ser canjeada en farmacia.',
      'VIGENTE'
    );

    const insDetRec = db.prepare(`
      INSERT INTO receta_detalles (
        id_receta, id_medicamento, dosis_indicada, frecuencia,
        duracion_tratamiento, cantidad_envases, instrucciones_adicionales
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    insDetRec.run(1, 7, '1 tableta de 50 mg vía oral', 'Cada 24 horas (por la mañana)', '30 días', 1, 'Tomar con agua antes del desayuno y registrar presión arterial.');
    insDetRec.run(1, 1, '1 tableta de 500 mg vía oral', 'Cada 8 horas en caso de dolor', '5 días', 1, 'Suspender cuando ceda la cefalea.');

    // Notificación SMS semilla
    const insNotif = db.prepare(`
      INSERT INTO notificaciones_sms (
        id_paciente, id_cita, canal, telefono_destino, tipo_evento, mensaje, link_bot_reprogramacion
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    insNotif.run(
      2,
      2,
      'SMS_WHATSAPP',
      '55-3011-2234',
      'CITA_AGENDADA',
      '[Complejo Hospitalario] Hola Laura Méndez Pérez, tu cita CIT-2026-0002 con Dr. Alejandro Ramírez Mendoza fue agendada para el 2026-12-09 a las 10:00 hrs.',
      'http://localhost:3000/?reprogramar=TOK-0002'
    );

    // Factura semilla de la consulta atendida
    const insFac = db.prepare(`
      INSERT INTO facturas (
        folio_factura, id_paciente, rfc_facturacion, razon_social,
        regimen_fiscal, constancia_fiscal_ref, subtotal, iva, total,
        metodo_pago, estado_pago
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    insFac.run(
      'FAC-2026-0001',
      1,
      'GARC810514AB1',
      'Carlos García Rodríguez',
      '612 - Personas Físicas con Actividades Empresariales',
      'CSF-SAT-2026-99812',
      677.00,
      108.32,
      785.32,
      'TARJETA_CREDITO',
      'PAGADA'
    );

    const insFacDet = db.prepare(`
      INSERT INTO factura_conceptos (
        id_factura, tipo_servicio, descripcion, fecha_servicio,
        cantidad, costo_unitario, importe_neto
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    insFacDet.run(1, 'CONSULTA_GENERAL', 'Honorarios Médicos - Consulta de Medicina General (Dr. Alejandro Ramírez)', '2026-12-09', 1, 500.00, 500.00);
    insFacDet.run(1, 'MEDICAMENTO', 'Losartán Potásico 50 mg (Caja c/30 tabletas - Incluye margen farmacia 18%)', '2026-12-09', 1, 129.80, 129.80);
    insFacDet.run(1, 'MEDICAMENTO', 'Paracetamol 500 mg (Caja c/20 tabletas - Incluye margen farmacia 18%)', '2026-12-09', 1, 47.20, 47.20);
  }
}

function completarEspecialistasDeDemostracion() {
  const especialidades = db.prepare(`
    SELECT e.id_especialidad, e.codigo, e.nombre, e.costo_consulta,
           COUNT(m.id_medico) AS disponibles
    FROM cat_especialidades e
    LEFT JOIN medicos m ON m.id_especialidad = e.id_especialidad
      AND m.tipo_medico = 'ESPECIALISTA' AND m.disponible = 1
    WHERE e.activo = 1
    GROUP BY e.id_especialidad
    HAVING COUNT(m.id_medico) < 2
  `);
  const codigoExistente = db.prepare('SELECT 1 FROM medicos WHERE codigo_medico = ? OR cedula_profesional = ?');
  const insertar = db.prepare(`
    INSERT INTO medicos (
      codigo_medico, nombre_completo, tipo_medico, id_especialidad,
      cedula_profesional, institucion_egreso, horario_inicio, horario_fin,
      telefono_contacto, honorarios_base, disponible
    ) VALUES (?, ?, 'ESPECIALISTA', ?, ?, 'Datos ficticios de demostración',
             '09:00', '20:00', 'Sin teléfono de contacto', ?, 1)
  `);

  db.exec('BEGIN IMMEDIATE');
  try {
    for (const especialidad of especialidades.all()) {
      let numero = 1;
      for (let disponibles = especialidad.disponibles; disponibles < 2;) {
        const codigo = `MED-DEMO-${especialidad.codigo}-${numero}`;
        const cedula = `DEMO-${especialidad.codigo}-${numero}`;
        const nombre = `Especialista de demostración ${numero} · ${especialidad.nombre}`;
        numero++;
        if (codigoExistente.get(codigo, cedula)) continue;
        insertar.run(codigo, nombre, especialidad.id_especialidad, cedula, especialidad.costo_consulta);
        disponibles++;
      }
    }
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

initDatabase();

// ============================================================================
// UTILIDADES HTTP / JSON / LOGS Y DETECCIÓN DE URL REMOTA
// ============================================================================
function obtenerIpCliente(req) {
  const xff = req.headers?.['x-forwarded-for'];
  if (xff) {
    return String(xff).split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'local';
}

function obtenerBaseUrl(req) {
  const protoHeader = req.headers?.['x-forwarded-proto'];
  const proto = protoHeader ? String(protoHeader).split(',')[0].trim() : 'http';
  const host = req.headers?.['x-forwarded-host'] || req.headers?.host || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

function registrarAccesoLog({ ip, method, url, status, durationMs, userAgent, detalle }) {
  const now = new Date();
  const ts = now.toISOString().replace('T', ' ').substring(0, 19);
  const ua = userAgent ? String(userAgent).replace(/[\r\n]+/g, ' ').substring(0, 80) : '-';
  const extra = detalle ? ` | ${detalle}` : '';
  const linea = `[${ts}] IP=${ip} | ${method} ${url} -> ${status} (${durationMs}ms) | UA=${ua}${extra}\n`;

  fs.appendFile(ACCESS_LOG_PATH, linea, (err) => {
    if (err) console.error('Error escribiendo log:', err.message);
  });
}

// Generador compacto de Código QR en consola (ISO/IEC 18004, Modo Byte, EC-L, Versiones 1-5)
function renderQrEnConsola(texto) {
  const VERSIONS = {
    1: { size: 21, data: 19, ec: 7, align: [] },
    2: { size: 25, data: 34, ec: 10, align: [6, 18] },
    3: { size: 29, data: 55, ec: 15, align: [6, 22] },
    4: { size: 33, data: 80, ec: 20, align: [6, 26] },
    5: { size: 37, data: 108, ec: 26, align: [6, 30] }
  };
  const gfExp = new Uint8Array(512);
  const gfLog = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    gfExp[i] = x;
    gfLog[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) gfExp[i] = gfExp[i - 255];
  const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : gfExp[gfLog[a] + gfLog[b]]);

  const bytes = Buffer.from(String(texto), 'utf8');
  let version = 1;
  while (version <= 5 && bytes.length > VERSIONS[version].data - 2) version++;
  if (version > 5) return '';
  const spec = VERSIONS[version];
  const n = spec.size;

  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };
  pushBits(0b0100, 4);
  pushBits(bytes.length, 8);
  for (const b of bytes) pushBits(b, 8);
  pushBits(0, Math.min(4, spec.data * 8 - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);

  const dataBytes = [];
  for (let i = 0; i < bits.length; i += 8) {
    let v = 0;
    for (let j = 0; j < 8; j++) v = (v << 1) | bits[i + j];
    dataBytes.push(v);
  }
  const pads = [0xec, 0x11];
  for (let p = 0; dataBytes.length < spec.data; p++) dataBytes.push(pads[p % 2]);

  let poly = [1];
  for (let i = 0; i < spec.ec; i++) {
    const next = new Array(poly.length + 1).fill(0);
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], gfExp[i]);
    }
    poly = next;
  }
  const rsBuf = new Uint8Array(dataBytes.length + spec.ec);
  rsBuf.set(dataBytes, 0);
  for (let i = 0; i < dataBytes.length; i++) {
    const c = rsBuf[i];
    if (c !== 0) for (let j = 0; j < poly.length; j++) rsBuf[i + j] ^= gfMul(poly[j], c);
  }
  const allCw = [...dataBytes, ...rsBuf.slice(dataBytes.length)];
  const stream = [];
  for (const cw of allCw) for (let i = 7; i >= 0; i--) stream.push((cw >> i) & 1);

  const mat = Array.from({ length: n }, () => new Array(n).fill(0));
  const isFunc = Array.from({ length: n }, () => new Array(n).fill(false));
  const setFunc = (r, c, val) => {
    if (r >= 0 && r < n && c >= 0 && c < n) {
      mat[r][c] = val ? 1 : 0;
      isFunc[r][c] = true;
    }
  };
  const drawFinder = (r0, c0) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const dark = inBox && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        setFunc(r0 + dr, c0 + dc, dark);
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, n - 7);
  drawFinder(n - 7, 0);

  for (const ar of spec.align) {
    for (const ac of spec.align) {
      if ((ar < 9 && ac < 9) || (ar < 9 && ac >= n - 9) || (ar >= n - 9 && ac < 9)) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          setFunc(ar + dr, ac + dc, Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0));
        }
      }
    }
  }
  for (let i = 8; i < n - 8; i++) {
    setFunc(6, i, i % 2 === 0);
    setFunc(i, 6, i % 2 === 0);
  }
  setFunc(4 * version + 9, 8, 1);
  for (let i = 0; i <= 8; i++) {
    if (!isFunc[8][i]) setFunc(8, i, 0);
    if (!isFunc[i][8]) setFunc(i, 8, 0);
  }
  for (let i = 0; i < 8; i++) {
    setFunc(8, n - 1 - i, 0);
    if (i < 7) setFunc(n - 1 - i, 8, 0);
  }

  let bitIdx = 0;
  let up = true;
  for (let col = n - 1; col >= 1; col -= 2) {
    if (col === 6) col--;
    for (let step = 0; step < n; step++) {
      const r = up ? n - 1 - step : step;
      for (let dc = 0; dc < 2; dc++) {
        const c = col - dc;
        if (!isFunc[r][c]) mat[r][c] = bitIdx < stream.length ? stream[bitIdx++] : 0;
      }
    }
    up = !up;
  }

  const masks = [
    (r, c) => (r + c) % 2 === 0,
    (r) => r % 2 === 0,
    (_, c) => c % 3 === 0,
    (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
    (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
    (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
    (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
  ];
  const c1 = [[8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8], [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]];
  const c2 = [[n - 1, 8], [n - 2, 8], [n - 3, 8], [n - 4, 8], [n - 5, 8], [n - 6, 8], [n - 7, 8], [8, n - 8], [8, n - 7], [8, n - 6], [8, n - 5], [8, n - 4], [8, n - 3], [8, n - 2], [8, n - 1]];

  const penalty = (m) => {
    let sc = 0;
    for (let r = 0; r < n; r++) {
      let rr = 1, rc = 1;
      for (let i = 1; i < n; i++) {
        rr = m[r][i] === m[r][i - 1] ? rr + 1 : (rr >= 5 && (sc += 3 + rr - 5), 1);
        rc = m[i][r] === m[i - 1][r] ? rc + 1 : (rc >= 5 && (sc += 3 + rc - 5), 1);
      }
      if (rr >= 5) sc += 3 + rr - 5;
      if (rc >= 5) sc += 3 + rc - 5;
    }
    for (let r = 0; r < n - 1; r++) {
      for (let c = 0; c < n - 1; c++) {
        const v = m[r][c];
        if (v === m[r][c + 1] && v === m[r + 1][c] && v === m[r + 1][c + 1]) sc += 3;
      }
    }
    let dark = 0;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (m[r][c]) dark++;
    const pct = (dark * 100) / (n * n);
    sc += Math.floor(Math.abs(pct - 50) / 5) * 10;
    return sc;
  };

  let bestScore = Infinity;
  let bestMat = null;
  for (let mId = 0; mId < 8; mId++) {
    const cand = mat.map((row, r) => row.map((v, c) => (isFunc[r][c] ? v : v ^ (masks[mId](r, c) ? 1 : 0))));
    const d = (0b01 << 3) | mId;
    let rem = d << 10;
    for (let i = 14; i >= 10; i--) if ((rem >> i) & 1) rem ^= 0b10100110111 << (i - 10);
    const fmt = ((d << 10) | rem) ^ 0b101010000010010;
    for (let i = 0; i < 15; i++) {
      const bit = (fmt >> (14 - i)) & 1;
      cand[c1[i][0]][c1[i][1]] = bit;
      cand[c2[i][0]][c2[i][1]] = bit;
    }
    const sc = penalty(cand);
    if (sc < bestScore) {
      bestScore = sc;
      bestMat = cand;
    }
  }

  const quiet = 2;
  const total = n + quiet * 2;
  const get = (r, c) => {
    const mr = r - quiet;
    const mc = c - quiet;
    return mr < 0 || mr >= n || mc < 0 || mc >= n ? 0 : bestMat[mr][mc];
  };
  const lines = [];
  for (let r = 0; r < total; r += 2) {
    let line = '\x1b[107;30m';
    for (let c = 0; c < total; c++) {
      const t = get(r, c);
      const b = r + 1 < total ? get(r + 1, c) : 0;
      line += t && b ? '█' : t ? '▀' : b ? '▄' : ' ';
    }
    lines.push(line + '\x1b[0m');
  }
  return lines.join('\n');
}

function enviarConCompresion(req, res, status, headers, buffer) {
  const acceptEnc = String(req?.headers?.['accept-encoding'] || '');
  if (acceptEnc.includes('gzip') && buffer.length > 512) {
    const gz = zlib.gzipSync(buffer);
    res.writeHead(status, {
      ...headers,
      'Content-Encoding': 'gzip',
      'Content-Length': gz.length,
      'Vary': 'Accept-Encoding'
    });
    return res.end(gz);
  }
  res.writeHead(status, {
    ...headers,
    'Content-Length': buffer.length
  });
  return res.end(buffer);
}

function sendJson(res, status, data, req = null) {
  const buf = Buffer.from(JSON.stringify(data), 'utf8');
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  };
  if (req) {
    return enviarConCompresion(req, res, status, headers, buf);
  }
  res.writeHead(status, headers);
  res.end(buf.toString('utf8'));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 2e6) req.destroy();
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (e) {
        reject(new Error('JSON inválido en la petición'));
      }
    });
    req.on('error', reject);
  });
}

// Sincronizar edades y categorías de cartilla automáticamente (RN-02)
function sincronizarCategoriasCartilla() {
  const pacientes = db.prepare('SELECT id_paciente, fecha_nacimiento, id_categoria_cartilla FROM pacientes').all();
  const upd = db.prepare('UPDATE pacientes SET id_categoria_cartilla = ? WHERE id_paciente = ?');
  for (const p of pacientes) {
    const edad = calcularEdad(p.fecha_nacimiento);
    const idCatCorrecta = obtenerIdCategoriaCartilla(edad);
    if (p.id_categoria_cartilla !== idCatCorrecta) {
      upd.run(idCatCorrecta, p.id_paciente);
    }
  }
}

// ============================================================================
// RUTAS DE LA API REST
// ============================================================================
async function handleApi(req, res, parsedUrl) {
  const pathname = parsedUrl.pathname;
  const method = req.method;

  if (method === 'OPTIONS') {
    return sendJson(res, 200, { ok: true });
  }

  // 0. GET /api/bootstrap -> Carga unificada en 1 sola petición (ideal para túneles SSH y móviles)
  if (method === 'GET' && pathname === '/api/bootstrap') {
    sincronizarCategoriasCartilla();
    const parentescos = db.prepare('SELECT * FROM cat_parentesco ORDER BY codigo').all();
    const categoriasCartilla = db.prepare('SELECT * FROM cat_categoria_cartilla ORDER BY edad_min').all();
    const especialidades = db.prepare('SELECT * FROM cat_especialidades ORDER BY id_especialidad').all();
    const medicos = db.prepare(`
      SELECT m.*, e.nombre as especialidad_nombre
      FROM medicos m
      LEFT JOIN cat_especialidades e ON m.id_especialidad = e.id_especialidad
      ORDER BY m.tipo_medico, m.id_medico
    `).all();
    const medicamentos = db.prepare('SELECT * FROM cat_medicamentos ORDER BY es_controlado, nombre_generico').all();
    const pacientesRows = db.prepare(`
      SELECT p.*, cp.codigo as codigo_parentesco, cp.descripcion as parentesco_descripcion,
             cc.clave as clave_cartilla, cc.nombre as categoria_cartilla_nombre, cc.descripcion as categoria_cartilla_desc
      FROM pacientes p
      JOIN cat_parentesco cp ON p.id_parentesco = cp.id_parentesco
      JOIN cat_categoria_cartilla cc ON p.id_categoria_cartilla = cc.id_categoria
      ORDER BY p.id_paciente DESC
    `).all();
    const pacientes = pacientesRows.map(r => ({ ...r, edad_actual: calcularEdad(r.fecha_nacimiento) }));
    const citas = db.prepare(`
      SELECT c.*, p.nombre_completo as paciente_nombre, p.folio_expediente, p.curp, p.telefono as paciente_telefono,
             p.peso_kg, p.talla_cm, p.fecha_nacimiento, m.nombre_completo as medico_nombre, m.tipo_medico,
             m.cedula_profesional, e.nombre as especialidad_nombre
      FROM citas c
      JOIN pacientes p ON c.id_paciente = p.id_paciente
      JOIN medicos m ON c.id_medico = m.id_medico
      LEFT JOIN cat_especialidades e ON c.id_especialidad = e.id_especialidad
      ORDER BY c.fecha_cita DESC, c.hora_inicio ASC
    `).all();
    const referencias = db.prepare(`
      SELECT r.*, p.nombre_completo as paciente_nombre, p.folio_expediente, p.curp,
             m.nombre_completo as medico_general_nombre, e.nombre as especialidad_nombre, e.costo_consulta
      FROM referencias_especialidad r
      JOIN pacientes p ON r.id_paciente = p.id_paciente
      JOIN medicos m ON r.id_medico_general = m.id_medico
      JOIN cat_especialidades e ON r.id_especialidad_destino = e.id_especialidad
      ORDER BY r.id_referencia DESC
    `).all();
    const urgencias = db.prepare(`
      SELECT u.*, p.nombre_completo as paciente_nombre, p.folio_expediente, p.curp
      FROM admisiones_urgencias u
      JOIN pacientes p ON u.id_paciente = p.id_paciente
      ORDER BY u.id_admision_urgencia DESC
    `).all();
    const facturasRaw = db.prepare(`
      SELECT f.*, p.nombre_completo as paciente_nombre, p.folio_expediente, p.curp
      FROM facturas f
      JOIN pacientes p ON f.id_paciente = p.id_paciente
      ORDER BY f.id_factura DESC
    `).all();
    const detFacStmt = db.prepare('SELECT * FROM factura_conceptos WHERE id_factura = ?');
    const facturas = facturasRaw.map(f => ({ ...f, conceptos: detFacStmt.all(f.id_factura) }));

    const recetasRaw = db.prepare(`
      SELECT r.*, p.nombre_completo as paciente_nombre, p.sexo as paciente_sexo, p.folio_expediente, p.curp,
             m.nombre_completo as medico_nombre, m.cedula_profesional, m.institucion_egreso,
             m.telefono_contacto as medico_telefono, m.tipo_medico
      FROM recetas_medicas r
      JOIN pacientes p ON r.id_paciente = p.id_paciente
      JOIN medicos m ON r.id_medico = m.id_medico
      ORDER BY r.id_receta DESC
    `).all();
    const detRecStmt = db.prepare(`
      SELECT rd.*, cm.nombre_generico, cm.forma_farmaceutica, cm.posologia_gramaje, cm.presentacion, cm.es_controlado
      FROM receta_detalles rd
      JOIN cat_medicamentos cm ON rd.id_medicamento = cm.id_medicamento
      WHERE rd.id_receta = ?
    `);
    const recetas = recetasRaw.map(rec => ({ ...rec, medicamentos: detRecStmt.all(rec.id_receta) }));

    return sendJson(res, 200, {
      catalogos: {
        institucion: {
          nombre: 'Complejo Hospitalario Privado ESCOM',
          domicilio: 'Av. Paseo de la Reforma 850, Col. Lomas de Chapultepec, CDMX, C.P. 11000',
          telefono: '55-8000-2400',
          norma_receta: 'NOM-024-SSA3-2012',
          tarifas: {
            consulta_general: 500.00,
            urgencias: 1000.00,
            consulta_especialidad_min: 1200.00,
            consulta_especialidad_max: 2000.00,
            hospitalizacion_dia: 200.00,
            ciclo_honorarios_dias: 3
          }
        },
        resumen: {
          total_pacientes: pacientes.length,
          citas_programadas: citas.filter(c => c.estado === 'PROGRAMADA' || c.estado === 'REPROGRAMADA').length,
          consultas_atendidas: db.prepare('SELECT COUNT(*) as c FROM consultas_medicas').get().c,
          referencias_pendientes: referencias.filter(r => r.estado === 'PENDIENTE_CITA').length,
          total_especialidades: especialidades.length,
          urgencias_turno: urgencias.length
        },
        parentescos,
        categoriasCartilla,
        especialidades,
        medicos,
        medicamentos
      },
      pacientes,
      citas,
      referencias,
      urgencias,
      facturas,
      recetas
    }, req);
  }

  // 1. GET /api/catalogos -> Todos los catálogos e indicadores generales
  if (method === 'GET' && pathname === '/api/catalogos') {
    sincronizarCategoriasCartilla();
    const parentescos = db.prepare('SELECT * FROM cat_parentesco ORDER BY codigo').all();
    const categoriasCartilla = db.prepare('SELECT * FROM cat_categoria_cartilla ORDER BY edad_min').all();
    const especialidades = db.prepare('SELECT * FROM cat_especialidades ORDER BY id_especialidad').all();
    const medicos = db.prepare(`
      SELECT m.*, e.nombre as especialidad_nombre
      FROM medicos m
      LEFT JOIN cat_especialidades e ON m.id_especialidad = e.id_especialidad
      ORDER BY m.tipo_medico, m.id_medico
    `).all();
    const medicamentos = db.prepare('SELECT * FROM cat_medicamentos ORDER BY es_controlado, nombre_generico').all();

    const resumen = {
      total_pacientes: db.prepare('SELECT COUNT(*) as c FROM pacientes').get().c,
      citas_programadas: db.prepare("SELECT COUNT(*) as c FROM citas WHERE estado IN ('PROGRAMADA', 'REPROGRAMADA')").get().c,
      consultas_atendidas: db.prepare('SELECT COUNT(*) as c FROM consultas_medicas').get().c,
      referencias_pendientes: db.prepare("SELECT COUNT(*) as c FROM referencias_especialidad WHERE estado = 'PENDIENTE_CITA'").get().c,
      total_especialidades: especialidades.length,
      urgencias_turno: db.prepare('SELECT COUNT(*) as c FROM admisiones_urgencias').get().c
    };

    return sendJson(res, 200, {
      institucion: {
        nombre: 'Complejo Hospitalario Privado ESCOM',
        domicilio: 'Av. Paseo de la Reforma 850, Col. Lomas de Chapultepec, CDMX, C.P. 11000',
        telefono: '55-8000-2400',
        norma_receta: 'NOM-024-SSA3-2012',
        tarifas: {
          consulta_general: 500.00,
          urgencias: 1000.00,
          consulta_especialidad_min: 1200.00,
          consulta_especialidad_max: 2000.00,
          hospitalizacion_dia: 200.00,
          ciclo_honorarios_dias: 3
        }
      },
      resumen,
      parentescos,
      categoriasCartilla,
      especialidades,
      medicos,
      medicamentos
    });
  }

  // 2. GET /api/pacientes -> Listado de pacientes con su categoría de cartilla y edad actual
  if (method === 'GET' && pathname === '/api/pacientes') {
    sincronizarCategoriasCartilla();
    const rows = db.prepare(`
      SELECT p.*,
             cp.codigo as codigo_parentesco,
             cp.descripcion as parentesco_descripcion,
             cc.clave as clave_cartilla,
             cc.nombre as categoria_cartilla_nombre,
             cc.descripcion as categoria_cartilla_desc
      FROM pacientes p
      JOIN cat_parentesco cp ON p.id_parentesco = cp.id_parentesco
      JOIN cat_categoria_cartilla cc ON p.id_categoria_cartilla = cc.id_categoria
      ORDER BY p.id_paciente DESC
    `).all();

    const pacientesConEdad = rows.map(r => ({
      ...r,
      edad_actual: calcularEdad(r.fecha_nacimiento)
    }));
    return sendJson(res, 200, pacientesConEdad);
  }

  // 3. POST /api/pacientes -> Registrar nuevo paciente en Admisión (RN-01 y RN-02)
  if (method === 'POST' && pathname === '/api/pacientes') {
    const body = await readJsonBody(req);
    const curp = (body.curp || '').trim().toUpperCase();
    const rfc = (body.rfc || '').trim().toUpperCase();
    const nombre = (body.nombre_completo || '').trim();
    const fechaNac = (body.fecha_nacimiento || '').trim();
    const idParentesco = Number(body.id_parentesco || 1);

    if (!curp || curp.length < 10) {
      return sendJson(res, 400, {
        error_id: 'ERR-01',
        mensaje: 'ERR-01: La CURP ingresada es inválida o está incompleta (mínimo 10-18 caracteres alfanuméricos).'
      });
    }
    if (!rfc || rfc.length < 10) {
      return sendJson(res, 400, {
        error_id: 'ERR-01',
        mensaje: 'ERR-01: El RFC con homoclave es obligatorio para identificación y facturación.'
      });
    }
    if (!nombre || !fechaNac) {
      return sendJson(res, 400, {
        error_id: 'ERR-01',
        mensaje: 'ERR-01: Nombre completo y fecha de nacimiento son obligatorios.'
      });
    }
    if (idParentesco < 1 || idParentesco > 5) {
      return sendJson(res, 400, {
        error_id: 'ERR-02',
        mensaje: 'ERR-02: El código de parentesco debe estar entre 1 (Titular) y 5 (Hermanos).'
      });
    }

    const existe = db.prepare('SELECT id_paciente FROM pacientes WHERE curp = ?').get(curp);
    if (existe) {
      return sendJson(res, 409, {
        error_id: 'ERR-01',
        mensaje: `ERR-01: Ya existe un paciente registrado con la CURP ${curp}.`
      });
    }

    const edad = calcularEdad(fechaNac);
    const idCategoria = obtenerIdCategoriaCartilla(edad);
    const folio = `EXP-${curp.substring(0, 6)}-${idParentesco}`;
    const curpTitular = idParentesco === 1 ? curp : ((body.curp_titular || curp).trim().toUpperCase());

    const stmt = db.prepare(`
      INSERT INTO pacientes (
        folio_expediente, curp, rfc, nombre_completo, fecha_nacimiento,
        sexo, tipo_sangre, peso_kg, talla_cm, direccion, telefono,
        contacto_emergencia_nombre, contacto_emergencia_telefono,
        id_parentesco, curp_titular, id_categoria_cartilla,
        padecimientos_cronicos, alergias
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const info = stmt.run(
      folio,
      curp,
      rfc,
      nombre,
      fechaNac,
      body.sexo || 'M',
      body.tipo_sangre || 'O+',
      Number(body.peso_kg || 70),
      Number(body.talla_cm || 168),
      body.direccion || 'Sin dirección registrada',
      body.telefono || '55-0000-0000',
      body.contacto_emergencia_nombre || 'Contacto Familiar',
      body.contacto_emergencia_telefono || body.telefono || '55-0000-0000',
      idParentesco,
      curpTitular,
      idCategoria,
      body.padecimientos_cronicos || 'Ninguno',
      body.alergias || 'Ninguna conocida'
    );

    const nuevo = db.prepare(`
      SELECT p.*, cp.descripcion as parentesco_descripcion, cc.nombre as categoria_cartilla_nombre
      FROM pacientes p
      JOIN cat_parentesco cp ON p.id_parentesco = cp.id_parentesco
      JOIN cat_categoria_cartilla cc ON p.id_categoria_cartilla = cc.id_categoria
      WHERE p.id_paciente = ?
    `).get(info.lastInsertRowid);

    return sendJson(res, 201, {
      mensaje_id: 'MSG-01',
      mensaje: `Paciente registrado exitosamente con folio ${folio}. Cartilla asignada automáticamente: ${nuevo.categoria_cartilla_nombre} (${edad} años).`,
      paciente: { ...nuevo, edad_actual: edad }
    });
  }

  // 4. GET /api/pacientes/:id/cartilla -> Consulta de Cartilla Médica e Historial de Citas
  // RN-07: El Paciente puede ver su cartilla, vacunas e historial de citas, pero NO el expediente clínico detallado
  const matchCartilla = pathname.match(/^\/api\/pacientes\/(\d+)\/cartilla$/);
  if (method === 'GET' && matchCartilla) {
    const idPaciente = Number(matchCartilla[1]);
    sincronizarCategoriasCartilla();
    const paciente = db.prepare(`
      SELECT p.*,
             cp.codigo as codigo_parentesco,
             cp.descripcion as parentesco_descripcion,
             cc.clave as clave_cartilla,
             cc.nombre as categoria_cartilla_nombre,
             cc.descripcion as categoria_cartilla_desc
      FROM pacientes p
      JOIN cat_parentesco cp ON p.id_parentesco = cp.id_parentesco
      JOIN cat_categoria_cartilla cc ON p.id_categoria_cartilla = cc.id_categoria
      WHERE p.id_paciente = ?
    `).get(idPaciente);

    if (!paciente) {
      return sendJson(res, 404, { error_id: 'ERR-04', mensaje: 'Paciente no encontrado.' });
    }

    const vacunas = db.prepare('SELECT * FROM cartilla_vacunas WHERE id_paciente = ? ORDER BY fecha_aplicacion DESC').all(idPaciente);
    const citas = db.prepare(`
      SELECT c.*, m.nombre_completo as medico_nombre, e.nombre as especialidad_nombre
      FROM citas c
      JOIN medicos m ON c.id_medico = m.id_medico
      LEFT JOIN cat_especialidades e ON c.id_especialidad = e.id_especialidad
      WHERE c.id_paciente = ?
      ORDER BY c.fecha_cita DESC, c.hora_inicio DESC
    `).all(idPaciente);

    const notificaciones = db.prepare('SELECT * FROM notificaciones_sms WHERE id_paciente = ? ORDER BY id_notificacion DESC').all(idPaciente);
    const recetas = db.prepare(`
      SELECT r.*, m.nombre_completo as medico_nombre, m.cedula_profesional
      FROM recetas_medicas r
      JOIN medicos m ON r.id_medico = m.id_medico
      WHERE r.id_paciente = ?
      ORDER BY r.id_receta DESC
    `).all(idPaciente);

    return sendJson(res, 200, {
      paciente: {
        ...paciente,
        edad_actual: calcularEdad(paciente.fecha_nacimiento)
      },
      vacunas,
      historial_citas: citas,
      recetas,
      notificaciones,
      expediente_clinico: null,
      nota_privacidad: 'La cartilla muestra información personal, vacunas, recetas e historial de citas.'
    });
  }

  // 5. POST /api/pacientes/:id/vacunas -> Agregar vacuna a la Cartilla Médica
  const matchVacuna = pathname.match(/^\/api\/pacientes\/(\d+)\/vacunas$/);
  if (method === 'POST' && matchVacuna) {
    const idPaciente = Number(matchVacuna[1]);
    const body = await readJsonBody(req);
    if (!body.nombre_vacuna || !body.dosis) {
      return sendJson(res, 400, { error_id: 'ERR-01', mensaje: 'Nombre de vacuna y dosis son obligatorios.' });
    }
    const stmt = db.prepare(`
      INSERT INTO cartilla_vacunas (id_paciente, nombre_vacuna, dosis, fecha_aplicacion, lote, observaciones)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      idPaciente,
      body.nombre_vacuna,
      body.dosis,
      body.fecha_aplicacion || new Date().toISOString().split('T')[0],
      body.lote || 'LOTE-GEN-2026',
      body.observaciones || 'Aplicada en consulta general'
    );
    return sendJson(res, 201, {
      mensaje_id: 'MSG-02',
      mensaje: 'Vacuna registrada exitosamente en la Cartilla Médica del paciente.'
    });
  }

  // 6. GET /api/citas -> Listar citas (filtrable por id_medico, id_paciente, tipo_cita)
  if (method === 'GET' && pathname === '/api/citas') {
    const idMedico = parsedUrl.searchParams.get('id_medico');
    const idPaciente = parsedUrl.searchParams.get('id_paciente');

    let sql = `
      SELECT c.*,
             p.nombre_completo as paciente_nombre,
             p.folio_expediente,
             p.curp,
             p.telefono as paciente_telefono,
             p.peso_kg,
             p.talla_cm,
             p.fecha_nacimiento,
             m.nombre_completo as medico_nombre,
             m.tipo_medico,
             m.cedula_profesional,
             e.nombre as especialidad_nombre
      FROM citas c
      JOIN pacientes p ON c.id_paciente = p.id_paciente
      JOIN medicos m ON c.id_medico = m.id_medico
      LEFT JOIN cat_especialidades e ON c.id_especialidad = e.id_especialidad
      WHERE 1=1
    `;
    const params = [];
    if (idMedico) {
      sql += ' AND c.id_medico = ?';
      params.push(Number(idMedico));
    }
    if (idPaciente) {
      sql += ' AND c.id_paciente = ?';
      params.push(Number(idPaciente));
    }
    sql += ' ORDER BY c.fecha_cita DESC, c.hora_inicio ASC';

    const citas = db.prepare(sql).all(...params);
    return sendJson(res, 200, citas);
  }

  // 7. POST /api/citas -> Agendar Cita de Medicina General o Especialidad (RN-03, RN-04, RN-05)
  if (method === 'POST' && pathname === '/api/citas') {
    const body = await readJsonBody(req);
    const idPaciente = Number(body.id_paciente);
    const idMedico = Number(body.id_medico);
    const tipoCita = body.tipo_cita || 'GENERAL';
    const fechaCita = (body.fecha_cita || '').trim();
    const horaInicio = (body.hora_inicio || '').trim();
    const duracionMin = Number(body.duracion_min || 20);
    const motivo = (body.motivo_consulta || '').trim();

    if (!idPaciente || !idMedico || !fechaCita || !horaInicio || !motivo) {
      return sendJson(res, 400, {
        error_id: 'ERR-03',
        mensaje: 'ERR-03: Todos los datos de la cita (paciente, médico, fecha, hora y motivo) son obligatorios.'
      });
    }

    if (!['GENERAL', 'ESPECIALIDAD'].includes(tipoCita)) {
      return sendJson(res, 400, { error_id: 'ERR-03', mensaje: 'Seleccione un tipo de cita válido.' });
    }
    const pac = db.prepare('SELECT * FROM pacientes WHERE id_paciente = ?').get(idPaciente);
    if (!pac) return sendJson(res, 404, { error_id: 'ERR-04', mensaje: 'Paciente no encontrado.' });
    const med = db.prepare('SELECT * FROM medicos WHERE id_medico = ?').get(idMedico);
    let idEspecialidad = null;
    let idReferencia = null;

    // Validar duración entre 15 y 30 minutos (RN-03)
    if (!Number.isInteger(duracionMin) || duracionMin < 15 || duracionMin > 30) {
      return sendJson(res, 400, {
        error_id: 'ERR-03',
        mensaje: 'ERR-03: La duración de una consulta médica debe ser de entre 15 y 30 minutos.'
      });
    }

    // Validar que no sea una fecha ni hora pasada
    const errFechaPasada = validarFechaYHoraNoPasada(fechaCita, horaInicio);
    if (errFechaPasada) {
      return sendJson(res, 400, {
        error_id: 'ERR-03',
        mensaje: errFechaPasada
      });
    }

    // Validar Lunes a Viernes (RN-03)
    if (!esDiaLaboralLunesAViernes(fechaCita)) {
      return sendJson(res, 400, {
        error_id: 'ERR-03',
        mensaje: 'ERR-03: Las consultas de Medicina General y Especialidad se agendan únicamente de Lunes a Viernes.'
      });
    }

    const horaFin = sumarMinutosHora(horaInicio, duracionMin);
    if (tipoCita === 'GENERAL') {
      if (!med?.disponible || med.tipo_medico !== 'GENERAL') {
        return sendJson(res, 400, { error_id: 'ERR-03', mensaje: 'Seleccione un médico general disponible.' });
      }
      // RN-03: Horario de consulta general de 09:00 a 16:00 hrs
      if (!horarioConsultaValido(tipoCita, horaInicio, horaFin)) {
        return sendJson(res, 400, {
          error_id: 'ERR-03',
          mensaje: 'ERR-03: El horario de Consulta de Medicina General es estrictamente de 09:00 a 16:00 hrs (Lunes a Viernes).'
        });
      }
    } else if (tipoCita === 'ESPECIALIDAD') {
      // RN-05: Para agendar especialidad en Recepción es OBLIGATORIA una Solicitud de Referencia previa del Médico General
      idReferencia = Number(body.id_referencia_origen || 0);
      if (!idReferencia) {
        return sendJson(res, 400, {
          error_id: 'ERR-05',
          mensaje: 'No se puede agendar una cita de especialidad sin una solicitud de referencia previa emitida por un Médico General.'
        });
      }
      const refExiste = db.prepare('SELECT * FROM referencias_especialidad WHERE id_referencia = ? AND id_paciente = ?').get(idReferencia, idPaciente);
      if (!refExiste) {
        return sendJson(res, 400, {
          error_id: 'ERR-05',
          mensaje: 'ERR-05: La referencia a especialidad indicada no existe o no pertenece al paciente seleccionado.'
        });
      }
      if (refExiste.estado !== 'PENDIENTE_CITA') {
        return sendJson(res, 409, { error_id: 'ERR-05', mensaje: 'Esta referencia ya se utilizó para agendar una cita.' });
      }
      idEspecialidad = refExiste.id_especialidad_destino;
      if ((body.id_especialidad != null && Number(body.id_especialidad) !== idEspecialidad) ||
          !med?.disponible || med.tipo_medico !== 'ESPECIALISTA' || med.id_especialidad !== idEspecialidad) {
        return sendJson(res, 400, { error_id: 'ERR-05', mensaje: 'Seleccione un especialista disponible de la especialidad indicada en la referencia.' });
      }
      // Horario de consulta de especialidad: 09:00 a 14:00 (matutino) o 15:00 a 20:00 (vespertino)
      if (!horarioConsultaValido(tipoCita, horaInicio, horaFin)) {
        return sendJson(res, 400, {
          error_id: 'ERR-03',
          mensaje: 'ERR-03: El horario de Consulta de Especialidad es de 09:00 a 14:00 hrs (Matutino) y de 15:00 a 20:00 hrs (Vespertino).'
        });
      }
    }

    const conflicto = buscarTraslape(fechaCita, horaInicio, horaFin, idMedico, idPaciente);
    if (conflicto) return responderTraslape(res, conflicto);

    const totalCitas = db.prepare('SELECT COUNT(*) as c FROM citas').get().c + 1;
    const folioCita = `CIT-2026-${String(totalCitas).padStart(4, '0')}`;
    const token = `TOK-${String(totalCitas).padStart(4, '0')}`;

    const ins = db.prepare(`
      INSERT INTO citas (
        folio_cita, id_paciente, id_medico, tipo_cita, id_especialidad,
        id_referencia_origen, fecha_cita, hora_inicio, hora_fin, duracion_min,
        motivo_consulta, estado, token_reprogramacion
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PROGRAMADA', ?)
    `);
    const linkBot = `${obtenerBaseUrl(req)}/?reprogramar=${token}`;
    const msgSms = `[Complejo Hospitalario] Hola ${pac.nombre_completo}, tu cita ${folioCita} (${tipoCita}) con ${med.nombre_completo} ha sido agendada para el ${fechaCita} de ${horaInicio} a ${horaFin} hrs.`;

    db.exec('BEGIN IMMEDIATE');
    try {
      if (idReferencia) {
        const uso = db.prepare("UPDATE referencias_especialidad SET estado = 'CITA_AGENDADA' WHERE id_referencia = ? AND estado = 'PENDIENTE_CITA'")
          .run(idReferencia);
        if (uso.changes !== 1) {
          db.exec('ROLLBACK');
          return sendJson(res, 409, { error_id: 'ERR-05', mensaje: 'Esta referencia ya se utilizó para agendar una cita.' });
        }
      }
      const info = ins.run(
        folioCita, idPaciente, idMedico, tipoCita, idEspecialidad, idReferencia,
        fechaCita, horaInicio, horaFin, duracionMin, motivo, token
      );
      db.prepare(`
        INSERT INTO notificaciones_sms (id_paciente, id_cita, canal, telefono_destino, tipo_evento, mensaje, link_bot_reprogramacion)
        VALUES (?, ?, 'SMS_WHATSAPP', ?, 'CITA_AGENDADA', ?, ?)
      `).run(idPaciente, info.lastInsertRowid, pac.telefono, msgSms, linkBot);
      db.exec('COMMIT');
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }

    return sendJson(res, 201, {
      mensaje_id: 'MSG-03',
      mensaje: `Cita ${folioCita} agendada exitosamente. La notificación quedó disponible en el portal del paciente.`,
      folio_cita: folioCita,
      notificacion_sms: msgSms
    });
  }

  // 8. POST /api/citas/reasignar -> Reasignación de citas por ausencia de médico (RN-10)
  if (method === 'POST' && pathname === '/api/citas/reasignar') {
    const body = await readJsonBody(req);
    const idCita = Number(body.id_cita);
    const idNuevoMedico = Number(body.id_nuevo_medico);

    const cita = db.prepare('SELECT * FROM citas WHERE id_cita = ?').get(idCita);
    if (!cita) {
      return sendJson(res, 404, { error_id: 'ERR-04', mensaje: 'Cita no encontrada.' });
    }
    if (cita.id_medico === idNuevoMedico) {
      return sendJson(res, 400, { error_id: 'ERR-04', mensaje: 'Debe seleccionar un médico distinto al médico ausente.' });
    }

    const nuevoMed = db.prepare('SELECT * FROM medicos WHERE id_medico = ?').get(idNuevoMedico);
    if (!['PROGRAMADA', 'REPROGRAMADA'].includes(cita.estado)) {
      return sendJson(res, 409, { error_id: 'ERR-04', mensaje: 'Sólo se pueden reasignar citas activas.' });
    }
    const tipoMedico = cita.tipo_cita === 'GENERAL' ? 'GENERAL' : 'ESPECIALISTA';
    if (!nuevoMed?.disponible || nuevoMed.tipo_medico !== tipoMedico ||
        (tipoMedico === 'ESPECIALISTA' && nuevoMed.id_especialidad !== cita.id_especialidad)) {
      return sendJson(res, 400, { error_id: 'ERR-04', mensaje: 'Seleccione un médico disponible del área correspondiente.' });
    }
    const conflicto = buscarTraslape(cita.fecha_cita, cita.hora_inicio, cita.hora_fin, idNuevoMedico, cita.id_paciente, idCita);
    if (conflicto) return responderTraslape(res, conflicto);
    const pac = db.prepare('SELECT * FROM pacientes WHERE id_paciente = ?').get(cita.id_paciente);

    db.prepare("UPDATE citas SET id_medico = ?, estado = 'REPROGRAMADA' WHERE id_cita = ?").run(idNuevoMedico, idCita);

    const linkBot = `${obtenerBaseUrl(req)}/?reprogramar=${cita.token_reprogramacion}`;
    const msgSms = `[Notificación de cita] Hola ${pac.nombre_completo}, por ausencia médica tu cita ${cita.folio_cita} del ${cita.fecha_cita} (${cita.hora_inicio}) fue reasignada a ${nuevoMed.nombre_completo}. Puedes cambiar la fecha desde el enlace de autogestión: ${linkBot}.`;

    db.prepare(`
      INSERT INTO notificaciones_sms (id_paciente, id_cita, canal, telefono_destino, tipo_evento, mensaje, link_bot_reprogramacion)
      VALUES (?, ?, 'SMS_WHATSAPP', ?, 'REASIGNACION_MEDICO', ?, ?)
    `).run(cita.id_paciente, idCita, pac.telefono, msgSms, linkBot);

    return sendJson(res, 200, {
      mensaje_id: 'MSG-04',
      mensaje: `Cita ${cita.folio_cita} reasignada a ${nuevoMed.nombre_completo}. La notificación quedó disponible en el portal del paciente.`,
      notificacion_sms: msgSms,
      link_bot: linkBot
    });
  }

  // 9. POST /api/citas/reprogramar-bot -> Paciente reprograma su cita mediante el link del Bot SMS
  if (method === 'POST' && pathname === '/api/citas/reprogramar-bot') {
    const body = await readJsonBody(req);
    const idCita = Number(body.id_cita);
    const nuevaFecha = (body.nueva_fecha || '').trim();
    const nuevaHora = (body.nueva_hora || '').trim();

    if (!idCita || !nuevaFecha || !nuevaHora) {
      return sendJson(res, 400, { error_id: 'ERR-03', mensaje: 'Id de cita, nueva fecha y nueva hora son obligatorios.' });
    }
    const errFechaPasada = validarFechaYHoraNoPasada(nuevaFecha, nuevaHora);
    if (errFechaPasada) {
      return sendJson(res, 400, { error_id: 'ERR-03', mensaje: errFechaPasada });
    }
    if (!esDiaLaboralLunesAViernes(nuevaFecha)) {
      return sendJson(res, 400, { error_id: 'ERR-03', mensaje: 'Solo se puede reprogramar en días hábiles de Lunes a Viernes.' });
    }

    const cita = db.prepare('SELECT * FROM citas WHERE id_cita = ?').get(idCita);
    if (!cita) {
      return sendJson(res, 404, { error_id: 'ERR-04', mensaje: 'Cita no encontrada.' });
    }

    const nuevaHoraFin = sumarMinutosHora(nuevaHora, cita.duracion_min);
    if (!['PROGRAMADA', 'REPROGRAMADA'].includes(cita.estado)) {
      return sendJson(res, 409, { error_id: 'ERR-04', mensaje: 'Sólo se pueden reprogramar citas activas.' });
    }
    if (!horarioConsultaValido(cita.tipo_cita, nuevaHora, nuevaHoraFin)) {
      return sendJson(res, 400, { error_id: 'ERR-03', mensaje: 'La cita debe quedar dentro del horario de atención.' });
    }
    const conflicto = buscarTraslape(nuevaFecha, nuevaHora, nuevaHoraFin, cita.id_medico, cita.id_paciente, idCita);
    if (conflicto) return responderTraslape(res, conflicto);
    db.prepare("UPDATE citas SET fecha_cita = ?, hora_inicio = ?, hora_fin = ?, estado = 'REPROGRAMADA' WHERE id_cita = ?")
      .run(nuevaFecha, nuevaHora, nuevaHoraFin, idCita);

    const pac = db.prepare('SELECT * FROM pacientes WHERE id_paciente = ?').get(cita.id_paciente);
    const msgSms = `[Confirmación de cambio] Tu cita ${cita.folio_cita} ha sido reprogramada exitosamente para el ${nuevaFecha} de ${nuevaHora} a ${nuevaHoraFin} hrs.`;

    db.prepare(`
      INSERT INTO notificaciones_sms (id_paciente, id_cita, canal, telefono_destino, tipo_evento, mensaje, link_bot_reprogramacion)
      VALUES (?, ?, 'SMS_WHATSAPP', ?, 'REPROGRAMACION_PACIENTE', ?, ?)
    `).run(cita.id_paciente, idCita, pac.telefono, msgSms, `${obtenerBaseUrl(req)}/?reprogramar=${cita.token_reprogramacion}`);

    return sendJson(res, 200, {
      mensaje_id: 'MSG-05',
      mensaje: msgSms
    });
  }

  // 10. GET / POST /api/urgencias -> Admisión rápida a Urgencias desde Recepción (sin cita)
  if (method === 'GET' && pathname === '/api/urgencias') {
    const rows = db.prepare(`
      SELECT u.*, p.nombre_completo as paciente_nombre, p.folio_expediente, p.curp
      FROM admisiones_urgencias u
      JOIN pacientes p ON u.id_paciente = p.id_paciente
      ORDER BY u.id_admision_urgencia DESC
    `).all();
    return sendJson(res, 200, rows);
  }

  if (method === 'POST' && pathname === '/api/urgencias') {
    const body = await readJsonBody(req);
    const totalTurno = db.prepare('SELECT COUNT(*) as c FROM admisiones_urgencias').get().c;
    if (totalTurno >= 200) {
      return sendJson(res, 400, {
        error_id: 'ERR-09',
        mensaje: 'ERR-09: Se alcanzó la capacidad máxima de 200 pacientes por turno en el área de Urgencias.'
      });
    }
    const idPaciente = Number(body.id_paciente);
    if (!idPaciente || !body.motivo_urgencia || !body.nombre_responsable || !body.telefono_responsable) {
      return sendJson(res, 400, {
        error_id: 'ERR-01',
        mensaje: 'Paciente, motivo de urgencia, nombre del responsable y teléfono del responsable son obligatorios.'
      });
    }
    const folioUrg = `URG-2026-${String(totalTurno + 1).padStart(4, '0')}`;
    db.prepare(`
      INSERT INTO admisiones_urgencias (
        folio_urgencia, id_paciente, padecimientos_reportados,
        motivo_urgencia, nombre_responsable, telefono_responsable, triaje_inicial
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      folioUrg,
      idPaciente,
      body.padecimientos_reportados || 'Ninguno reportado al ingreso',
      body.motivo_urgencia,
      body.nombre_responsable,
      body.telefono_responsable,
      body.triaje_inicial || 'NARANJA'
    );

    return sendJson(res, 201, {
      mensaje_id: 'MSG-06',
      mensaje: `Admisión a Urgencias registrada con folio ${folioUrg}. El paciente pasa directamente con el Médico de Urgencias.`
    });
  }

  // 11. GET / POST /api/consultas -> Atención de Consulta Médica General, actualización de Cartilla y Referencia a Especialidad
  if (method === 'GET' && pathname === '/api/consultas') {
    const idMedico = parsedUrl.searchParams.get('id_medico');
    let sql = `
      SELECT cm.*,
             c.folio_cita,
             p.nombre_completo as paciente_nombre,
             p.folio_expediente,
             p.curp,
             m.nombre_completo as medico_nombre,
             m.cedula_profesional
      FROM consultas_medicas cm
      JOIN citas c ON cm.id_cita = c.id_cita
      JOIN pacientes p ON cm.id_paciente = p.id_paciente
      JOIN medicos m ON cm.id_medico = m.id_medico
    `;
    const params = [];
    // RN-07: El Médico General solo visualiza el historial de sus propios pacientes
    if (idMedico) {
      sql += ' WHERE cm.id_medico = ?';
      params.push(Number(idMedico));
    }
    sql += ' ORDER BY cm.id_consulta DESC';
    return sendJson(res, 200, db.prepare(sql).all(...params));
  }

  if (method === 'POST' && pathname === '/api/consultas') {
    const body = await readJsonBody(req);
    const idCita = Number(body.id_cita);
    const cita = db.prepare('SELECT * FROM citas WHERE id_cita = ?').get(idCita);
    if (!cita) {
      return sendJson(res, 404, { error_id: 'ERR-04', mensaje: 'La cita indicada no existe.' });
    }
    if (cita.estado === 'ATENDIDA') {
      return sendJson(res, 409, { error_id: 'ERR-04', mensaje: 'Esta cita ya está marcada como atendida.' });
    }
    if (!['PROGRAMADA', 'REPROGRAMADA'].includes(cita.estado)) {
      return sendJson(res, 409, { error_id: 'ERR-04', mensaje: 'Sólo se puede registrar una consulta para una cita activa.' });
    }

    const peso = Number(body.peso_registrado_kg || 70);
    const talla = Number(body.talla_registrada_cm || 170);
    const diagnostico = (body.diagnostico || '').trim();
    const sintomas = (body.sintomas_subjetivos || '').trim();
    const exploracion = (body.exploracion_fisica || '').trim();
    const plan = (body.plan_tratamiento || '').trim();

    if (!diagnostico || !sintomas || !plan) {
      return sendJson(res, 400, {
        error_id: 'ERR-01',
        mensaje: 'Síntomas, diagnóstico clínico y plan de tratamiento son obligatorios para el expediente.'
      });
    }

    const countCons = db.prepare('SELECT COUNT(*) as c FROM consultas_medicas').get().c + 1;
    const folioCons = `CON-2026-${String(countCons).padStart(4, '0')}`;
    const reqEsp = body.requiere_especialidad ? 1 : 0;

    const infoCons = db.prepare(`
      INSERT INTO consultas_medicas (
        folio_consulta, id_cita, id_paciente, id_medico,
        peso_registrado_kg, talla_registrada_cm, presion_arterial,
        temperatura_c, frecuencia_cardiaca, sintomas_subjetivos,
        exploracion_fisica, diagnostico, plan_tratamiento, requiere_especialidad
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      folioCons,
      idCita,
      cita.id_paciente,
      cita.id_medico,
      peso,
      talla,
      body.presion_arterial || '120/80',
      Number(body.temperatura_c || 36.5),
      Number(body.frecuencia_cardiaca || 74),
      sintomas,
      exploracion || 'Exploración física general sin alteraciones adicionales.',
      diagnostico,
      plan,
      reqEsp
    );

    // Actualizar cita a ATENDIDA y sincronizar peso/talla/padecimientos en la Cartilla Médica del paciente
    db.prepare("UPDATE citas SET estado = 'ATENDIDA' WHERE id_cita = ?").run(idCita);
    db.prepare('UPDATE pacientes SET peso_kg = ?, talla_cm = ? WHERE id_paciente = ?').run(peso, talla, cita.id_paciente);

    let folioReferencia = null;
    if (reqEsp && body.id_especialidad_destino) {
      const countRef = db.prepare('SELECT COUNT(*) as c FROM referencias_especialidad').get().c + 1;
      folioReferencia = `REF-2026-${String(countRef).padStart(4, '0')}`;
      db.prepare(`
        INSERT INTO referencias_especialidad (
          folio_referencia, id_consulta, id_paciente, id_medico_general,
          id_especialidad_destino, motivo_referencia, resumen_clinico, prioridad
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        folioReferencia,
        infoCons.lastInsertRowid,
        cita.id_paciente,
        cita.id_medico,
        Number(body.id_especialidad_destino),
        body.motivo_referencia || `Referencia por diagnóstico: ${diagnostico}`,
        `${sintomas}. Diagnóstico: ${diagnostico}. Plan inicial: ${plan}`,
        body.prioridad_referencia || 'NORMAL'
      );
    }

    return sendJson(res, 201, {
      mensaje_id: 'MSG-07',
      mensaje: `Consulta ${folioCons} registrada y Cartilla Médica actualizada.${folioReferencia ? ` Se generó la Solicitud de Referencia a Especialidad ${folioReferencia} para Recepción.` : ''}`,
      id_consulta: infoCons.lastInsertRowid,
      folio_consulta: folioCons,
      folio_referencia: folioReferencia
    });
  }

  // 12. GET /api/referencias -> Listar solicitudes de referencia a especialidad para Recepción
  if (method === 'GET' && pathname === '/api/referencias') {
    const rows = db.prepare(`
      SELECT r.*,
             p.nombre_completo as paciente_nombre,
             p.folio_expediente,
             p.curp,
             m.nombre_completo as medico_general_nombre,
             e.nombre as especialidad_nombre,
             e.costo_consulta
      FROM referencias_especialidad r
      JOIN pacientes p ON r.id_paciente = p.id_paciente
      JOIN medicos m ON r.id_medico_general = m.id_medico
      JOIN cat_especialidades e ON r.id_especialidad_destino = e.id_especialidad
      ORDER BY r.id_referencia DESC
    `).all();
    return sendJson(res, 200, rows);
  }

  // 13. GET / POST /api/recetas -> Emisión y consulta de Recetas Médicas bajo Norma NOM-024-SSA3-2012 (RN-08, RN-09)
  if (method === 'GET' && pathname === '/api/recetas') {
    const recetas = db.prepare(`
      SELECT r.*,
             p.nombre_completo as paciente_nombre,
             p.sexo as paciente_sexo,
             p.folio_expediente,
             p.curp,
             m.nombre_completo as medico_nombre,
             m.cedula_profesional,
             m.institucion_egreso,
             m.telefono_contacto as medico_telefono,
             m.tipo_medico
      FROM recetas_medicas r
      JOIN pacientes p ON r.id_paciente = p.id_paciente
      JOIN medicos m ON r.id_medico = m.id_medico
      ORDER BY r.id_receta DESC
    `).all();

    const detStmt = db.prepare(`
      SELECT rd.*, cm.nombre_generico, cm.forma_farmaceutica, cm.posologia_gramaje, cm.presentacion, cm.es_controlado
      FROM receta_detalles rd
      JOIN cat_medicamentos cm ON rd.id_medicamento = cm.id_medicamento
      WHERE rd.id_receta = ?
    `);

    const resultado = recetas.map(rec => ({
      ...rec,
      medicamentos: detStmt.all(rec.id_receta)
    }));

    return sendJson(res, 200, resultado);
  }

  if (method === 'POST' && pathname === '/api/recetas') {
    const body = await readJsonBody(req);
    const idConsulta = Number(body.id_consulta);
    const consulta = db.prepare('SELECT * FROM consultas_medicas WHERE id_consulta = ?').get(idConsulta);
    if (!consulta) {
      return sendJson(res, 404, { error_id: 'ERR-04', mensaje: 'Consulta médica no encontrada para emitir receta.' });
    }

    const medico = db.prepare('SELECT * FROM medicos WHERE id_medico = ?').get(consulta.id_medico);
    const paciente = db.prepare('SELECT * FROM pacientes WHERE id_paciente = ?').get(consulta.id_paciente);
    const items = Array.isArray(body.medicamentos) ? body.medicamentos : [];

    if (items.length === 0) {
      return sendJson(res, 400, {
        error_id: 'ERR-06',
        mensaje: 'Debe incluir al menos un medicamento en la receta médica NOM-024-SSA3-2012.'
      });
    }

    // RN-08: El Médico General NO puede recetar medicamentos controlados (psicotrópicos, morfina, oncológicos, inmunosupresores)
    for (const item of items) {
      const medFarm = db.prepare('SELECT * FROM cat_medicamentos WHERE id_medicamento = ?').get(Number(item.id_medicamento));
      if (!medFarm) {
        return sendJson(res, 404, { error_id: 'ERR-06', mensaje: 'Medicamento no encontrado en el inventario de farmacia.' });
      }
      if (medico.tipo_medico === 'GENERAL' && medFarm.es_controlado === 1) {
        return sendJson(res, 403, {
          error_id: 'ERR-06',
          mensaje: `No se puede emitir la receta: el medicamento "${medFarm.nombre_generico}" es controlado y sólo puede ser prescrito por un Médico Especialista.`
        });
      }
    }

    const fechaExp = body.fecha_expedicion || new Date().toISOString().split('T')[0];
    const fechaSurt = body.fecha_surtimiento || fechaExp;
    const fechaVenc72h = sumar72HorasNaturales(fechaSurt);
    const edadPac = calcularEdad(paciente.fecha_nacimiento);

    const countRec = db.prepare('SELECT COUNT(*) as c FROM recetas_medicas').get().c + 1;
    const folioRec = `REC-2026-${String(countRec).padStart(4, '0')}`;
    const firmaDigital = `FIRMA-NOM024-${medico.codigo_medico}-CED${medico.cedula_profesional}-${Date.now().toString(16).toUpperCase()}`;
    const leyenda72h = 'NORMA NOM-024-SSA3-2012: Esta receta de medicina general tiene una vigencia máxima de 72 horas naturales (contemplando sábado y domingo) a partir de su fecha de surtimiento para ser canjeada en farmacia.';

    const infoRec = db.prepare(`
      INSERT INTO recetas_medicas (
        folio_receta, id_consulta, id_paciente, id_medico,
        fecha_expedicion, fecha_surtimiento, fecha_vencimiento_72h,
        diagnostico_receta, peso_paciente_kg, talla_paciente_cm, edad_paciente,
        firma_digital, leyenda_normativa, estado
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'VIGENTE')
    `).run(
      folioRec,
      idConsulta,
      paciente.id_paciente,
      medico.id_medico,
      fechaExp,
      fechaSurt,
      fechaVenc72h,
      consulta.diagnostico,
      consulta.peso_registrado_kg,
      consulta.talla_registrada_cm,
      edadPac,
      firmaDigital,
      leyenda72h
    );

    const insDet = db.prepare(`
      INSERT INTO receta_detalles (
        id_receta, id_medicamento, dosis_indicada, frecuencia,
        duracion_tratamiento, cantidad_envases, instrucciones_adicionales
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    for (const item of items) {
      insDet.run(
        infoRec.lastInsertRowid,
        Number(item.id_medicamento),
        item.dosis_indicada || '1 unidad vía oral',
        item.frecuencia || 'Cada 8 horas',
        item.duracion_tratamiento || '7 días',
        Number(item.cantidad_envases || 1),
        item.instrucciones_adicionales || 'Tomar con alimentos'
      );
    }

    return sendJson(res, 201, {
      mensaje_id: 'MSG-08',
      mensaje: `Receta Médica ${folioRec} expedida conforme a la norma NOM-024-SSA3-2012. Vigente para surtimiento del ${fechaSurt} al ${fechaVenc72h} (72 horas).`,
      id_receta: infoRec.lastInsertRowid,
      folio_receta: folioRec
    });
  }

  // 14. GET / POST /api/facturas -> Gestión de cargos, pagos y facturación en Recepción (RN-11, RN-12)
  if (method === 'GET' && pathname === '/api/facturas') {
    const facturas = db.prepare(`
      SELECT f.*, p.nombre_completo as paciente_nombre, p.folio_expediente, p.curp
      FROM facturas f
      JOIN pacientes p ON f.id_paciente = p.id_paciente
      ORDER BY f.id_factura DESC
    `).all();

    const detStmt = db.prepare('SELECT * FROM factura_conceptos WHERE id_factura = ?');
    const resultado = facturas.map(f => ({
      ...f,
      conceptos: detStmt.all(f.id_factura)
    }));
    return sendJson(res, 200, resultado);
  }

  if (method === 'POST' && pathname === '/api/facturas') {
    const body = await readJsonBody(req);
    const idPaciente = Number(body.id_paciente);
    const pac = db.prepare('SELECT * FROM pacientes WHERE id_paciente = ?').get(idPaciente);
    if (!pac) {
      return sendJson(res, 404, { error_id: 'ERR-04', mensaje: 'Paciente no encontrado para facturación.' });
    }

    const conceptos = Array.isArray(body.conceptos) ? body.conceptos : [];
    if (conceptos.length === 0) {
      return sendJson(res, 400, { error_id: 'ERR-08', mensaje: 'Debe agregar al menos un concepto de cobro en la factura.' });
    }

    let subtotal = 0;
    for (const c of conceptos) {
      subtotal += Number(c.cantidad || 1) * Number(c.costo_unitario || 0);
    }
    const iva = Number((subtotal * 0.16).toFixed(2));
    const total = Number((subtotal + iva).toFixed(2));

    const countFac = db.prepare('SELECT COUNT(*) as c FROM facturas').get().c + 1;
    const folioFac = `FAC-2026-${String(countFac).padStart(4, '0')}`;

    const infoFac = db.prepare(`
      INSERT INTO facturas (
        folio_factura, id_paciente, rfc_facturacion, razon_social,
        regimen_fiscal, constancia_fiscal_ref, subtotal, iva, total,
        metodo_pago, estado_pago
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PAGADA')
    `).run(
      folioFac,
      idPaciente,
      (body.rfc_facturacion || pac.rfc).toUpperCase(),
      body.razon_social || pac.nombre_completo,
      body.regimen_fiscal || '612 - Personas Físicas con Actividades Empresariales y Profesionales',
      body.constancia_fiscal_ref || `CSF-SAT-${pac.rfc}`,
      Number(subtotal.toFixed(2)),
      iva,
      total,
      body.metodo_pago || 'TARJETA_CREDITO'
    );

    const insConc = db.prepare(`
      INSERT INTO factura_conceptos (
        id_factura, tipo_servicio, descripcion, fecha_servicio,
        cantidad, costo_unitario, importe_neto
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const hoy = new Date().toISOString().split('T')[0];
    for (const c of conceptos) {
      const cant = Number(c.cantidad || 1);
      const unit = Number(c.costo_unitario || 0);
      insConc.run(
        infoFac.lastInsertRowid,
        c.tipo_servicio || 'CONSULTA_GENERAL',
        c.descripcion,
        c.fecha_servicio || hoy,
        cant,
        unit,
        Number((cant * unit).toFixed(2))
      );
    }

    return sendJson(res, 201, {
      mensaje_id: 'MSG-09',
      mensaje: `Factura digital ${folioFac} emitida y pagada exitosamente por un total de $${total.toFixed(2)} MXN.`,
      folio_factura: folioFac,
      total
    });
  }

  // 15. GET /api/logs -> Consultar o descargar bitácora persistente de accesos (logs/accesos.log)
  if (method === 'GET' && pathname === '/api/logs') {
    const descargar = parsedUrl.searchParams.get('download') === '1';
    const limit = Math.min(1000, Math.max(10, Number(parsedUrl.searchParams.get('limit') || 150)));
    const contenido = fs.existsSync(ACCESS_LOG_PATH) ? fs.readFileSync(ACCESS_LOG_PATH, 'utf8') : '';

    if (descargar) {
      const buf = Buffer.from(contenido || 'Sin registros aún.\n', 'utf8');
      res.writeHead(200, {
        'Content-Type': 'text/plain; charset=utf-8',
        'Content-Disposition': 'attachment; filename="accesos_hospital.log"',
        'Content-Length': buf.length
      });
      return res.end(buf);
    }

    const lineas = contenido.split('\n').filter(Boolean);
    return sendJson(res, 200, {
      archivo: ACCESS_LOG_PATH,
      total_lineas: lineas.length,
      lineas: lineas.slice(-limit).reverse()
    });
  }

  return sendJson(res, 404, { error: 'Endpoint no encontrado en la API hospitalaria' });
}

// ============================================================================
// SERVIDOR DE ARCHIVOS ESTÁTICOS + API
// ============================================================================
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml'
};

const server = http.createServer(async (req, res) => {
  const inicioMs = Date.now();
  const ipCliente = obtenerIpCliente(req);
  const ua = req.headers['user-agent'] || '-';

  res.on('finish', () => {
    registrarAccesoLog({
      ip: ipCliente,
      method: req.method,
      url: req.url,
      status: res.statusCode,
      durationMs: Date.now() - inicioMs,
      userAgent: ua
    });
  });

  try {
    const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

    if (parsedUrl.pathname === '/favicon.ico') {
      res.writeHead(204);
      return res.end();
    }

    if (parsedUrl.pathname.startsWith('/api/')) {
      return await handleApi(req, res, parsedUrl);
    }

    let filePath = parsedUrl.pathname === '/' ? '/hospital_admision.html' : parsedUrl.pathname;
    filePath = path.normalize(filePath).replace(/^(\.\.[/\\])+/, '');
    const absPath = path.join(PUBLIC_DIR, filePath);

    if (fs.existsSync(absPath) && fs.statSync(absPath).isFile()) {
      const ext = path.extname(absPath);
      const buf = fs.readFileSync(absPath);
      return enviarConCompresion(req, res, 200, {
        'Content-Type': MIME_TYPES[ext] || 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache'
      }, buf);
    } else {
      const indexHtml = path.join(PUBLIC_DIR, 'hospital_admision.html');
      const buf = fs.readFileSync(indexHtml);
      return enviarConCompresion(req, res, 200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-cache'
      }, buf);
    }
  } catch (err) {
    console.error('Error en servidor:', err);
    registrarAccesoLog({
      ip: ipCliente,
      method: req.method,
      url: req.url,
      status: 500,
      durationMs: Date.now() - inicioMs,
      userAgent: ua,
      detalle: `ERR=${err.message}`
    });
    sendJson(res, 500, { error_id: 'ERR-99', mensaje: err.message || 'Error interno del servidor' });
  }
});

function obtenerIpRedLocal() {
  const os = require('node:os');
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

if (require.main === module) {
  server.on('clientError', (err, socket) => {
    const ip = socket?.remoteAddress || 'desconocida';
    registrarAccesoLog({
      ip,
      method: 'TCP',
      url: '(clientError)',
      status: 400,
      durationMs: 0,
      userAgent: '-',
      detalle: err.message
    });
    if (socket.writable) {
      socket.end('HTTP/1.1 400 Bad Request\r\nContent-Type: text/plain; charset=utf-8\r\n\r\nUsa http:// (sin la s) para entrar por IP local.\r\n');
    }
  });

  let tunnelProc = null;
  let cerrando = false;

  function apagarTodo(motivo = 'Cierre solicitado') {
    if (cerrando) return;
    cerrando = true;
    console.log(`\n[${motivo}] Cerrando túnel y servidor hospitalario...`);
    if (tunnelProc && !tunnelProc.killed) {
      try {
        tunnelProc.kill('SIGTERM');
      } catch (_) {}
    }
    if (typeof server.closeAllConnections === 'function') {
      server.closeAllConnections();
    }
    server.close(() => {
      try {
        db.close();
      } catch (_) {}
      console.log('Servidor y túnel cerrados por completo.');
      process.exit(0);
    });
    setTimeout(() => process.exit(0), 1000).unref();
  }

  process.on('SIGINT', () => apagarTodo('Ctrl+C'));
  process.on('SIGTERM', () => apagarTodo('SIGTERM'));

  server.listen(PORT, '0.0.0.0', () => {
    const ipLocal = obtenerIpRedLocal();
    const urlWifi = `http://${ipLocal}:${PORT}`;
    console.log('====================================================================');
    console.log(' SISTEMA DE GESTIÓN HOSPITALARIA ESCOM - ADMISIÓN Y CONSULTA');
    console.log(` Local (esta Mac):         http://localhost:${PORT}`);
    console.log(` Misma red Wi-Fi:          ${urlWifi}`);
    console.log(` Base de datos SQLite:     ${DB_PATH}`);
    console.log(` Logs (otra terminal):     tail -f logs/accesos.log`);
    console.log('====================================================================');

    const soloLocal = process.argv.includes('--local') || process.env.NO_TUNNEL === '1';
    if (soloLocal) {
      console.log(` QR para mismo Wi-Fi (${urlWifi}):\n`);
      console.log(renderQrEnConsola(urlWifi));
      console.log('\n Presiona Control + C para cerrar.');
      return;
    }

    console.log(' Generando URL remota y código QR para otras redes Wi-Fi...\n');
    const tunelLogPath = path.join(LOGS_DIR, 'tunel.log');
    let urlMostrada = false;

    tunnelProc = spawn(
      'ssh',
      [
        '-T',
        '-o', 'ServerAliveInterval=30',
        '-o', 'ServerAliveCountMax=3',
        '-o', 'ExitOnForwardFailure=yes',
        '-R', `80:127.0.0.1:${PORT}`,
        'nokey@localhost.run'
      ],
      { stdio: ['ignore', 'pipe', 'pipe'] }
    );

    const procesarSalidaTunel = (chunk) => {
      const txt = chunk.toString();
      fs.appendFile(tunelLogPath, txt, () => {});
      if (!urlMostrada) {
        const match = txt.match(/https:\/\/[a-z0-9-]+\.(?:app\.)?lhr\.life\b/i);
        if (match) {
          urlMostrada = true;
          const urlRemota = match[0];
          console.log(` Otra red Wi-Fi / Datos:    ${urlRemota}`);
          console.log('\n Escanea este Código QR desde cualquier dispositivo:\n');
          console.log(renderQrEnConsola(urlRemota));
          console.log('\n Presiona Control + C para cerrar servidor y túnel por completo.');
          console.log('====================================================================');
        }
      }
    };

    tunnelProc.stdout.on('data', procesarSalidaTunel);
    tunnelProc.stderr.on('data', procesarSalidaTunel);

    tunnelProc.on('error', () => {
      console.log(` No se pudo abrir túnel remoto. Usa en mismo Wi-Fi:\n ${urlWifi}\n`);
      console.log(renderQrEnConsola(urlWifi));
    });

    tunnelProc.on('exit', () => {
      if (cerrando) return;
      if (!urlMostrada) {
        console.log(` Túnel remoto no disponible. Servidor activo en mismo Wi-Fi: ${urlWifi}\n`);
        console.log(renderQrEnConsola(urlWifi));
        console.log('\n Presiona Control + C para cerrar.');
      }
    });
  });
}

module.exports = { db, handleApi, server };

