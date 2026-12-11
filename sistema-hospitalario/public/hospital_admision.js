// ============================================================================
// LÓGICA DE FRONTEND - SISTEMA HOSPITALARIO (ADMISIÓN Y CONSULTA GENERAL)
// ============================================================================

let estadoGlobal = {
  institucion: {},
  parentescos: [],
  categoriasCartilla: [],
  especialidades: [],
  medicos: [],
  medicamentos: [],
  pacientes: [],
  citas: [],
  referencias: [],
  urgencias: [],
  facturas: [],
  recetas: []
};

function mostrarToast(texto, tipo = 'success') {
  const banner = document.getElementById('toast-banner');
  const span = document.getElementById('toast-text');
  banner.className = `toast-banner show ${tipo}`;
  span.textContent = texto;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function cerrarToast() {
  document.getElementById('toast-banner').classList.remove('show');
}

function cambiarVistaPrincipal(vista) {
  document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(el => el.classList.remove('active'));

  document.getElementById(`view-${vista}`).classList.add('active');
  document.getElementById(`nav-${vista}`).classList.add('active');

  if (vista === 'medico') {
    cargarDatosMedicoActivo();
  } else if (vista === 'paciente') {
    cargarCartillaPacienteActivo();
  }
}

function cambiarSubtab(modulo, idSubview, btnEl) {
  const contenedor = document.getElementById(`view-${modulo}`);
  contenedor.querySelectorAll('.subview').forEach(el => el.classList.remove('active'));
  contenedor.querySelectorAll('.subtab-btn').forEach(el => el.classList.remove('active'));
  document.getElementById(idSubview).classList.add('active');
  btnEl.classList.add('active');
}

// ============================================================================
// CARGA INICIAL DE DATOS DESDE API REST + SQLITE
// ============================================================================
async function cargarTodo() {
  try {
    const boot = await fetch('/api/bootstrap').then(r => r.json());
    const resCat = boot.catalogos;

    estadoGlobal.institucion = resCat.institucion;
    estadoGlobal.parentescos = resCat.parentescos;
    estadoGlobal.categoriasCartilla = resCat.categoriasCartilla;
    estadoGlobal.especialidades = resCat.especialidades;
    estadoGlobal.medicos = resCat.medicos;
    estadoGlobal.medicamentos = resCat.medicamentos;
    estadoGlobal.pacientes = boot.pacientes;
    estadoGlobal.citas = boot.citas;
    estadoGlobal.referencias = boot.referencias;
    estadoGlobal.urgencias = boot.urgencias;
    estadoGlobal.facturas = boot.facturas;
    estadoGlobal.recetas = boot.recetas;

    // KPIs de Página Principal
    document.getElementById('kpi-pacientes').textContent = resCat.resumen.total_pacientes;
    document.getElementById('kpi-citas').textContent = resCat.resumen.citas_programadas;
    document.getElementById('kpi-consultas').textContent = resCat.resumen.consultas_atendidas;
    document.getElementById('kpi-especialidades').textContent = resCat.resumen.total_especialidades;

    renderHomeEspecialidades();
    renderSelectoresGenerales();
    renderTablaPacientes();
    renderTablaCitasRecepcion();
    renderTablaUrgencias();
    renderTablaFacturas();
    renderTablaRecetas();

    cargarDatosMedicoActivo();
    cargarCartillaPacienteActivo();
  } catch (err) {
    console.error('Error al cargar datos:', err);
  }
}

function renderHomeEspecialidades() {
  const cont = document.getElementById('home-especialidades-grid');
  cont.innerHTML = estadoGlobal.especialidades
    .map(e => `<span class="badge badge-blue" style="padding:0.4rem 0.8rem; font-size:0.8rem;">${e.codigo} · ${e.nombre} ($${e.costo_consulta})</span>`)
    .join('');
}

function renderSelectoresGenerales() {
  // Parentescos (1 a 5)
  const selPar = document.getElementById('pac-parentesco');
  selPar.innerHTML = estadoGlobal.parentescos
    .map(p => `<option value="${p.id_parentesco}">${p.descripcion}</option>`)
    .join('');

  // Selectores de Pacientes
  const opcionesPac = estadoGlobal.pacientes
    .map(p => `<option value="${p.id_paciente}">${p.folio_expediente} — ${p.nombre_completo} (${p.edad_actual} años · ${p.categoria_cartilla_nombre})</option>`)
    .join('');

  ['cita-paciente', 'urg-paciente', 'fac-paciente', 'vac-paciente', 'selector-paciente-activo'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      const prevVal = el.value;
      el.innerHTML = opcionesPac;
      if (prevVal) el.value = prevVal;
    }
  });

  autocompletarDatosFiscales();

  // Selector de Médicos Generales en el módulo Médico General
  const medGenerales = estadoGlobal.medicos.filter(m => m.tipo_medico === 'GENERAL');
  const selMedAct = document.getElementById('selector-medico-activo');
  const prevMed = selMedAct.value;
  selMedAct.innerHTML = medGenerales
    .map(m => `<option value="${m.id_medico}">${m.codigo_medico} — ${m.nombre_completo} (Céd. ${m.cedula_profesional})</option>`)
    .join('');
  if (prevMed) selMedAct.value = prevMed;

  cambioTipoCita();

  // Citas activas para reasignar por falta de médico
  const citasActivas = estadoGlobal.citas.filter(esCitaActiva);
  document.getElementById('reasig-cita').innerHTML = citasActivas
    .map(c => `<option value="${c.id_cita}">${c.folio_cita} · ${c.paciente_nombre} (${c.fecha_cita} ${c.hora_inicio}) — Médico actual: ${c.medico_nombre}</option>`)
    .join('');

  document.getElementById('reasig-medico').innerHTML = estadoGlobal.medicos
    .map(m => `<option value="${m.id_medico}">${m.nombre_completo} (${m.tipo_medico}${m.especialidad_nombre ? ' - ' + m.especialidad_nombre : ''})</option>`)
    .join('');

  // Especialidades destino en consulta médica
  document.getElementById('cons-esp-destino').innerHTML = estadoGlobal.especialidades
    .map(e => `<option value="${e.id_especialidad}">${e.codigo} — ${e.nombre} ($${e.costo_consulta} MXN)</option>`)
    .join('');

  // Medicamentos disponibles para receta
  document.getElementById('rec-medicamento').innerHTML = estadoGlobal.medicamentos
    .map(m => {
      const tag = m.es_controlado ? ' [CONTROLADO - SOLO ESPECIALISTA]' : ' [DISTRIBUCIÓN GENERAL]';
      return `<option value="${m.id_medicamento}">${m.codigo_med} · ${m.nombre_generico} (${m.forma_farmaceutica} ${m.posologia_gramaje})${tag}</option>`;
    })
    .join('');

  // Lista de referencias en Recepción
  const refPendientes = estadoGlobal.referencias.filter(r => r.estado === 'PENDIENTE_CITA');
  const contRef = document.getElementById('lista-referencias-recepcion');
  if (refPendientes.length === 0) {
    contRef.innerHTML = '<span style="color:var(--text-muted)">No hay solicitudes de referencia pendientes por agendar.</span>';
  } else {
    contRef.innerHTML = refPendientes
      .map(r => `
        <div style="padding:0.55rem; background:#f8fafc; border:1px solid var(--border); border-radius:8px; margin-bottom:0.45rem;">
          <strong>${r.folio_referencia}</strong> · Paciente: <strong>${r.paciente_nombre}</strong> &rarr; Especialidad: <span class="badge badge-blue">${r.especialidad_nombre}</span><br/>
          <span style="color:var(--text-muted)">Enviado por: ${r.medico_general_nombre} | Motivo: ${r.motivo_referencia}</span>
        </div>
      `)
      .join('');
  }
}

