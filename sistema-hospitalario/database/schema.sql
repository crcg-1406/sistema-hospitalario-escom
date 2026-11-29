-- ============================================================================
-- ESQUEMA DE BASE DE DATOS NORMALIZADO (3FN)
-- SISTEMA DE GESTIÓN HOSPITALARIA - MÓDULO DE ADMISIÓN Y CONSULTA GENERAL
-- Motor: SQLite 3 (Nativo en Node.js vía node:sqlite)
-- ============================================================================

PRAGMA foreign_keys = ON;

-- 1. Catálogo de Códigos de Parentesco (RN-01)
-- 1: Titular, 2: Esposa o Cónyuge, 3: Hijos, 4: Padres, 5: Hermanos
CREATE TABLE IF NOT EXISTS cat_parentesco (
    id_parentesco INTEGER PRIMARY KEY,
    codigo INTEGER NOT NULL UNIQUE CHECK (codigo BETWEEN 1 AND 5),
    descripcion TEXT NOT NULL
);

-- 2. Catálogo de Categorías de Cartilla Médica por Edad (RN-02)
-- <12: Infante/Menor, 12-17: Adolescente, 18-39: Adulto Joven, 40-64: Adulto Mediana Edad, >=65: Adulto Mayor
CREATE TABLE IF NOT EXISTS cat_categoria_cartilla (
    id_categoria INTEGER PRIMARY KEY AUTOINCREMENT,
    clave TEXT NOT NULL UNIQUE,
    nombre TEXT NOT NULL,
    edad_min INTEGER NOT NULL,
    edad_max INTEGER NOT NULL,
    descripcion TEXT NOT NULL
);

-- 3. Catálogo de Especialidades Médicas (Mínimo 20 especialidades - RN-06)
CREATE TABLE IF NOT EXISTS cat_especialidades (
    id_especialidad INTEGER PRIMARY KEY AUTOINCREMENT,
    codigo TEXT NOT NULL UNIQUE,
    nombre TEXT NOT NULL UNIQUE,
    costo_consulta REAL NOT NULL DEFAULT 1500.00 CHECK (costo_consulta BETWEEN 1200.00 AND 2000.00),
    horario_matutino TEXT NOT NULL DEFAULT '09:00 - 14:00',
    horario_vespertino TEXT NOT NULL DEFAULT '15:00 - 20:00',
    activo INTEGER NOT NULL DEFAULT 1
);

-- 4. Tabla de Médicos (Generales y Especialistas para referencias)
CREATE TABLE IF NOT EXISTS medicos (
    id_medico INTEGER PRIMARY KEY AUTOINCREMENT,
    codigo_medico TEXT NOT NULL UNIQUE,
    nombre_completo TEXT NOT NULL,
    tipo_medico TEXT NOT NULL CHECK (tipo_medico IN ('GENERAL', 'ESPECIALISTA', 'URGENCIAS')),
    id_especialidad INTEGER,
    cedula_profesional TEXT NOT NULL UNIQUE,
    institucion_egreso TEXT NOT NULL,
    horario_inicio TEXT NOT NULL DEFAULT '09:00',
    horario_fin TEXT NOT NULL DEFAULT '16:00',
    telefono_contacto TEXT NOT NULL,
    honorarios_base REAL NOT NULL DEFAULT 500.00,
    disponible INTEGER NOT NULL DEFAULT 1,
    FOREIGN KEY (id_especialidad) REFERENCES cat_especialidades(id_especialidad)
);

-- 5. Tabla de Pacientes (Identificados por CURP/RFC y Parentesco - RN-01)
CREATE TABLE IF NOT EXISTS pacientes (
    id_paciente INTEGER PRIMARY KEY AUTOINCREMENT,
    folio_expediente TEXT NOT NULL UNIQUE,
    curp TEXT NOT NULL UNIQUE,
    rfc TEXT NOT NULL,
    nombre_completo TEXT NOT NULL,
    fecha_nacimiento TEXT NOT NULL,
    sexo TEXT NOT NULL CHECK (sexo IN ('M', 'F')),
    tipo_sangre TEXT NOT NULL DEFAULT 'O+',
    peso_kg REAL NOT NULL DEFAULT 70.0,
    talla_cm REAL NOT NULL DEFAULT 170.0,
    direccion TEXT NOT NULL,
    telefono TEXT NOT NULL,
    contacto_emergencia_nombre TEXT,
    contacto_emergencia_telefono TEXT,
    id_parentesco INTEGER NOT NULL DEFAULT 1,
    curp_titular TEXT,
    id_categoria_cartilla INTEGER NOT NULL,
    padecimientos_cronicos TEXT DEFAULT 'Ninguno',
    alergias TEXT DEFAULT 'Ninguna conocida',
    foto_url TEXT DEFAULT 'default-avatar.png',
    fecha_registro TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
    FOREIGN KEY (id_parentesco) REFERENCES cat_parentesco(id_parentesco),
    FOREIGN KEY (id_categoria_cartilla) REFERENCES cat_categoria_cartilla(id_categoria)
);

