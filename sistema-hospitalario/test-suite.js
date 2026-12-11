const { URL } = require('node:url');
const { EventEmitter } = require('node:events');
// Las pruebas empiezan con datos semilla y nunca abren hospital.db.
process.env.HOSPITAL_TEST_DATABASE = 'memory';
const { handleApi, db } = require('./server.js');

async function callApi(method, urlStr, bodyObj = null) {
  const req = new EventEmitter();
  req.method = method;
  const res = {
    statusCode: 200,
    headers: {},
    body: '',
    writeHead(st, h) {
      this.statusCode = st;
      this.headers = h;
    },
    end(str) {
      this.body = str;
    }
  };
  const parsedUrl = new URL(urlStr, 'http://localhost:3000');
  const promise = handleApi(req, res, parsedUrl);
  if (bodyObj) {
    process.nextTick(() => {
      req.emit('data', Buffer.from(JSON.stringify(bodyObj)));
      req.emit('end');
    });
  } else {
    process.nextTick(() => req.emit('end'));
  }
  await promise;
  return { status: res.statusCode, data: JSON.parse(res.body) };
}

function proximoDiaHabil(offsetDiasHabiles = 1) {
  const d = new Date();
  let cont = 0;
  while (cont < offsetDiasHabiles) {
    d.setDate(d.getDate() + 1);
    const day = d.getDay();
    if (day >= 1 && day <= 5) cont++;
  }
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dayStr = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${dayStr}`;
}

async function runTests() {
  console.log('================================================================================');
  console.log(' EJECUCIÓN AUTOMATIZADA DEL DOCUMENTO DE PRUEBAS (CP-01 A CP-20)');
  console.log(' MÓDULO: ADMISIÓN Y CONSULTA GENERAL (EQUIPO 1)');
  console.log('================================================================================\n');

  const resultados = [];
  function registrar(id, cu, ca, ok, detalle) {
    resultados.push({ id, cu, ca, estado: ok ? 'APROBADA' : 'FALLIDA', detalle });
    console.log(`[${ok ? 'OK' : 'FAIL'}] ${id} (${cu} / ${ca}): ${detalle}`);
  }

  // CP-01: Alta de paciente válido (RN-01)
  const r01 = await callApi('POST', '/api/pacientes', {
    nombre_completo: 'Ana Sofía López Díaz',
    curp: 'LODA950412MDFRRL08',
    rfc: 'LODA950412AB3',
    id_parentesco: 1,
    fecha_nacimiento: '1995-04-12',
    sexo: 'F',
    tipo_sangre: 'O+',
    peso_kg: 64.5,
    talla_cm: 165.0,
    telefono: '55-1234-5678',
    direccion: 'Av. Reforma 222, CDMX'
  });
  registrar('CP-01', 'CU-01', 'CA-CU01-01', r01.status === 201 && r01.data.mensaje_id === 'MSG-01', r01.data.mensaje);

  // CP-02: Clasificación automática de Cartilla en los 5 grupos etarios (RN-02)
  const r02 = await callApi('GET', '/api/pacientes');
  const cats = new Set(r02.data.map(p => p.clave_cartilla));
  const tiene5Cats = ['CART-INF', 'CART-ADO', 'CART-ADU-JOV', 'CART-ADU-MED', 'CART-ADU-MAY'].every(c => cats.has(c));
  registrar('CP-02', 'CU-01', 'CA-CU01-02', tiene5Cats, `5 grupos etarios de cartilla verificados automáticamente: ${Array.from(cats).join(', ')}`);

  // CP-03: Bloqueo de CURP duplicada (ERR-01)
  const r03 = await callApi('POST', '/api/pacientes', {
    nombre_completo: 'Duplicado Test',
    curp: 'GARC810514HDFRRL09',
    rfc: 'GARC810514AB1',
    id_parentesco: 1,
    fecha_nacimiento: '1981-05-14'
  });
  registrar('CP-03', 'CU-01', 'CA-CU01-03', r03.status === 409 && r03.data.error_id === 'ERR-01', r03.data.mensaje);

  const fechaHabil1 = proximoDiaHabil(1);
  const fechaHabil2 = proximoDiaHabil(2);
  const fechaHabil3 = proximoDiaHabil(3);

  // CP-04: Agendar cita de Medicina General en horario válido L-V 09:00-16:00 (RN-03)
  const r04 = await callApi('POST', '/api/citas', {
    tipo_cita: 'GENERAL',
    id_paciente: 2,
    id_medico: 3,
    fecha_cita: fechaHabil1,
    hora_inicio: '10:30',
    duracion_min: 20,
    motivo_consulta: 'Prueba CP-04 Consulta General válida'
  });
  registrar('CP-04', 'CU-02', 'CA-CU02-01', r04.status === 201 && r04.data.mensaje_id === 'MSG-03', r04.data.mensaje);

  // CP-05: Rechazo de cita general fuera de horario 09:00-16:00 (ERR-03)
  const r05 = await callApi('POST', '/api/citas', {
    tipo_cita: 'GENERAL',
    id_paciente: 2,
    id_medico: 3,
    fecha_cita: fechaHabil1,
    hora_inicio: '18:30',
    duracion_min: 20,
    motivo_consulta: 'Fuera de horario'
  });
  registrar('CP-05', 'CU-02', 'CA-CU02-01', r05.status === 400 && r05.data.error_id === 'ERR-03', r05.data.mensaje);

  // CP-05B: Rechazo de cita en fecha pasada (ERR-03)
  const r05b = await callApi('POST', '/api/citas', {
    tipo_cita: 'GENERAL',
    id_paciente: 2,
    id_medico: 3,
    fecha_cita: '2020-01-15',
    hora_inicio: '10:30',
    duracion_min: 20,
    motivo_consulta: 'Fecha pasada'
  });
  registrar('CP-05B', 'CU-02', 'CA-CU02-01', r05b.status === 400 && r05b.data.error_id === 'ERR-03', r05b.data.mensaje);

  // CP-06: Bloqueo anti-solapamiento de citas (RN-04 / ERR-04)
  const r06 = await callApi('POST', '/api/citas', {
    tipo_cita: 'GENERAL',
    id_paciente: 4,
    id_medico: 3,
    fecha_cita: fechaHabil1,
    hora_inicio: '10:35',
    duracion_min: 20,
    motivo_consulta: 'Intento de solapamiento con 10:30-10:50'
  });
  const r06Paciente = await callApi('POST', '/api/citas', {
    tipo_cita: 'GENERAL',
    id_paciente: 2,
    id_medico: 1,
    fecha_cita: fechaHabil1,
    hora_inicio: '10:35',
    duracion_min: 20,
    motivo_consulta: 'Intento de traslape del mismo paciente con otro médico'
  });
  const bloqueadoPorTraslape = r => r.status === 409 && r.data.error_id === 'ERR-04' &&
    r.data.mensaje?.includes('Conflicto de horario');
  registrar('CP-06', 'CU-02', 'CA-CU02-02',
    bloqueadoPorTraslape(r06) && bloqueadoPorTraslape(r06Paciente),
    `Mismo médico: ${r06.status}. Mismo paciente: ${r06Paciente.status}.`);

  // CP-07: Verificación de despacho de SMS al agendar cita (CA-CU02-03)
  registrar('CP-07', 'CU-02', 'CA-CU02-03', Boolean(r04.data.notificacion_sms), r04.data.notificacion_sms);

  // CP-08: Bloqueo de cita de Especialidad sin Solicitud de Referencia previa (RN-05 / ERR-05)
  const r08 = await callApi('POST', '/api/citas', {
    tipo_cita: 'ESPECIALIDAD',
    id_paciente: 2,
    id_medico: 4,
    fecha_cita: fechaHabil1,
    hora_inicio: '11:00',
    duracion_min: 20,
    motivo_consulta: 'Cita especialidad sin referencia'
  });
  registrar('CP-08', 'CU-03', 'CA-CU03-01', r08.status === 400 && r08.data.error_id === 'ERR-05', r08.data.mensaje);

  // CP-09: Agendar cita de Especialidad con Solicitud de Referencia válida (RN-05)
  const citaEspecialidad = {
    tipo_cita: 'ESPECIALIDAD',
    id_referencia_origen: 1,
    id_especialidad: 1,
    id_paciente: 1,
    id_medico: 4,
    fecha_cita: fechaHabil2,
    hora_inicio: '11:00',
    duracion_min: 30,
    motivo_consulta: 'Valoración Cardiología con referencia REF-2026-0001'
  };
  const otraEspecialidad = await callApi('POST', '/api/citas', { ...citaEspecialidad, id_especialidad: 2 });
  const otroEspecialista = await callApi('POST', '/api/citas', { ...citaEspecialidad, id_medico: 5 });
  const otroPaciente = await callApi('POST', '/api/citas', { ...citaEspecialidad, id_paciente: 3 });
  const r09 = await callApi('POST', '/api/citas', citaEspecialidad);
  const referenciaUsada = await callApi('POST', '/api/citas', { ...citaEspecialidad, hora_inicio: '12:00' });
  const estadoReferencia = db.prepare('SELECT estado FROM referencias_especialidad WHERE id_referencia = ?').get(1);
  const citasPorReferencia = db.prepare('SELECT COUNT(*) AS total FROM citas WHERE id_referencia_origen = ?').get(1);
  registrar('CP-09', 'CU-03', 'CA-CU03-02/03',
    [otraEspecialidad, otroEspecialista, otroPaciente].every(r => r.status === 400 && r.data.error_id === 'ERR-05') &&
      r09.status === 201 && r09.data.mensaje_id === 'MSG-03' &&
      referenciaUsada.status === 409 && referenciaUsada.data.error_id === 'ERR-05' &&
      estadoReferencia?.estado === 'CITA_AGENDADA' && citasPorReferencia.total === 1,
    `Válida: ${r09.status}. Especialidad, especialista y paciente incompatibles: ${otraEspecialidad.status}/${otroEspecialista.status}/${otroPaciente.status}. Reutilización: ${referenciaUsada.status}. Citas guardadas: ${citasPorReferencia.total}.`);

  // CP-10: Reasignación de cita por ausencia de médico y envío de link Bot SMS (RN-10)
  const r10 = await callApi('POST', '/api/citas/reasignar', {
    id_cita: 2,
    id_nuevo_medico: 2
  });
  const citaAgendada = db.prepare('SELECT id_cita FROM citas WHERE id_medico = 3 AND fecha_cita = ? AND hora_inicio = ?').get(fechaHabil1, '10:30');
  const otraCita = await callApi('POST', '/api/citas', {
    tipo_cita: 'GENERAL',
    id_paciente: 3,
    id_medico: 2,
    fecha_cita: fechaHabil1,
    hora_inicio: '10:40',
    duracion_min: 20,
    motivo_consulta: 'Horario ocupado del médico suplente'
  });
  const reasignacionOcupada = await callApi('POST', '/api/citas/reasignar', {
    id_cita: citaAgendada?.id_cita,
    id_nuevo_medico: 2
  });
  const medicoConservado = db.prepare('SELECT id_medico FROM citas WHERE id_cita = ?').get(citaAgendada?.id_cita ?? 0);
  registrar('CP-10', 'CU-04', 'CA-CU04-01/02',
    r10.status === 200 && r10.data.mensaje_id === 'MSG-04' && otraCita.status === 201 &&
      bloqueadoPorTraslape(reasignacionOcupada) && medicoConservado?.id_medico === 3,
    `Reasignación válida: ${r10.status}. Médico suplente ocupado: ${reasignacionOcupada.status}.`);

  // CP-11: Registro de Admisión a Urgencias sin cita previa (CU-05)
  const r11 = await callApi('POST', '/api/urgencias', {
    id_paciente: 4,
    padecimientos_reportados: 'Diabetes Mellitus Tipo 2',
    motivo_urgencia: 'Descompensación glucémica aguda',
    nombre_responsable: 'Carlos García Rodríguez',
    telefono_responsable: '55-3011-2233',
    triaje_inicial: 'NARANJA'
  });
  registrar('CP-11', 'CU-05', 'CA-CU05-01/02', r11.status === 201 && r11.data.mensaje_id === 'MSG-06', r11.data.mensaje);

  // CP-12: Facturación al egreso con cálculo de estancia y ciclos de 3 días de honorarios (RN-11, RN-12)
  const r12 = await callApi('POST', '/api/facturas', {
    id_paciente: 1,
    rfc_facturacion: 'GARC810514AB1',
    constancia_fiscal_ref: 'CSF-SAT-2026-99812',
    metodo_pago: 'TARJETA_CREDITO',
    conceptos: [
      { tipo_servicio: 'HOSPITALIZACION_DIA', descripcion: 'Estancia 5 días ($200/día)', cantidad: 5, costo_unitario: 200 },
      { tipo_servicio: 'HONORARIOS_CICLO_3DIAS', descripcion: 'Honorarios Médicos (1 ciclo de 3 días)', cantidad: 1, costo_unitario: 2000 }
    ]
  });
  registrar('CP-12', 'CU-06', 'CA-CU06-01/02', r12.status === 201 && r12.data.mensaje_id === 'MSG-09', r12.data.mensaje);

  // CP-13: Rechazo de factura sin conceptos de cobro (ERR-08)
  const r13 = await callApi('POST', '/api/facturas', {
    id_paciente: 1,
    rfc_facturacion: 'GARC810514AB1',
    conceptos: []
  });
  registrar('CP-13', 'CU-06', 'CA-CU06-03', r13.status === 400 && r13.data.error_id === 'ERR-08', r13.data.mensaje);

  // CP-14: Privacidad de agenda y expedientes por Médico General asignado (RN-07)
  const r14 = await callApi('GET', '/api/consultas?id_medico=1');
  const soloMedico1 = r14.data.every(c => c.id_medico === 1);
  registrar('CP-14', 'CU-07', 'CA-CU07-01', soloMedico1, `Consultas filtradas exclusivamente para id_medico=1 (${r14.data.length} registro(s))`);

  // CP-15 y CP-16: Atención de Consulta General, actualización de Cartilla y generación de Referencia a Especialidad (22 esp)
  const rCat = await callApi('GET', '/api/catalogos');
  const consultaDePrueba = {
    id_cita: 4,
    peso_registrado_kg: 71.8,
    talla_registrada_cm: 168.0,
    presion_arterial: '130/84',
    temperatura_c: 36.5,
    sintomas_subjetivos: 'Polidipsia y fatiga vespertina',
    exploracion_fisica: 'Paciente geriátrico consciente y orientado',
    diagnostico: 'Diabetes Mellitus Tipo 2 en ajuste (E11)',
    plan_tratamiento: 'Control metabólico y valoración por Geriatría',
    requiere_especialidad: true,
    id_especialidad_destino: 17,
    prioridad_referencia: 'ALTA',
    motivo_referencia: 'Valoración integral geriátrica'
  };
  const citaCancelada = db.prepare('SELECT estado FROM citas WHERE id_cita = ?').get(3);
  db.prepare('UPDATE citas SET estado = ? WHERE id_cita = ?').run('CANCELADA', 3);
  const rechazoCancelada = await callApi('POST', '/api/consultas', {
    ...consultaDePrueba,
    id_cita: 3
  });
  const notaCancelada = db.prepare('SELECT id_consulta FROM consultas_medicas WHERE id_cita = ?').get(3);
  const estadoCancelada = db.prepare('SELECT estado FROM citas WHERE id_cita = ?').get(3);
  db.prepare('UPDATE citas SET estado = ? WHERE id_cita = ?').run(citaCancelada.estado, 3);
  const r15 = await callApi('POST', '/api/consultas', consultaDePrueba);
  registrar('CP-15', 'CU-07', 'CA-CU07-02',
    rechazoCancelada.status === 409 && rechazoCancelada.data.error_id === 'ERR-04' &&
      !notaCancelada && estadoCancelada.estado === 'CANCELADA' &&
      r15.status === 201 && r15.data.mensaje_id === 'MSG-07',
    `Cita cancelada: ${rechazoCancelada.status}. Consulta válida: ${r15.status}.`);
  const especialidadesActivas = rCat.data.especialidades.filter(e => e.activo);
  const especialistasDisponibles = rCat.data.medicos.filter(m => m.tipo_medico === 'ESPECIALISTA' && m.disponible);
  const coberturaCompleta = especialidadesActivas.every(e =>
    especialistasDisponibles.filter(m => m.id_especialidad === e.id_especialidad).length >= 2
  );
  const referenciaNueva = db.prepare('SELECT * FROM referencias_especialidad WHERE folio_referencia = ?')
    .get(r15.data.folio_referencia ?? '');
  const [especialista, suplente] = especialistasDisponibles.filter(m =>
    m.id_especialidad === referenciaNueva?.id_especialidad_destino
  );
  const estadoInicial = referenciaNueva?.estado;
  const citaDesdeReferencia = await callApi('POST', '/api/citas', {
    tipo_cita: 'ESPECIALIDAD',
    id_referencia_origen: referenciaNueva?.id_referencia,
    id_paciente: referenciaNueva?.id_paciente,
    id_medico: especialista?.id_medico,
    fecha_cita: fechaHabil3,
    hora_inicio: '15:00',
    duracion_min: 20,
    motivo_consulta: 'Agendamiento de la referencia recién emitida'
  });
  const citaReferida = db.prepare('SELECT id_cita FROM citas WHERE folio_cita = ?')
    .get(citaDesdeReferencia.data.folio_cita ?? '');
  const reasignacionEspecialidad = await callApi('POST', '/api/citas/reasignar', {
    id_cita: citaReferida?.id_cita,
    id_nuevo_medico: suplente?.id_medico
  });
  const medicoAsignado = db.prepare('SELECT id_medico FROM citas WHERE id_cita = ?')
    .get(citaReferida?.id_cita ?? 0);
  registrar('CP-16', 'CU-08', 'CA-CU08-01/02',
    especialidadesActivas.length >= 20 && coberturaCompleta &&
      estadoInicial === 'PENDIENTE_CITA' && citaDesdeReferencia.status === 201 &&
      reasignacionEspecialidad.status === 200 && medicoAsignado?.id_medico === suplente?.id_medico,
    `${especialidadesActivas.length} especialidades activas, ${especialistasDisponibles.length} especialistas disponibles. Cita nueva: ${citaDesdeReferencia.status}. Reasignación al suplente: ${reasignacionEspecialidad.status}.`);

  // CP-17: Bloqueo de prescripción de medicamento CONTROLADO por Médico General (RN-08 / ERR-06)
  const r17 = await callApi('POST', '/api/recetas', {
    id_consulta: 1,
    medicamentos: [
      { id_medicamento: 9, dosis_indicada: '10 mg', frecuencia: 'Cada 12 hrs', duracion_tratamiento: '3 días' }
    ]
  });
  registrar('CP-17', 'CU-09', 'CA-CU09-01', r17.status === 403 && r17.data.error_id === 'ERR-06', r17.data.mensaje);

  // CP-18: Emisión de Receta NOM-024-SSA3-2012 con medicamento general y vigencia de 72 horas (RN-09)
  const r18 = await callApi('POST', '/api/recetas', {
    id_consulta: 1,
    fecha_expedicion: '2026-11-20',
    fecha_surtimiento: '2026-11-20',
    medicamentos: [
      { id_medicamento: 3, dosis_indicada: '1 tableta 500/125 mg', frecuencia: 'Cada 8 horas', duracion_tratamiento: '7 días' }
    ]
  });
  registrar('CP-18', 'CU-09', 'CA-CU09-02/03', r18.status === 201 && r18.data.mensaje_id === 'MSG-08', r18.data.mensaje);

  // CP-19: Consulta de Cartilla e Historial por el Paciente con bloqueo del expediente clínico (RN-07)
  const r19 = await callApi('GET', '/api/pacientes/1/cartilla?rol=PACIENTE');
  registrar('CP-19', 'CU-10', 'CA-CU10-01/02', r19.status === 200 && r19.data.expediente_clinico === null, `Cartilla visible (${r19.data.paciente.categoria_cartilla_nombre}), expediente_clinico oculto: ${r19.data.expediente_clinico === null}`);

  // CP-20: Reprogramación de cita por el Paciente desde el Bot SMS (RN-10)
  const citasDeControl = [];
  for (const [idPaciente, idMedico, hora] of [[3, 2, '12:10'], [2, 3, '13:30']]) {
    citasDeControl.push(await callApi('POST', '/api/citas', {
      tipo_cita: 'GENERAL',
      id_paciente: idPaciente,
      id_medico: idMedico,
      fecha_cita: fechaHabil3,
      hora_inicio: hora,
      duracion_min: 20,
      motivo_consulta: 'Horario ocupado para verificar reprogramación'
    }));
  }
  const cambiosRechazados = [];
  for (const hora of ['12:20', '13:35', '15:50']) {
    cambiosRechazados.push(await callApi('POST', '/api/citas/reprogramar-bot', {
      id_cita: 2,
      nueva_fecha: fechaHabil3,
      nueva_hora: hora
    }));
  }
  const r20 = await callApi('POST', '/api/citas/reprogramar-bot', {
    id_cita: 2,
    nueva_fecha: fechaHabil3,
    nueva_hora: '12:30'
  });
  registrar('CP-20', 'CU-10', 'CA-CU10-03',
    citasDeControl.every(r => r.status === 201) &&
      bloqueadoPorTraslape(cambiosRechazados[0]) && bloqueadoPorTraslape(cambiosRechazados[1]) &&
      cambiosRechazados[2].status === 400 && r20.status === 200 && r20.data.mensaje_id === 'MSG-05',
    `Médico ocupado: ${cambiosRechazados[0].status}. Paciente ocupado: ${cambiosRechazados[1].status}. Fuera de turno: ${cambiosRechazados[2].status}. Cita contigua: ${r20.status}.`);

  const aprobadas = resultados.filter(r => r.estado === 'APROBADA').length;
  const porcentaje = Math.round(aprobadas * 100 / resultados.length);
  console.log(`\n================================================================================`);
  console.log(` RESUMEN FINAL: ${aprobadas} / ${resultados.length} CASOS DE PRUEBA APROBADOS (${porcentaje}%)`);
  console.log(`================================================================================`);
  if (aprobadas !== resultados.length) process.exitCode = 1;
}

runTests()
  .catch(error => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.close());