function cambioTipoCita() {
  const tipo = document.getElementById('cita-tipo').value;
  const grupoRef = document.getElementById('grupo-referencia-esp');
  const selMed = document.getElementById('cita-medico');

  if (tipo === 'GENERAL') {
    grupoRef.style.display = 'none';
    const medGen = estadoGlobal.medicos.filter(m => m.tipo_medico === 'GENERAL' && m.disponible);
    selMed.innerHTML = medGen
      .map(m => `<option value="${m.id_medico}">${m.nombre_completo} (Medicina General · ${m.horario_inicio}-${m.horario_fin})</option>`)
      .join('');
  } else {
    grupoRef.style.display = 'block';
    const refPend = estadoGlobal.referencias.filter(r => r.estado === 'PENDIENTE_CITA');
    const selRef = document.getElementById('cita-referencia');
    if (refPend.length === 0) {
      selRef.innerHTML = '<option value="">-- Sin Solicitudes de Referencia emitidas por Médico General --</option>';
    } else {
      selRef.innerHTML = refPend
        .map(r => `<option value="${r.id_referencia}" data-pac="${r.id_paciente}" data-esp="${r.id_especialidad_destino}">${r.folio_referencia} · ${r.paciente_nombre} -> ${r.especialidad_nombre}</option>`)
        .join('');
    }
    seleccionarReferenciaEspecialidad();
  }
}

function seleccionarReferenciaEspecialidad() {
  const selRef = document.getElementById('cita-referencia');
  const opt = selRef.options[selRef.selectedIndex];
  if (opt && opt.dataset.pac) {
    document.getElementById('cita-paciente').value = opt.dataset.pac;
  }
  const idEspecialidad = Number(opt?.dataset.esp);
  const especialistas = estadoGlobal.medicos.filter(m =>
    m.tipo_medico === 'ESPECIALISTA' && m.disponible && m.id_especialidad === idEspecialidad
  );
  document.getElementById('cita-medico').innerHTML = especialistas.length
    ? especialistas.map(m => `<option value="${m.id_medico}">${m.nombre_completo} · ${m.especialidad_nombre}</option>`).join('')
    : `<option value="">${idEspecialidad ? 'Sin especialistas disponibles para esta referencia' : 'Selecciona una referencia primero'}</option>`;
}

// ============================================================================
// TABLAS DE RECEPCIÓN
// ============================================================================
function renderTablaPacientes() {
  const tbody = document.getElementById('tabla-pacientes-body');
  tbody.innerHTML = estadoGlobal.pacientes
    .map(p => `
      <tr>
        <td><strong>${p.folio_expediente}</strong></td>
        <td>${p.nombre_completo}<br/><small style="color:var(--text-muted)">Tel: ${p.telefono}</small></td>
        <td><code style="font-size:0.78rem;">${p.curp}</code><br/><small>RFC: ${p.rfc}</small></td>
        <td><span class="badge badge-blue">Cód. ${p.codigo_parentesco}</span><br/><small>${p.parentesco_descripcion}</small></td>
        <td><strong>${p.edad_actual} años</strong><br/><small>${p.fecha_nacimiento}</small></td>
        <td><span class="badge badge-purple">${p.categoria_cartilla_nombre}</span></td>
        <td>${p.peso_kg} kg / ${p.talla_cm} cm<br/><small>Sangre: ${p.tipo_sangre}</small></td>
        <td>
          <button class="btn btn-sm btn-outline" onclick="abrirCartillaPaciente(${p.id_paciente})">
            Ver Cartilla
          </button>
        </td>
      </tr>
    `)
    .join('');
}

function abrirCartillaPaciente(idPaciente) {
  document.getElementById('selector-paciente-activo').value = idPaciente;
  cambiarVistaPrincipal('paciente');
}