-- 6. Tabla de Registro de Vacunas en Cartilla Médica
CREATE TABLE IF NOT EXISTS cartilla_vacunas (
    id_vacuna INTEGER PRIMARY KEY AUTOINCREMENT,
    id_paciente INTEGER NOT NULL,
    nombre_vacuna TEXT NOT NULL,
    dosis TEXT NOT NULL,
    fecha_aplicacion TEXT NOT NULL,
    lote TEXT,
    observaciones TEXT,
    FOREIGN KEY (id_paciente) REFERENCES pacientes(id_paciente) ON DELETE CASCADE
);

-- 7. Tabla de Citas Médicas (Consulta General y Especialidad - RN-03, RN-04, RN-05)
CREATE TABLE IF NOT EXISTS citas (
    id_cita INTEGER PRIMARY KEY AUTOINCREMENT,
    folio_cita TEXT NOT NULL UNIQUE,
    id_paciente INTEGER NOT NULL,
    id_medico INTEGER NOT NULL,
    tipo_cita TEXT NOT NULL CHECK (tipo_cita IN ('GENERAL', 'ESPECIALIDAD')),
    id_especialidad INTEGER,
    id_referencia_origen INTEGER,
    fecha_cita TEXT NOT NULL,
    hora_inicio TEXT NOT NULL,
    hora_fin TEXT NOT NULL,
    duracion_min INTEGER NOT NULL DEFAULT 20 CHECK (duracion_min BETWEEN 15 AND 30),
    motivo_consulta TEXT NOT NULL,
    estado TEXT NOT NULL DEFAULT 'PROGRAMADA' CHECK (estado IN ('PROGRAMADA', 'REPROGRAMADA', 'ATENDIDA', 'CANCELADA')),
    token_reprogramacion TEXT,
    fecha_creacion TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
    FOREIGN KEY (id_paciente) REFERENCES pacientes(id_paciente),
    FOREIGN KEY (id_medico) REFERENCES medicos(id_medico),
    FOREIGN KEY (id_especialidad) REFERENCES cat_especialidades(id_especialidad)
);

-- 8. Tabla de Consultas Médicas / Notas de Expediente Clínico (RN-07)
CREATE TABLE IF NOT EXISTS consultas_medicas (
    id_consulta INTEGER PRIMARY KEY AUTOINCREMENT,
    folio_consulta TEXT NOT NULL UNIQUE,
    id_cita INTEGER NOT NULL UNIQUE,
    id_paciente INTEGER NOT NULL,
    id_medico INTEGER NOT NULL,
    fecha_hora_atencion TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
    peso_registrado_kg REAL NOT NULL,
    talla_registrada_cm REAL NOT NULL,
    presion_arterial TEXT NOT NULL DEFAULT '120/80',
    temperatura_c REAL NOT NULL DEFAULT 36.6,
    frecuencia_cardiaca INTEGER NOT NULL DEFAULT 72,
    sintomas_subjetivos TEXT NOT NULL,
    exploracion_fisica TEXT NOT NULL,
    diagnostico TEXT NOT NULL,
    plan_tratamiento TEXT NOT NULL,
    requiere_especialidad INTEGER NOT NULL DEFAULT 0,
    FOREIGN KEY (id_cita) REFERENCES citas(id_cita),
    FOREIGN KEY (id_paciente) REFERENCES pacientes(id_paciente),
    FOREIGN KEY (id_medico) REFERENCES medicos(id_medico)
);