function renderTablaCitasRecepcion() {
  const tbody = document.getElementById('tabla-citas-recepcion');
  tbody.innerHTML = estadoGlobal.citas
    .map(c => {
      const badgeEst = c.estado === 'ATENDIDA'
        ? 'badge-green'
        : c.estado === 'REPROGRAMADA'
          ? 'badge-amber'
          : 'badge-blue';
      return `
        <tr>
          <td><strong>${c.folio_cita}</strong></td>
          <td><span class="badge ${c.tipo_cita === 'GENERAL' ? 'badge-blue' : 'badge-purple'}">${c.tipo_cita}</span></td>
          <td>${c.paciente_nombre}<br/><small>${c.folio_expediente}</small></td>
          <td>${c.medico_nombre}</td>
          <td><strong>${c.fecha_cita}</strong><br/>${c.hora_inicio} - ${c.hora_fin} hrs</td>
          <td>${c.duracion_min} min</td>
          <td>${c.motivo_consulta}</td>
          <td><span class="badge ${badgeEst}">${c.estado}</span></td>
        </tr>
      `;
    })
    .join('');
}

function renderTablaUrgencias() {
  document.getElementById('badge-ocupacion-urgencias').textContent = `${estadoGlobal.urgencias.length} / 200 pacientes en turno`;
  const tbody = document.getElementById('tabla-urgencias-body');
  if (estadoGlobal.urgencias.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:var(--text-muted)">Sin admisiones a urgencias registradas en este turno.</td></tr>';
    return;
  }
  tbody.innerHTML = estadoGlobal.urgencias
    .map(u => {
      const bColor = u.triaje_inicial === 'ROJO' ? 'badge-red' : u.triaje_inicial === 'NARANJA' ? 'badge-amber' : 'badge-green';
      return `
        <tr>
          <td><strong>${u.folio_urgencia}</strong></td>
          <td>${u.paciente_nombre}<br/><small>${u.folio_expediente}</small></td>
          <td>${u.motivo_urgencia}<br/><small>Antecedentes: ${u.padecimientos_reportados}</small></td>
          <td>${u.nombre_responsable}<br/><small>${u.telefono_responsable}</small></td>
          <td><span class="badge ${bColor}">${u.triaje_inicial}</span></td>
        </tr>
      `;
    })
    .join('');
}

function renderTablaFacturas() {
  const tbody = document.getElementById('tabla-facturas-body');
  tbody.innerHTML = estadoGlobal.facturas
    .map(f => `
      <tr>
        <td><strong>${f.folio_factura}</strong></td>
        <td>${f.razon_social}<br/><small>${f.fecha_emision}</small></td>
        <td><code>${f.rfc_facturacion}</code></td>
        <td>$${Number(f.subtotal).toFixed(2)}</td>
        <td><strong>$${Number(f.total).toFixed(2)} MXN</strong></td>
        <td>
          <button class="btn btn-sm btn-outline" onclick="verFacturaModal(${f.id_factura})">
            Ver factura digital
          </button>
        </td>
      </tr>
    `)
    .join('');
}

// ============================================================================
// ACCIONES DE RECEPCIONISTA (POST A API)
// ============================================================================
async function registrarPaciente(e) {
  e.preventDefault();
  const payload = {
    nombre_completo: document.getElementById('pac-nombre').value,
    curp: document.getElementById('pac-curp').value,
    rfc: document.getElementById('pac-rfc').value,
    id_parentesco: document.getElementById('pac-parentesco').value,
    curp_titular: document.getElementById('pac-curp-titular').value,
    fecha_nacimiento: document.getElementById('pac-fechanac').value,
    sexo: document.getElementById('pac-sexo').value,
    tipo_sangre: document.getElementById('pac-sangre').value,
    peso_kg: document.getElementById('pac-peso').value,
    talla_cm: document.getElementById('pac-talla').value,
    telefono: document.getElementById('pac-telefono').value,
    contacto_emergencia_nombre: document.getElementById('pac-emergencia').value,
    direccion: document.getElementById('pac-direccion').value,
    padecimientos_cronicos: document.getElementById('pac-padecimientos').value,
    alergias: document.getElementById('pac-alergias').value
  };

  const res = await fetch('/api/pacientes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) {
    return mostrarToast(data.mensaje || 'Error al registrar paciente', 'error');
  }
  mostrarToast(data.mensaje, 'success');
  document.getElementById('form-nuevo-paciente').reset();
  await cargarTodo();
}

async function agendarCita(e) {
  e.preventDefault();
  const tipo = document.getElementById('cita-tipo').value;
  let idRef = null;
  let idEsp = null;

  if (tipo === 'ESPECIALIDAD') {
    const selRef = document.getElementById('cita-referencia');
    idRef = selRef.value;
    const opt = selRef.options[selRef.selectedIndex];
    if (opt && opt.dataset.esp) idEsp = opt.dataset.esp;
  }

  const payload = {
    tipo_cita: tipo,
    id_paciente: document.getElementById('cita-paciente').value,
    id_medico: document.getElementById('cita-medico').value,
    id_referencia_origen: idRef,
    id_especialidad: idEsp,
    fecha_cita: document.getElementById('cita-fecha').value,
    hora_inicio: document.getElementById('cita-hora').value,
    duracion_min: document.getElementById('cita-duracion').value,
    motivo_consulta: document.getElementById('cita-motivo').value
  };

  const res = await fetch('/api/citas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) {
    return mostrarToast(data.mensaje || 'Error al agendar cita', 'error');
  }
  mostrarToast(data.mensaje, 'success');
  document.getElementById('cita-motivo').value = '';
  await cargarTodo();
}

async function reasignarCitaMedico(e) {
  e.preventDefault();
  const payload = {
    id_cita: document.getElementById('reasig-cita').value,
    id_nuevo_medico: document.getElementById('reasig-medico').value
  };
  const res = await fetch('/api/citas/reasignar', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) {
    return mostrarToast(data.mensaje, 'error');
  }
  mostrarToast(data.mensaje, 'success');
  await cargarTodo();
}

async function registrarAdmisionUrgencias(e) {
  e.preventDefault();
  const payload = {
    id_paciente: document.getElementById('urg-paciente').value,
    padecimientos_reportados: document.getElementById('urg-padecimientos').value,
    motivo_urgencia: document.getElementById('urg-motivo').value,
    nombre_responsable: document.getElementById('urg-responsable').value,
    telefono_responsable: document.getElementById('urg-tel-responsable').value,
    triaje_inicial: document.getElementById('urg-triaje').value
  };
  const res = await fetch('/api/urgencias', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) {
    return mostrarToast(data.mensaje, 'error');
  }
  mostrarToast(data.mensaje, 'success');
  document.getElementById('urg-motivo').value = '';
  await cargarTodo();
}

function autocompletarDatosFiscales() {
  const idPac = Number(document.getElementById('fac-paciente').value);
  const pac = estadoGlobal.pacientes.find(p => p.id_paciente === idPac);
  if (pac) {
    document.getElementById('fac-rfc').value = pac.rfc;
  }
}

async function emitirFactura(e) {
  e.preventDefault();
  const conceptos = [];
  if (document.getElementById('chk-fac-gen').checked) {
    conceptos.push({
      tipo_servicio: 'CONSULTA_GENERAL',
      descripcion: 'Honorarios Médicos — Consulta de Medicina General',
      cantidad: 1,
      costo_unitario: 500.00
    });
  }
  if (document.getElementById('chk-fac-urg').checked) {
    conceptos.push({
      tipo_servicio: 'URGENCIAS',
      descripcion: 'Atención y Estancia en Servicio de Urgencias',
      cantidad: 1,
      costo_unitario: 1000.00
    });
  }
  if (document.getElementById('chk-fac-esp').checked) {
    conceptos.push({
      tipo_servicio: 'CONSULTA_ESPECIALIDAD',
      descripcion: 'Honorarios Médicos — Consulta de Especialidad',
      cantidad: 1,
      costo_unitario: 1500.00
    });
  }
  if (document.getElementById('chk-fac-hosp').checked) {
    const dias = Math.max(1, Number(document.getElementById('num-dias-hosp').value || 1));
    conceptos.push({
      tipo_servicio: 'HOSPITALIZACION_DIA',
      descripcion: `Estancia Hospitalaria en Cama ($200.00 MXN x ${dias} días)`,
      cantidad: dias,
      costo_unitario: 200.00
    });
    // Regla del profesor: Cada 3 días hospitalizado se cobra un ciclo de salario/honorarios del médico ($1,200-$2,000)
    const ciclos3Dias = Math.max(1, Math.floor(dias / 3));
    conceptos.push({
      tipo_servicio: 'HONORARIOS_CICLO_3DIAS',
      descripcion: `Honorarios Médicos de Seguimiento Hospitalario (${ciclos3Dias} ciclo(s) de 3 días)`,
      cantidad: ciclos3Dias,
      costo_unitario: 1800.00
    });
  }

  const payload = {
    id_paciente: document.getElementById('fac-paciente').value,
    rfc_facturacion: document.getElementById('fac-rfc').value,
    constancia_fiscal_ref: document.getElementById('fac-csf').value,
    metodo_pago: document.getElementById('fac-metodo').value,
    conceptos
  };

  const res = await fetch('/api/facturas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) {
    return mostrarToast(data.mensaje, 'error');
  }
  mostrarToast(data.mensaje, 'success');
  await cargarTodo();
}

// ============================================================================
// MÓDULO DE MÉDICO GENERAL
// ============================================================================
function esCitaActiva(cita) {
  return cita.estado === 'PROGRAMADA' || cita.estado === 'REPROGRAMADA';
}

function renderAgendaMedico() {
  const idMedico = Number(document.getElementById('selector-medico-activo').value);
  const selectorFecha = document.getElementById('agenda-fecha');
  const fecha = selectorFecha.value || obtenerFechaLocalStr();
  selectorFecha.value = fecha;
  const misCitas = estadoGlobal.citas
    .filter(c => c.id_medico === idMedico && c.fecha_cita === fecha)
    .sort((a, b) => a.hora_inicio.localeCompare(b.hora_inicio));
  const tbody = document.getElementById('tabla-citas-medico');

  if (misCitas.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; color:var(--text-muted)">No hay citas asignadas para esta fecha.</td></tr>';
  } else {
    tbody.innerHTML = misCitas
      .map(c => `
        <tr>
          <td><strong>${c.folio_cita}</strong></td>
          <td>${c.fecha_cita}<br/><strong>${c.hora_inicio} - ${c.hora_fin}</strong></td>
          <td>${c.paciente_nombre}<br/><small>${c.folio_expediente}</small></td>
          <td>${c.motivo_consulta}</td>
          <td><span class="badge ${c.estado === 'ATENDIDA' ? 'badge-green' : 'badge-blue'}">${c.estado}</span></td>
          <td>
            ${esCitaActiva(c)
              ? `<button class="btn btn-sm btn-secondary" onclick="seleccionarCitaParaAtender(${c.id_cita})">Atender</button>`
              : '<span aria-hidden="true">—</span>'
            }
          </td>
        </tr>
      `)
      .join('');
  }

  // Selector de citas pendientes para el formulario de consulta
  const pendientes = misCitas.filter(esCitaActiva);
  const selConsCita = document.getElementById('cons-cita');
  const idSeleccionado = Number(selConsCita.value);
  if (pendientes.length === 0) {
    selConsCita.innerHTML = '<option value="">-- Sin citas pendientes por atender --</option>';
  } else {
    selConsCita.innerHTML = pendientes
      .map(c => `<option value="${c.id_cita}" data-peso="${c.peso_kg}" data-talla="${c.talla_cm}">${c.folio_cita} — ${c.paciente_nombre} (${c.fecha_cita} ${c.hora_inicio})</option>`)
      .join('');
    if (pendientes.some(c => c.id_cita === idSeleccionado)) selConsCita.value = idSeleccionado;
    prellenarSignosCita();
  }
}