-- 9. Tabla de Solicitudes de Referencia a Especialidad (RN-05)
CREATE TABLE IF NOT EXISTS referencias_especialidad (
    id_referencia INTEGER PRIMARY KEY AUTOINCREMENT,
    folio_referencia TEXT NOT NULL UNIQUE,
    id_consulta INTEGER NOT NULL,
    id_paciente INTEGER NOT NULL,
    id_medico_general INTEGER NOT NULL,
    id_especialidad_destino INTEGER NOT NULL,
    motivo_referencia TEXT NOT NULL,
    resumen_clinico TEXT NOT NULL,
    prioridad TEXT NOT NULL DEFAULT 'NORMAL' CHECK (prioridad IN ('NORMAL', 'ALTA', 'URGENTE')),
    estado TEXT NOT NULL DEFAULT 'PENDIENTE_CITA' CHECK (estado IN ('PENDIENTE_CITA', 'CITA_AGENDADA', 'ATENDIDA')),
    fecha_solicitud TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
    FOREIGN KEY (id_consulta) REFERENCES consultas_medicas(id_consulta),
    FOREIGN KEY (id_paciente) REFERENCES pacientes(id_paciente),
    FOREIGN KEY (id_medico_general) REFERENCES medicos(id_medico),
    FOREIGN KEY (id_especialidad_destino) REFERENCES cat_especialidades(id_especialidad)
);

-- 10. Catálogo de Medicamentos de Farmacia (RN-08, RN-09)
CREATE TABLE IF NOT EXISTS cat_medicamentos (
    id_medicamento INTEGER PRIMARY KEY AUTOINCREMENT,
    codigo_med TEXT NOT NULL UNIQUE,
    nombre_generico TEXT NOT NULL,
    forma_farmaceutica TEXT NOT NULL,
    posologia_gramaje TEXT NOT NULL,
    presentacion TEXT NOT NULL,
    es_controlado INTEGER NOT NULL DEFAULT 0 CHECK (es_controlado IN (0, 1)),
    laboratorio TEXT NOT NULL,
    stock_actual INTEGER NOT NULL DEFAULT 50,
    fecha_caducidad TEXT NOT NULL,
    costo_base REAL NOT NULL,
    precio_publico REAL NOT NULL -- Incluye margen de 15% a 20%
);

-- 11. Tabla de Recetas Médicas (Norma NOM-024-SSA3-2012 - RN-08, RN-09)
CREATE TABLE IF NOT EXISTS recetas_medicas (
    id_receta INTEGER PRIMARY KEY AUTOINCREMENT,
    folio_receta TEXT NOT NULL UNIQUE,
    id_consulta INTEGER NOT NULL,
    id_paciente INTEGER NOT NULL,
    id_medico INTEGER NOT NULL,
    fecha_expedicion TEXT NOT NULL,
    fecha_surtimiento TEXT NOT NULL,
    fecha_vencimiento_72h TEXT NOT NULL,
    diagnostico_receta TEXT NOT NULL,
    peso_paciente_kg REAL NOT NULL,
    talla_paciente_cm REAL NOT NULL,
    edad_paciente INTEGER NOT NULL,
    firma_digital TEXT NOT NULL,
    leyenda_normativa TEXT NOT NULL,
    estado TEXT NOT NULL DEFAULT 'VIGENTE' CHECK (estado IN ('VIGENTE', 'SURTIDA', 'VENCIDA', 'CANCELADA')),
    FOREIGN KEY (id_consulta) REFERENCES consultas_medicas(id_consulta),
    FOREIGN KEY (id_paciente) REFERENCES pacientes(id_paciente),
    FOREIGN KEY (id_medico) REFERENCES medicos(id_medico)
);

-- 12. Detalle de Medicamentos por Receta (3FN)
CREATE TABLE IF NOT EXISTS receta_detalles (
    id_detalle_receta INTEGER PRIMARY KEY AUTOINCREMENT,
    id_receta INTEGER NOT NULL,
    id_medicamento INTEGER NOT NULL,
    dosis_indicada TEXT NOT NULL,
    frecuencia TEXT NOT NULL,
    duracion_tratamiento TEXT NOT NULL,
    cantidad_envases INTEGER NOT NULL DEFAULT 1,
    instrucciones_adicionales TEXT,
    FOREIGN KEY (id_receta) REFERENCES recetas_medicas(id_receta) ON DELETE CASCADE,
    FOREIGN KEY (id_medicamento) REFERENCES cat_medicamentos(id_medicamento)
);