async function cargarDatosMedicoActivo() {
  const sel = document.getElementById('selector-medico-activo');
  renderAgendaMedico();
  if (!sel.value) return;
  const idMedico = Number(sel.value);

  // Consultas atendidas por el médico seleccionado
  const resCons = await fetch(`/api/consultas?id_medico=${idMedico}`).then(r => r.json());
  if (Number(sel.value) !== idMedico) return;
  document.getElementById('rec-consulta').innerHTML = resCons
    .map(cm => `<option value="${cm.id_consulta}">${cm.folio_consulta} · ${cm.paciente_nombre} — Diagnóstico: ${cm.diagnostico}</option>`)
    .join('');

  const tbodyCons = document.getElementById('tabla-consultas-medico');
  if (resCons.length === 0) {
    tbodyCons.innerHTML = '<tr><td colspan="5" style="text-align:center; color:var(--text-muted)">Aún no ha registrado consultas médicas.</td></tr>';
  } else {
    tbodyCons.innerHTML = resCons
      .map(cm => `
        <tr>
          <td><strong>${cm.folio_consulta}</strong><br/><small>${cm.fecha_hora_atencion}</small></td>
          <td>${cm.paciente_nombre}<br/><small>${cm.folio_expediente}</small></td>
          <td>TA: ${cm.presion_arterial} mmHg<br/>${cm.peso_registrado_kg} kg / ${cm.talla_registrada_cm} cm</td>
          <td><strong>${cm.diagnostico}</strong></td>
          <td>${cm.plan_tratamiento}</td>
        </tr>
      `)
      .join('');
  }
}

function seleccionarCitaParaAtender(idCita) {
  const sel = document.getElementById('cons-cita');
  sel.value = idCita;
  prellenarSignosCita();
  document.getElementById('cons-sintomas').focus();
}

function prellenarSignosCita() {
  const sel = document.getElementById('cons-cita');
  const opt = sel.options[sel.selectedIndex];
  if (opt && opt.dataset.peso) {
    document.getElementById('cons-peso').value = opt.dataset.peso;
    document.getElementById('cons-talla').value = opt.dataset.talla;
  }
}

function toggleReferenciaEspecialidad() {
  const chk = document.getElementById('cons-req-esp').checked;
  document.getElementById('bloque-referencia-form').style.display = chk ? 'grid' : 'none';
}

async function registrarConsultaMedica(e) {
  e.preventDefault();
  const idCita = document.getElementById('cons-cita').value;
  if (!idCita) {
    return mostrarToast('Seleccione una cita pendiente para atender.', 'error');
  }
  const reqEsp = document.getElementById('cons-req-esp').checked;
  const payload = {
    id_cita: idCita,
    peso_registrado_kg: document.getElementById('cons-peso').value,
    talla_registrada_cm: document.getElementById('cons-talla').value,
    presion_arterial: document.getElementById('cons-ta').value,
    temperatura_c: document.getElementById('cons-temp').value,
    sintomas_subjetivos: document.getElementById('cons-sintomas').value,
    exploracion_fisica: document.getElementById('cons-exploracion').value,
    diagnostico: document.getElementById('cons-diagnostico').value,
    plan_tratamiento: document.getElementById('cons-plan').value,
    requiere_especialidad: reqEsp,
    id_especialidad_destino: reqEsp ? document.getElementById('cons-esp-destino').value : null,
    prioridad_referencia: reqEsp ? document.getElementById('cons-esp-prioridad').value : 'NORMAL',
    motivo_referencia: reqEsp ? document.getElementById('cons-esp-motivo').value : ''
  };

  const res = await fetch('/api/consultas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) {
    return mostrarToast(data.mensaje, 'error');
  }
  mostrarToast(data.mensaje, 'success');
  document.getElementById('cons-sintomas').value = '';
  document.getElementById('cons-diagnostico').value = '';
  document.getElementById('cons-plan').value = '';
  document.getElementById('cons-req-esp').checked = false;
  toggleReferenciaEspecialidad();
  await cargarTodo();
}

async function emitirRecetaMedica(e) {
  e.preventDefault();
  const idConsulta = document.getElementById('rec-consulta').value;
  if (!idConsulta) {
    return mostrarToast('Debe seleccionar una consulta médica atendida.', 'error');
  }
  const payload = {
    id_consulta: idConsulta,
    fecha_expedicion: document.getElementById('rec-fecha-exp').value,
    fecha_surtimiento: document.getElementById('rec-fecha-surt').value,
    medicamentos: [
      {
        id_medicamento: document.getElementById('rec-medicamento').value,
        dosis_indicada: document.getElementById('rec-dosis').value,
        frecuencia: document.getElementById('rec-frecuencia').value,
        duracion_tratamiento: document.getElementById('rec-duracion').value,
        instrucciones_adicionales: document.getElementById('rec-instrucciones').value
      }
    ]
  };

  const res = await fetch('/api/recetas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) {
    return mostrarToast(data.mensaje, 'error');
  }
  mostrarToast(data.mensaje, 'success');
  await cargarTodo();
}