-- 13. Tabla de Admisión Inicial a Urgencias desde Recepción (Sin cita previa)
CREATE TABLE IF NOT EXISTS admisiones_urgencias (
    id_admision_urgencia INTEGER PRIMARY KEY AUTOINCREMENT,
    folio_urgencia TEXT NOT NULL UNIQUE,
    id_paciente INTEGER NOT NULL,
    padecimientos_reportados TEXT NOT NULL,
    motivo_urgencia TEXT NOT NULL,
    nombre_responsable TEXT NOT NULL,
    telefono_responsable TEXT NOT NULL,
    triaje_inicial TEXT NOT NULL DEFAULT 'NARANJA' CHECK (triaje_inicial IN ('VERDE', 'NARANJA', 'ROJO')),
    estado TEXT NOT NULL DEFAULT 'EN_VALORACION' CHECK (estado IN ('EN_VALORACION', 'EN_OBSERVACION', 'ALTA_DIRECTA', 'HOSPITALIZADO')),
    fecha_hora_ingreso TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
    FOREIGN KEY (id_paciente) REFERENCES pacientes(id_paciente)
);

-- 14. Tabla de Notificaciones SMS / WhatsApp al Paciente (RN-10)
CREATE TABLE IF NOT EXISTS notificaciones_sms (
    id_notificacion INTEGER PRIMARY KEY AUTOINCREMENT,
    id_paciente INTEGER NOT NULL,
    id_cita INTEGER,
    canal TEXT NOT NULL DEFAULT 'SMS_WHATSAPP',
    telefono_destino TEXT NOT NULL,
    tipo_evento TEXT NOT NULL CHECK (tipo_evento IN ('CITA_AGENDADA', 'REASIGNACION_MEDICO', 'REPROGRAMACION_PACIENTE', 'RECORDATORIO')),
    mensaje TEXT NOT NULL,
    link_bot_reprogramacion TEXT,
    fecha_envio TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
    FOREIGN KEY (id_paciente) REFERENCES pacientes(id_paciente),
    FOREIGN KEY (id_cita) REFERENCES citas(id_cita)
);

-- 15. Tabla de Facturación y Pagos en Recepción (RN-11, RN-12)
CREATE TABLE IF NOT EXISTS facturas (
    id_factura INTEGER PRIMARY KEY AUTOINCREMENT,
    folio_factura TEXT NOT NULL UNIQUE,
    id_paciente INTEGER NOT NULL,
    rfc_facturacion TEXT NOT NULL,
    razon_social TEXT NOT NULL,
    regimen_fiscal TEXT NOT NULL DEFAULT '612 - Personas Físicas con Actividades Empresariales y Profesionales',
    constancia_fiscal_ref TEXT NOT NULL,
    fecha_emision TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
    subtotal REAL NOT NULL,
    iva REAL NOT NULL,
    total REAL NOT NULL,
    metodo_pago TEXT NOT NULL DEFAULT 'TARJETA_CREDITO',
    estado_pago TEXT NOT NULL DEFAULT 'PAGADA' CHECK (estado_pago IN ('PENDIENTE', 'PAGADA', 'CANCELADA')),
    FOREIGN KEY (id_paciente) REFERENCES pacientes(id_paciente)
);

-- 16. Detalle de Conceptos de Factura (3FN)
CREATE TABLE IF NOT EXISTS factura_conceptos (
    id_concepto INTEGER PRIMARY KEY AUTOINCREMENT,
    id_factura INTEGER NOT NULL,
    tipo_servicio TEXT NOT NULL CHECK (tipo_servicio IN ('CONSULTA_GENERAL', 'CONSULTA_ESPECIALIDAD', 'URGENCIAS', 'HOSPITALIZACION_DIA', 'HONORARIOS_CICLO_3DIAS', 'MEDICAMENTO')),
    descripcion TEXT NOT NULL,
    fecha_servicio TEXT NOT NULL,
    cantidad INTEGER NOT NULL DEFAULT 1,
    costo_unitario REAL NOT NULL,
    importe_neto REAL NOT NULL,
    FOREIGN KEY (id_factura) REFERENCES facturas(id_factura) ON DELETE CASCADE
);