function renderTablaRecetas() {
  const tbody = document.getElementById('tabla-recetas-medico');
  tbody.innerHTML = estadoGlobal.recetas
    .map(r => `
      <tr>
        <td><strong>${r.folio_receta}</strong></td>
        <td>${r.paciente_nombre}<br/><small>${r.peso_paciente_kg} kg · ${r.talla_paciente_cm} cm · ${r.edad_paciente} años</small></td>
        <td>${r.medico_nombre}<br/><small>Céd. ${r.cedula_profesional}</small></td>
        <td>${r.fecha_surtimiento}</td>
        <td><span class="badge badge-amber">${r.fecha_vencimiento_72h}</span></td>
        <td>
          <button class="btn btn-sm btn-primary" onclick="verRecetaNom024Modal(${r.id_receta})">
            Ver Receta NOM-024
          </button>
        </td>
      </tr>
    `)
    .join('');
}

async function registrarVacunaMedico(e) {
  e.preventDefault();
  const idPac = document.getElementById('vac-paciente').value;
  const payload = {
    nombre_vacuna: document.getElementById('vac-nombre').value,
    dosis: document.getElementById('vac-dosis').value,
    lote: document.getElementById('vac-lote').value,
    observaciones: document.getElementById('vac-obs').value
  };
  const res = await fetch(`/api/pacientes/${idPac}/vacunas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) {
    return mostrarToast(data.mensaje, 'error');
  }
  mostrarToast(data.mensaje, 'success');
  document.getElementById('vac-nombre').value = '';
  await cargarTodo();
}

// ============================================================================
// PORTAL DEL PACIENTE - CARTILLA MÉDICA Y REPROGRAMACIÓN
// ============================================================================
async function cargarCartillaPacienteActivo() {
  const sel = document.getElementById('selector-paciente-activo');
  if (!sel || !sel.value) return;
  const idPac = Number(sel.value);

  const data = await fetch(`/api/pacientes/${idPac}/cartilla?rol=PACIENTE`).then(r => r.json());
  const p = data.paciente;

  const iniciales = p.nombre_completo.split(' ').slice(0, 2).map(n => n[0]).join('');
  document.getElementById('cart-avatar').textContent = iniciales;
  document.getElementById('cart-categoria-badge').textContent = `Cartilla Automática: ${p.categoria_cartilla_nombre} (${p.edad_actual} años)`;
  document.getElementById('cart-nombre').textContent = p.nombre_completo;
  document.getElementById('cart-identificadores').textContent = `CURP: ${p.curp} | RFC: ${p.rfc} | Fecha Nac: ${p.fecha_nacimiento}`;
  document.getElementById('cart-folio').textContent = p.folio_expediente;
  document.getElementById('cart-parentesco').textContent = `Parentesco Cód. ${p.codigo_parentesco}: ${p.parentesco_descripcion}`;

  document.getElementById('cart-somatometria').innerHTML = `
    <strong>Edad:</strong> ${p.edad_actual} años | <strong>Sexo:</strong> ${p.sexo}<br/>
    <strong>Peso:</strong> ${p.peso_kg} kg | <strong>Talla:</strong> ${p.talla_cm} cm | <strong>Tipo Sangre:</strong> ${p.tipo_sangre}
  `;
  document.getElementById('cart-padecimientos').innerHTML = `
    <strong>Crónicos:</strong> ${p.padecimientos_cronicos}<br/>
    <strong>Alergias:</strong> ${p.alergias}
  `;
  document.getElementById('cart-contacto').innerHTML = `
    <strong>Dirección:</strong> ${p.direccion}<br/>
    <strong>Tel:</strong> ${p.telefono} | <strong>Emergencia:</strong> ${p.contacto_emergencia_nombre}
  `;

  // Tabla Vacunas
  const tbVac = document.getElementById('cart-tabla-vacunas');
  if (data.vacunas.length === 0) {
    tbVac.innerHTML = '<tr><td colspan="4" style="color:var(--text-muted)">Sin vacunas registradas en cartilla.</td></tr>';
  } else {
    tbVac.innerHTML = data.vacunas
      .map(v => `
        <tr>
          <td><strong>${v.nombre_vacuna}</strong></td>
          <td>${v.dosis}</td>
          <td>${v.fecha_aplicacion}</td>
          <td><code>${v.lote}</code></td>
        </tr>
      `)
      .join('');
  }

  // Tabla de historial de citas
  const tbCit = document.getElementById('cart-tabla-citas');
  if (data.historial_citas.length === 0) {
    tbCit.innerHTML = '<tr><td colspan="5" style="color:var(--text-muted)">Sin historial de citas registradas.</td></tr>';
  } else {
    tbCit.innerHTML = data.historial_citas
      .map(c => `
        <tr>
          <td><strong>${c.folio_cita}</strong></td>
          <td>${c.tipo_cita}</td>
          <td>${c.medico_nombre}</td>
          <td>${c.fecha_cita} (${c.hora_inicio})</td>
          <td><span class="badge ${c.estado === 'ATENDIDA' ? 'badge-green' : 'badge-blue'}">${c.estado}</span></td>
        </tr>
      `)
      .join('');
  }

  // Notificaciones registradas en el portal
  const contSms = document.getElementById('cart-lista-sms');
  if (data.notificaciones.length === 0) {
    contSms.innerHTML = '<div style="color:var(--text-muted)">No tiene notificaciones registradas.</div>';
  } else {
    contSms.innerHTML = data.notificaciones
      .map(n => `
        <div style="padding:0.8rem; background:#f8fafc; border-left:4px solid var(--primary); border-radius:8px; font-size:0.85rem; overflow-wrap:anywhere; word-break:break-word;">
          <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.25rem; color:var(--text-muted); font-size:0.76rem; margin-bottom:0.25rem;">
            <span><strong>Notificación del sistema</strong> · ${n.tipo_evento}</span>
            <span>${n.fecha_envio}</span>
          </div>
          <div>${n.mensaje}</div>
        </div>
      `)
      .join('');
  }

  // Selector de citas activas en el Bot de Reprogramación
  const citasActPac = data.historial_citas.filter(esCitaActiva);
  const selBot = document.getElementById('bot-cita');
  if (citasActPac.length === 0) {
    selBot.innerHTML = '<option value="">-- No tiene citas pendientes por reprogramar --</option>';
  } else {
    selBot.innerHTML = citasActPac
      .map(c => `<option value="${c.id_cita}">${c.folio_cita} · ${c.medico_nombre} (Actual: ${c.fecha_cita} ${c.hora_inicio})</option>`)
      .join('');
  }
}

async function reprogramarCitaDesdeBotPaciente(e) {
  e.preventDefault();
  const idCita = document.getElementById('bot-cita').value;
  if (!idCita) {
    return mostrarToast('No tiene una cita pendiente seleccionada para reprogramar.', 'error');
  }
  const payload = {
    id_cita: idCita,
    nueva_fecha: document.getElementById('bot-fecha').value,
    nueva_hora: document.getElementById('bot-hora').value
  };
  const res = await fetch('/api/citas/reprogramar-bot', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) {
    return mostrarToast(data.mensaje, 'error');
  }
  mostrarToast(data.mensaje, 'success');
  await cargarTodo();
}

// ============================================================================
// MODALES DE IMPRESIÓN: RECETA NOM-024-SSA3-2012 Y FACTURA DIGITAL
// ============================================================================
function verRecetaNom024Modal(idReceta) {
  const rec = estadoGlobal.recetas.find(r => r.id_receta === idReceta);
  if (!rec) return;
  const inst = estadoGlobal.institucion;

  const filasMeds = rec.medicamentos
    .map((m, idx) => `
      <tr>
        <td><strong>${idx + 1}. ${m.nombre_generico}</strong></td>
        <td>${m.forma_farmaceutica}</td>
        <td>${m.posologia_gramaje}</td>
        <td>${m.presentacion}</td>
        <td><strong>${m.dosis_indicada}</strong><br/>${m.frecuencia}</td>
        <td>${m.duracion_tratamiento}</td>
      </tr>
      <tr>
        <td colspan="6" style="background:#f8fafc; font-size:0.8rem; color:#334155;">
          <em>Indicaciones:</em> ${m.instrucciones_adicionales || 'Seguir indicación médica.'}
        </td>
      </tr>
    `)
    .join('');

  const html = `
    <div class="receta-nom024">
      <div class="receta-header">
        <div>
          <span class="badge badge-blue">NORMA OFICIAL MEXICANA NOM-024-SSA3-2012</span>
          <h2 style="color:var(--primary-dark); margin-top:0.35rem;">${inst.nombre}</h2>
          <div style="font-size:0.82rem; color:#475569;">
            <strong>Domicilio del Complejo:</strong> ${inst.domicilio}<br/>
            <strong>Teléfono del Complejo / Contacto:</strong> ${inst.telefono} | Tel. Médico: ${rec.medico_telefono}
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:1.15rem; font-weight:800; color:var(--primary-dark);">RECETA MÉDICA: ${rec.folio_receta}</div>
          <div style="font-size:0.83rem;"><strong>Fecha de Expedición:</strong> ${rec.fecha_expedicion}</div>
          <div style="font-size:0.83rem;"><strong>Fecha Efectiva de Surtimiento:</strong> ${rec.fecha_surtimiento}</div>
          <div style="font-size:0.83rem; color:#b45309;"><strong>Vence (72 hrs):</strong> ${rec.fecha_vencimiento_72h}</div>
        </div>
      </div>

      <div class="receta-parties-grid">
        <div style="background:#f8fafc; padding:0.75rem; border-radius:8px; border:1px solid var(--border);">
          <div style="font-weight:700; color:var(--primary-dark); margin-bottom:0.25rem;">DATOS DEL MÉDICO PRESCRIPTOR</div>
          <strong>Nombre:</strong> ${rec.medico_nombre}<br/>
          <strong>Cédula Profesional:</strong> ${rec.cedula_profesional}<br/>
          <strong>Institución de Egreso:</strong> ${rec.institucion_egreso}<br/>
          <strong>Complejo / Institución:</strong> ${inst.nombre}
        </div>
        <div style="background:#f8fafc; padding:0.75rem; border-radius:8px; border:1px solid var(--border);">
          <div style="font-weight:700; color:var(--primary-dark); margin-bottom:0.25rem;">DATOS DEL PACIENTE</div>
          <strong>Nombre:</strong> ${rec.paciente_nombre} (${rec.folio_expediente})<br/>
          <strong>Edad:</strong> ${rec.edad_paciente} años | <strong>Sexo:</strong> ${rec.paciente_sexo}<br/>
          <strong>Peso:</strong> ${rec.peso_paciente_kg} kg | <strong>Talla:</strong> ${rec.talla_paciente_cm} cm<br/>
          <strong>Diagnóstico:</strong> ${rec.diagnostico_receta}
        </div>
      </div>

      <h4 style="color:var(--primary-dark); margin-bottom:0.5rem;">PRESCRIPCIÓN FARMACOLÓGICA</h4>
      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Sustancia Activa / Nombre Genérico</th>
              <th>Forma Farmacéutica</th>
              <th>Posología / Gramaje</th>
              <th>Presentación</th>
              <th>Dosis y Frecuencia</th>
              <th>Duración</th>
            </tr>
          </thead>
          <tbody>
            ${filasMeds}
          </tbody>
        </table>
      </div>

      <div class="receta-leyenda">
        ${rec.leyenda_normativa}
      </div>

      <div class="receta-signature-row">
        <div style="min-width:0; max-width:100%;">
          <strong>Sello / Firma Digital Autógrafa Electrónica (NOM-024-SSA3-2012):</strong><br/>
          <code>${rec.firma_digital}</code>
        </div>
        <div style="text-align:center; min-width:200px; border-top:1px solid #1e293b; padding-top:0.25rem;">
          <strong>${rec.medico_nombre}</strong><br/>
          Céd. Prof. ${rec.cedula_profesional}
        </div>
      </div>
    </div>
  `;

  document.getElementById('modal-body-content').innerHTML = html;
  document.getElementById('modal-documento').classList.add('show');
  document.body.classList.add('printing-modal');
}

function verFacturaModal(idFactura) {
  const fac = estadoGlobal.facturas.find(f => f.id_factura === idFactura);
  if (!fac) return;
  const inst = estadoGlobal.institucion;

  const filas = fac.conceptos
    .map(c => `
      <tr>
        <td>${c.fecha_servicio}</td>
        <td><span class="badge badge-blue">${c.tipo_servicio}</span></td>
        <td>${c.descripcion}</td>
        <td>${c.cantidad}</td>
        <td>$${Number(c.costo_unitario).toFixed(2)}</td>
        <td><strong>$${Number(c.importe_neto).toFixed(2)} MXN</strong></td>
      </tr>
    `)
    .join('');

  const html = `
    <div class="receta-nom024">
      <div class="receta-header">
        <div>
          <span class="badge badge-green">FACTURA DIGITAL</span>
          <h2 style="color:var(--primary-dark); margin-top:0.35rem;">${inst.nombre}</h2>
          <div style="font-size:0.82rem; color:#475569;">
            ${inst.domicilio}<br/>
            Tel: ${inst.telefono} | Pago al Egreso Hospitalario
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:1.2rem; font-weight:800; color:var(--primary-dark);">FACTURA: ${fac.folio_factura}</div>
          <div style="font-size:0.83rem;"><strong>Fecha Emisión:</strong> ${fac.fecha_emision}</div>
          <div style="font-size:0.83rem;"><strong>Estado:</strong> <span class="badge badge-green">${fac.estado_pago}</span></div>
        </div>
      </div>

      <div style="background:#f8fafc; padding:0.85rem; border-radius:8px; border:1px solid var(--border); margin-bottom:1rem; font-size:0.86rem;">
        <strong>Receptor / Paciente:</strong> ${fac.razon_social} (${fac.folio_expediente})<br/>
        <strong>RFC Receptor:</strong> <code>${fac.rfc_facturacion}</code> | <strong>Constancia Situación Fiscal:</strong> <code>${fac.constancia_fiscal_ref}</code><br/>
        <strong>Régimen Fiscal:</strong> ${fac.regimen_fiscal} | <strong>Método de Pago:</strong> ${fac.metodo_pago}
      </div>

      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Fecha Día</th>
              <th>Tipo Servicio</th>
              <th>Descripción de Honorarios, Estancia o Insumos</th>
              <th>Cant.</th>
              <th>Costo Unitario</th>
              <th>Importe Neto</th>
            </tr>
          </thead>
          <tbody>
            ${filas}
          </tbody>
        </table>
      </div>

      <div style="margin-top:1rem; text-align:right; font-size:0.95rem;">
        <div><strong>Subtotal Neto:</strong> $${Number(fac.subtotal).toFixed(2)} MXN</div>
        <div><strong>IVA (16%):</strong> $${Number(fac.iva).toFixed(2)} MXN</div>
        <div style="font-size:1.2rem; color:var(--primary-dark); margin-top:0.25rem;">
          <strong>TOTAL LIQUIDADO AL EGRESO: $${Number(fac.total).toFixed(2)} MXN</strong>
        </div>
      </div>
    </div>
  `;

  document.getElementById('modal-body-content').innerHTML = html;
  document.getElementById('modal-documento').classList.add('show');
  document.body.classList.add('printing-modal');
}

function cerrarModal() {
  document.getElementById('modal-documento').classList.remove('show');
  document.body.classList.remove('printing-modal');
}

async function manejarEnlaceBotReprogramacion() {
  const params = new URLSearchParams(window.location.search);
  const token = params.get('reprogramar');
  if (!token) return;

  const cita = estadoGlobal.citas.find(c => c.token_reprogramacion === token && esCitaActiva(c));
  if (!cita) return;

  document.getElementById('selector-paciente-activo').value = cita.id_paciente;
  cambiarVistaPrincipal('paciente');
  await cargarCartillaPacienteActivo();
  const selBot = document.getElementById('bot-cita');
  if (selBot) selBot.value = cita.id_cita;
  mostrarToast(`Autogestión activa para la cita ${cita.folio_cita} (${cita.paciente_nombre}). Elija nueva fecha y hora si desea reprogramarla.`, 'success');
}

function obtenerFechaLocalStr(dateObj = new Date()) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function obtenerProximoDiaHabilStr() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  while (d.getDay() === 0 || d.getDay() === 6) {
    d.setDate(d.getDate() + 1);
  }
  return obtenerFechaLocalStr(d);
}

function inicializarFechasMinimas() {
  const hoy = obtenerFechaLocalStr();
  const proximoHabil = obtenerProximoDiaHabilStr();

  ['cita-fecha', 'bot-fecha'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.min = hoy;
      if (!el.value || el.value < hoy) {
        el.value = proximoHabil;
      }
    }
  });

  ['rec-fecha-exp', 'rec-fecha-surt'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      if (id === 'rec-fecha-surt') el.min = hoy;
      el.value = hoy;
    }
  });
}

window.addEventListener('DOMContentLoaded', async () => {
  inicializarFechasMinimas();
  await cargarTodo();
  await manejarEnlaceBotReprogramacion();
});
