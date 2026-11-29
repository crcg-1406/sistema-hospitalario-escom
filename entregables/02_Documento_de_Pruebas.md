# DOCUMENTO DE PRUEBAS DEL SISTEMA (`DOC-PRU-V1.0`)
## SISTEMA DE GESTIÓN HOSPITALARIA — MÓDULO DE ADMISIÓN Y CONSULTA GENERAL (EQUIPO 1)

---

### 1. INFORMACIÓN GENERAL DEL PLAN DE PRUEBAS (`SEC-PRU-1`)

| Campo | Detalle |
| :--- | :--- |
| **Identificador del Documento** | `DOC-PRU-V1.0` |
| **Módulo Evaluado** | **Equipo 1: Admisión y Consulta General** (`ACT-01` Paciente, `ACT-02` Recepcionista, `ACT-03` Médico General) |
| **Criterio Rector (NOTA 2)** | Todas las pruebas especificadas en este documento están estrictamente alineadas y trazadas con los **Criterios de Aceptación (`CA-CU01-01` a `CA-CU10-03`)** definidos en el Capítulo 4 del Documento de Requerimientos. |
| **Entorno de Pruebas** | Servidor Node.js v26+ (`server.js`) con base de datos SQLite en 3FN (`database/hospital.db`) e Interfaz Web en `http://localhost:3000`. |

---

### 2. MATRIZ DE TRAZABILIDAD DE PRUEBAS VS. CRITERIOS DE ACEPTACIÓN (`TAB-PRU-01`)

| ID Prueba | Caso de Uso | Criterio de Aceptación Evaluado | Regla de Negocio / Req. | Actor | Tipo de Prueba | Estado |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `CP-01` | `CU-01` | `CA-CU01-01`: Alta de paciente con CURP, RFC y código de parentesco válido (`1..5`) | `RN-01`, `RF-02` | `ACT-02` | Funcional Positiva | **APROBADA** |
| `CP-02` | `CU-01` | `CA-CU01-02`: Clasificación automática de Cartilla Médica en los 5 grupos de edad | `RN-02`, `RF-03` | `ACT-02` | Regla de Negocio | **APROBADA** |
| `CP-03` | `CU-01` | `CA-CU01-03`: Bloqueo de registro ante CURP duplicada o incompleta (`ERR-01`) | `RN-01`, `ERR-01` | `ACT-02` | Funcional Negativa | **APROBADA** |
| `CP-04` | `CU-02` | `CA-CU02-01`: Agendar cita de Medicina General en horario válido (L-V 09:00-16:00, 15-30 min) | `RN-03`, `RF-05` | `ACT-02` | Funcional Positiva | **APROBADA** |
| `CP-05` | `CU-02` | `CA-CU02-01`: Rechazo de cita general fuera de horario (ej. 18:30 hrs o domingo) (`ERR-03`) | `RN-03`, `ERR-03` | `ACT-02` | Funcional Negativa | **APROBADA** |
| `CP-06` | `CU-02` | `CA-CU02-02`: Bloqueo anti-solapamiento de citas en el mismo horario y médico (`ERR-04`) | `RN-04`, `ERR-04` | `ACT-02` | Conflicto de Agenda | **APROBADA** |
| `CP-07` | `CU-02` | `CA-CU02-03`: Despacho automático de notificación SMS al agendar cita (`MSG-03`) | `RN-10`, `RF-09` | `ACT-02` | Integración SMS | **APROBADA** |
| `CP-08` | `CU-03` | `CA-CU03-01`: Bloqueo de cita de Especialidad en Recepción sin Solicitud de Referencia previa (`ERR-05`) | `RN-05`, `ERR-05` | `ACT-02` | Funcional Negativa | **APROBADA** |
| `CP-09` | `CU-03` | `CA-CU03-02` y `CA-CU03-03`: Agendar cita de Especialidad con Referencia válida y actualizar estado a `CITA_AGENDADA` | `RN-05`, `RF-07` | `ACT-02` | Funcional Positiva | **APROBADA** |
| `CP-10` | `CU-04` | `CA-CU04-01` y `CA-CU04-02`: Reasignación por ausencia médica y envío de Link Bot SMS (`MSG-04`) | `RN-10`, `RF-08` | `ACT-02` | Funcional Positiva | **APROBADA** |
| `CP-11` | `CU-05` | `CA-CU05-01` y `CA-CU05-02`: Registro de Admisión a Urgencias sin cita previa (cupo < 200 por turno) | `RF-10`, `RNF-06` | `ACT-02` | Funcional Positiva | **APROBADA** |
| `CP-12` | `CU-06` | `CA-CU06-01` y `CA-CU06-02`: Cálculo de factura al egreso ($500 Gral, $200/día Cama + Ciclos de 3 días Honorarios) | `RN-11`, `RN-12` | `ACT-02` | Financiera / Fiscal | **APROBADA** |
| `CP-13` | `CU-06` | `CA-CU06-03`: Rechazo de facturación sin conceptos de cobro seleccionados (`ERR-08`) | `RN-12`, `ERR-08` | `ACT-02` | Funcional Negativa | **APROBADA** |
| `CP-14` | `CU-07` | `CA-CU07-01`: Filtro de privacidad para que el Médico General solo vea a sus pacientes asignados | `RN-07`, `RNF-01` | `ACT-03` | Seguridad / Rol | **APROBADA** |
| `CP-15` | `CU-07` | `CA-CU07-02`: Registro de consulta médica y actualización automática de peso y talla en Cartilla | `RN-02`, `RF-12` | `ACT-03` | Funcional Positiva | **APROBADA** |
| `CP-16` | `CU-08` | `CA-CU08-01` y `CA-CU08-02`: Generación de Solicitud de Referencia hacia el catálogo de 22 especialidades | `RN-05`, `RN-06` | `ACT-03` | Funcional Positiva | **APROBADA** |
| `CP-17` | `CU-09` | `CA-CU09-01`: Bloqueo de prescripción de medicamento controlado (Morfina/Clonazepam) por Médico General (`ERR-06`) | `RN-08`, `ERR-06` | `ACT-03` | Seguridad Normativa | **APROBADA** |
| `CP-18` | `CU-09` | `CA-CU09-02` y `CA-CU09-03`: Emisión de Receta NOM-024-SSA3-2012 con medicamento libre y vigencia de 72 horas | `RN-09`, `RNF-02` | `ACT-03` | Cumplimiento NOM | **APROBADA** |
| `CP-19` | `CU-10` | `CA-CU10-01` y `CA-CU10-02`: Consulta de Cartilla e Historial por el Paciente con bloqueo del expediente clínico (`expediente_clinico: null`) | `RN-07`, `RNF-01` | `ACT-01` | Privacidad Paciente | **APROBADA** |
| `CP-20` | `CU-10` | `CA-CU10-03`: Autogestión y reprogramación de cita por el Paciente mediante el Bot SMS (`MSG-05`) | `RN-10`, `RF-09` | `ACT-01` | Funcional Positiva | **APROBADA** |

---

### 3. ESPECIFICACIÓN DETALLADA DE LOS CASOS DE PRUEBA (`CP-01` A `CP-20`)

---

#### `CP-01`: Alta de Paciente con CURP, RFC y Código de Parentesco Válido
- **Caso de Uso / Criterio de Aceptación:** `CU-01` / `CA-CU01-01`
- **Actor:** `ACT-02` Recepcionista
- **Precondición:** El Recepcionista se encuentra en la pestaña *"1. Registro de Pacientes (CURP/Cartilla)"*.
- **Datos de Entrada:**
  - Nombre: `"Ana Sofía López Díaz"`
  - CURP: `"LODA950412MDFRRL08"`
  - RFC: `"LODA950412AB3"`
  - Código de Parentesco: `1` (Titular)
  - Fecha de nacimiento: `"1995-04-12"`, Peso: `64.5 kg`, Talla: `165.0 cm`
- **Pasos a Realizar:**
  1. Capturar los datos en el formulario `#form-nuevo-paciente`.
  2. Presionar el botón *"Registrar Paciente y Generar Cartilla"*.
- **Resultado Esperado:** Código `HTTP 201`, generación del folio `EXP-LODA95-1`, despliegue del mensaje `MSG-01` y aparición del paciente en la tabla del padrón.
- **Resultado Obtenido:** Se creó el registro con folio `EXP-LODA95-1` y se mostró `MSG-01`. (**APROBADA**)

---

#### `CP-02`: Clasificación Automática de Cartilla Médica por Edad (`<12`, `12-17`, `18-39`, `40-64`, `>=65`)
- **Caso de Uso / Criterio de Aceptación:** `CU-01` / `CA-CU01-02`
- **Actor:** `ACT-02` Recepcionista / Sistema Automático
- **Precondición:** Pacientes registrados con distintas fechas de nacimiento representativas de los 5 rangos etarios (`RN-02`).
- **Datos de Entrada:**
  1. Mateo García (`2018-03-10`, 8 años)
  2. Valeria García (`2011-07-19`, 15 años)
  3. Laura Méndez (`1992-08-22`, 34 años)
  4. Carlos García (`1981-05-14`, 45 años)
  5. Jorge García (`1956-01-20`, 70 años)
- **Pasos a Realizar:**
  1. Consultar el padrón de pacientes (`GET /api/pacientes`) y la Cartilla Médica de cada uno.
- **Resultado Esperado:**
  - 8 años &rarr; `Menores de Edad / Infantes`
  - 15 años &rarr; `Adolescentes`
  - 34 años &rarr; `Adultos Jóvenes`
  - 45 años &rarr; `Adultos de Mediana Edad`
  - 70 años &rarr; `Adultos Mayores`
- **Resultado Obtenido:** Las 5 categorías se asignaron y sincronizaron automáticamente sin intervención manual. (**APROBADA**)

---

#### `CP-03`: Bloqueo de Registro ante CURP Duplicada o Inválida (`ERR-01`)
- **Caso de Uso / Criterio de Aceptación:** `CU-01` / `CA-CU01-03`
- **Actor:** `ACT-02` Recepcionista
- **Precondición:** Ya existe el paciente Carlos García con CURP `GARC810514HDFRRL09`.
- **Datos de Entrada:** Intentar registrar otro paciente con la misma CURP `GARC810514HDFRRL09`.
- **Pasos a Realizar:**
  1. Ingresar la CURP duplicada en el formulario de alta de pacientes y enviar la solicitud.
- **Resultado Esperado:** El sistema rechaza el registro con código `HTTP 409` y muestra el error `ERR-01`.
- **Resultado Obtenido:** Se bloqueó la inserción y se desplegó `ERR-01: Ya existe un paciente registrado con la CURP GARC810514HDFRRL09`. (**APROBADA**)

---

#### `CP-04`: Agendar Cita de Medicina General en Horario Válido (L-V 09:00-16:00, 15-30 min)
- **Caso de Uso / Criterio de Aceptación:** `CU-02` / `CA-CU02-01`
- **Actor:** `ACT-02` Recepcionista
- **Precondición:** Paciente y Médico General activos; horario disponible sin citas previas.
- **Datos de Entrada:** Paciente ID `2`, Médico General ID `1`, Fecha `"2026-11-24"` (Martes), Hora `"11:00"`, Duración `20 min`, Motivo `"Control general"`.
- **Pasos a Realizar:**
  1. Completar el formulario *"Agendar Cita Médica"* en modo Medicina General y presionar *"Programar Cita y Enviar SMS"*.
- **Resultado Esperado:** Se agenda la cita de `11:00 a 11:20` hrs con estado `PROGRAMADA` y se muestra `MSG-03`.
- **Resultado Obtenido:** Cita creada exitosamente dentro del turno de medicina general. (**APROBADA**)

---

#### `CP-05`: Rechazo de Cita de Medicina General Fuera de Horario o en Fin de Semana (`ERR-03`)
- **Caso de Uso / Criterio de Aceptación:** `CU-02` / `CA-CU02-01`
- **Actor:** `ACT-02` Recepcionista
- **Precondición:** Formulario de agendamiento de citas abierto.
- **Datos de Entrada:**
  - Escenario A: Fecha `"2026-11-23"` (Lunes), Hora `"18:00"` (fuera del turno 09:00-16:00).
  - Escenario B: Fecha `"2026-11-22"` (Domingo), Hora `"10:00"`.
- **Pasos a Realizar:**
  1. Enviar solicitud `POST /api/citas` con cada escenario.
- **Resultado Esperado:** El sistema rechaza ambos intentos con código `HTTP 400` y devuelve `ERR-03`.
- **Resultado Obtenido:** Ambos intentos fueron bloqueados con `ERR-03`. (**APROBADA**)

---

#### `CP-06`: Bloqueo Anti-Solapamiento de Citas en el Mismo Horario (`ERR-04`)
- **Caso de Uso / Criterio de Aceptación:** `CU-02` / `CA-CU02-02`
- **Actor:** `ACT-02` Recepcionista
- **Precondición:** El Dr. Alejandro Ramírez (`id_medico = 1`) ya tiene agendada la cita `CIT-2026-0002` el día `2026-11-20` de `10:00 a 10:20` hrs.
- **Datos de Entrada:** Intentar agendar otra cita para el Dr. Alejandro Ramírez el mismo día `2026-11-20` a las `10:05` hrs con duración de `20 min`.
- **Pasos a Realizar:**
  1. Enviar la petición de cita con horario traslapado (`10:05 - 10:25`).
- **Resultado Esperado:** El sistema detecta la intersección con `[10:00, 10:20)` y rechaza la operación con `HTTP 409` y error `ERR-04`.
- **Resultado Obtenido:** Rechazado con `ERR-04: Conflicto de horario detectado con la cita CIT-2026-0002 (10:00 - 10:20). Las citas no pueden solaparse (RN-04)`. (**APROBADA**)

---

#### `CP-07`: Despacho Automático de Notificación SMS al Agendar Cita (`MSG-03`)
- **Caso de Uso / Criterio de Aceptación:** `CU-02` / `CA-CU02-03`
- **Actor:** `ACT-02` Recepcionista / `ACT-01` Paciente
- **Precondición:** Cita agendada en `CP-04`.
- **Datos de Entrada:** Consulta de la bandeja de notificaciones SMS del paciente (`GET /api/pacientes/2/cartilla`).
- **Pasos a Realizar:**
  1. Verificar en el Portal del Paciente la sección *"Bandeja de Notificaciones SMS / WhatsApp"*.
- **Resultado Esperado:** Aparece el mensaje SMS confirmando el folio de la cita, médico, fecha, horario y enlace de autogestión.
- **Resultado Obtenido:** Notificación SMS registrada y visible en la bandeja del paciente. (**APROBADA**)

---

#### `CP-08`: Bloqueo de Cita de Especialidad en Recepción sin Solicitud de Referencia Previa (`ERR-05`)
- **Caso de Uso / Criterio de Aceptación:** `CU-03` / `CA-CU03-01`
- **Actor:** `ACT-02` Recepcionista
- **Precondición:** Paciente Laura Méndez no cuenta con orden de referencia de un Médico General.
- **Datos de Entrada:** `tipo_cita: "ESPECIALIDAD"`, `id_paciente: 2`, `id_medico: 4` (Cardiólogo), `id_referencia_origen: null`.
- **Pasos a Realizar:**
  1. Intentar agendar cita de especialidad en Recepción sin seleccionar un folio de referencia.
- **Resultado Esperado:** El sistema bloquea el registro con código `HTTP 400` y muestra el error `ERR-05` (`RN-05`).
- **Resultado Obtenido:** Bloqueado con `ERR-05: No se puede agendar cita de Especialidad en Recepción sin una Solicitud de Referencia previa emitida por un Médico General (RN-05)`. (**APROBADA**)

---

#### `CP-09`: Agendar Cita de Especialidad Vinculada a una Solicitud de Referencia Válida
- **Caso de Uso / Criterio de Aceptación:** `CU-03` / `CA-CU03-02` y `CA-CU03-03`
- **Actor:** `ACT-02` Recepcionista
- **Precondición:** Existe la solicitud de referencia `REF-2026-0001` (estado `PENDIENTE_CITA`) emitida por el Médico General para el paciente Carlos García (`id_paciente = 1`) hacia Cardiología.
- **Datos de Entrada:** `tipo_cita: "ESPECIALIDAD"`, `id_referencia_origen: 1`, `id_paciente: 1`, `id_medico: 4` (Cardiólogo), Fecha `"2026-11-25"`, Hora `"11:00"` (turno matutino 09:00-14:00), Duración `30 min`.
- **Pasos a Realizar:**
  1. Seleccionar tipo Especialidad, elegir la referencia `REF-2026-0001` y guardar la cita.
- **Resultado Esperado:** Se agenda la cita de especialidad, el estado de `REF-2026-0001` cambia a `CITA_AGENDADA` y se envía SMS (`MSG-03`).
- **Resultado Obtenido:** Cita de especialidad creada y referencia actualizada a `CITA_AGENDADA`. (**APROBADA**)

---

#### `CP-10`: Reasignación de Cita por Ausencia de Médico y Envío de Link Bot SMS (`MSG-04`)
- **Caso de Uso / Criterio de Aceptación:** `CU-04` / `CA-CU04-01` y `CA-CU04-02`
- **Actor:** `ACT-02` Recepcionista
- **Precondición:** La cita `CIT-2026-0002` está asignada al Dr. Alejandro Ramírez (`id_medico = 1`).
- **Datos de Entrada:** `id_cita: 2`, `id_nuevo_medico: 2` (Dra. Sofía Castellanos Vega).
- **Pasos a Realizar:**
  1. Seleccionar la cita y al médico suplente en *"Reasignación por Ausencia de Médico"* y ejecutar la acción.
- **Resultado Esperado:** La cita cambia a la Dra. Sofía con estado `REPROGRAMADA` y se envía un SMS con el enlace `http://localhost:3000/?reprogramar=TOK-0002` (`MSG-04`).
- **Resultado Obtenido:** Reasignación aplicada y notificación SMS con enlace del Bot enviada al paciente. (**APROBADA**)

---

#### `CP-11`: Registro de Admisión Inicial a Urgencias sin Cita Previa
- **Caso de Uso / Criterio de Aceptación:** `CU-05` / `CA-CU05-01` y `CA-CU05-02`
- **Actor:** `ACT-02` Recepcionista
- **Precondición:** El turno de urgencias tiene menos de 200 pacientes admitidos.
- **Datos de Entrada:** Paciente ID `4` (Jorge García), Padecimientos `"Diabetes Mellitus Tipo 2"`, Motivo `"Crisis hiperglucémica y deshidratación"`, Responsable `"Carlos García"`, Teléfono `"55-3011-2233"`, Triaje `"NARANJA"`.
- **Pasos a Realizar:**
  1. Capturar el formulario en la pestaña *"3. Admisión a Urgencias (Sin Cita)"* y registrar el ingreso.
- **Resultado Esperado:** Se genera el folio `URG-2026-0001`, se actualiza el indicador `1 / 200 pacientes en turno` y se muestra `MSG-06`.
- **Resultado Obtenido:** Ingreso a urgencias registrado con folio `URG-2026-0001`. (**APROBADA**)

---

#### `CP-12`: Liquidación de Cuenta y Facturación al Egreso con Cálculo de Ciclos de 3 Días
- **Caso de Uso / Criterio de Aceptación:** `CU-06` / `CA-CU06-01` y `CA-CU06-02`
- **Actor:** `ACT-02` Recepcionista
- **Precondición:** Paciente egresa tras 5 días de hospitalización y consulta.
- **Datos de Entrada:** Paciente ID `1`, RFC `"GARC810514AB1"`, Constancia Fiscal `"CSF-SAT-2026-99812"`, Servicios: 5 días de cama ($200/día = $1,000) + 1 ciclo de 3 días de honorarios médicos ($1,800).
- **Pasos a Realizar:**
  1. Marcar la opción de hospitalización por 5 días en la pestaña de Facturación y presionar *"Liquidar Cuenta y Generar Factura CFDI"*.
- **Resultado Esperado:** El sistema calcula Subtotal (`$1,000 + $1,800 = $2,800.00`), IVA 16% (`$448.00`) y Total (`$3,248.00 MXN`), emitiendo la factura con estado `PAGADA` (`MSG-09`).
- **Resultado Obtenido:** Factura emitida con desglose exacto de estancia y ciclo de 3 días de honorarios. (**APROBADA**)

---

#### `CP-13`: Rechazo de Emisión de Factura sin Conceptos de Cobro (`ERR-08`)
- **Caso de Uso / Criterio de Aceptación:** `CU-06` / `CA-CU06-03`
- **Actor:** `ACT-02` Recepcionista
- **Precondición:** Pestaña de facturación abierta.
- **Datos de Entrada:** Desmarcar todos los conceptos de servicio (`conceptos: []`) e intentar facturar.
- **Pasos a Realizar:**
  1. Enviar petición `POST /api/facturas` con arreglo de conceptos vacío.
- **Resultado Esperado:** Código `HTTP 400` y mensaje de error `ERR-08`.
- **Resultado Obtenido:** Bloqueado con `ERR-08: Debe agregar al menos un concepto de cobro en la factura`. (**APROBADA**)

---

#### `CP-14`: Filtro de Privacidad de Agenda y Expedientes por Médico General Asignado (`RN-07`)
- **Caso de Uso / Criterio de Aceptación:** `CU-07` / `CA-CU07-01`
- **Actor:** `ACT-03` Médico General
- **Precondición:** Existen citas asignadas al Médico General 1 (Dr. Alejandro) y otras a la Médico General 2 (Dra. Sofía).
- **Datos de Entrada:**Seleccionar en *"Médico en Turno"* al Dr. Héctor Morales (`id_medico = 3`), quien no tiene citas asignadas de otros médicos.
- **Pasos a Realizar:**
  1. Cambiar el selector `#selector-medico-activo` entre los médicos generales 1, 2 y 3.
- **Resultado Esperado:** Cada Médico General visualiza única y exclusivamente las citas y expedientes de sus propios pacientes asignados (`RN-07`).
- **Resultado Obtenido:** El filtrado por `id_medico` aisló correctamente los expedientes de cada médico general. (**APROBADA**)

---

#### `CP-15`: Atención de Consulta Médica General y Actualización Automática de Cartilla Médica
- **Caso de Uso / Criterio de Aceptación:** `CU-07` / `CA-CU07-02`
- **Actor:** `ACT-03` Médico General
- **Precondición:** Cita `CIT-2026-0003` del paciente Mateo García (`id_paciente = 3`) en estado `PROGRAMADA`.
- **Datos de Entrada:** `id_cita: 3`, Nuevo Peso: `28.2 kg`, Nueva Talla: `130.0 cm`, TA: `"100/65"`, Temp: `36.5`, Síntomas: `"Revisión anual"`, Diagnóstico: `"Niño sano con desarrollo adecuado"`, Plan: `"Continuar esquema nutricional"`.
- **Pasos a Realizar:**
  1. Registrar la consulta en el módulo de Médico General.
  2. Consultar posteriormente la Cartilla Médica de Mateo García.
- **Resultado Esperado:** La cita `CIT-2026-0003` pasa a estado `ATENDIDA` y la Cartilla Médica de Mateo García refleja automáticamente su nuevo peso (`28.2 kg`) y talla (`130.0 cm`) (`MSG-07`).
- **Resultado Obtenido:** Expediente guardado y Cartilla Médica actualizada automáticamente. (**APROBADA**)

---

#### `CP-16`: Generación de Solicitud de Referencia hacia el Catálogo de 22 Especialidades (`RN-06`)
- **Caso de Uso / Criterio de Aceptación:** `CU-08` / `CA-CU08-01` y `CA-CU08-02`
- **Actor:** `ACT-03` Médico General
- **Precondición:** El Médico General atiende una consulta y marca la casilla *"¿Referir paciente a Consulta de Especialidad?"*.
- **Datos de Entrada:** Verificar cantidad de especialidades en el catálogo y seleccionar `ESP-17 Geriatría` con prioridad `ALTA`.
- **Pasos a Realizar:**
  1. Comprobar que el catálogo contiene al menos 20 especialidades (22 disponibles).
  2. Guardar la consulta con la referencia marcada.
- **Resultado Esperado:** Se genera un folio `REF-2026-XXXX` en estado `PENDIENTE_CITA` visible inmediatamente en el panel de Recepción (`MSG-07`).
- **Resultado Obtenido:** Catálogo verificado con 22 especialidades y referencia creada para Recepción. (**APROBADA**)

---

#### `CP-17`: Bloqueo de Prescripción de Medicamentos Controlados por Médico General (`ERR-06`)
- **Caso de Uso / Criterio de Aceptación:** `CU-09` / `CA-CU09-01`
- **Actor:** `ACT-03` Médico General
- **Precondición:** El Médico General selecciona una consulta atendida para emitir receta.
- **Datos de Entrada:** Seleccionar del catálogo el medicamento `FAR-C01 Sulfato de Morfina (Psicotrópico / Opioide)` (`id_medicamento = 9`, `es_controlado = 1`).
- **Pasos a Realizar:**
  1. Intentar firmar y expedir la receta desde el perfil de Médico General.
- **Resultado Esperado:** El sistema bloquea la emisión con código `HTTP 403 Forbidden` y muestra el error `ERR-06 (RN-08)` indicando que los medicamentos controlados son exclusivos de Médicos Especialistas con autorización del Director.
- **Resultado Obtenido:** Prescripción bloqueada con `ERR-06`. (**APROBADA**)

---

#### `CP-18`: Expedición de Receta Médica NOM-024-SSA3-2012 con Vigencia de 72 Horas Naturales
- **Caso de Uso / Criterio de Aceptación:** `CU-09` / `CA-CU09-02` y `CA-CU09-03`
- **Actor:** `ACT-03` Médico General
- **Precondición:** Consulta médica atendida (`id_consulta = 1`).
- **Datos de Entrada:** Medicamento `FAR-003 Amoxicilina con Ácido Clavulánico 500/125 mg` (`es_controlado = 0`), Fecha de expedición `"2026-11-20"`, Fecha de surtimiento `"2026-11-20"`, Dosis `"1 tableta"`, Frecuencia `"Cada 8 horas"`, Duración `"7 días"`.
- **Pasos a Realizar:**
  1. Expedir la receta y abrir el modal *"Ver Receta NOM-024"*.
- **Resultado Esperado:** Se crea la receta con fecha de vencimiento `"2026-11-23"` (72 horas naturales incluyendo sábado y domingo), incluyendo todos los campos de la norma **NOM-024-SSA3-2012** y la leyenda obligatoria de 72 horas (`MSG-08`).
- **Resultado Obtenido:** Receta NOM-024 generada con vencimiento a 72 horas y todos los datos normativos. (**APROBADA**)

---

#### `CP-19`: Consulta de Cartilla e Historial por el Paciente con Bloqueo del Expediente Clínico (`RN-07`)
- **Caso de Uso / Criterio de Aceptación:** `CU-10` / `CA-CU10-01` y `CA-CU10-02`
- **Actor:** `ACT-01` Paciente
- **Precondición:** El Paciente ingresa al *"Portal Paciente (ACT-01)"*.
- **Datos de Entrada:** Petición `GET /api/pacientes/1/cartilla?rol=PACIENTE`.
- **Pasos a Realizar:**
  1. Visualizar la Cartilla Médica Digital y el Historial de Citas en el Portal del Paciente.
  2. Verificar que el objeto `expediente_clinico` venga oculto (`null`).
- **Resultado Esperado:** El paciente visualiza su Cartilla Médica, categoría por edad, vacunas e historial de citas, pero `expediente_clinico` es estrictamente `null` conforme a la instrucción del cliente (`RN-07`).
- **Resultado Obtenido:** Cartilla e historial visibles; notas del expediente clínico ocultas al paciente (`expediente_clinico === null`). (**APROBADA**)

---

#### `CP-20`: Reprogramación de Cita por el Paciente mediante el Link del Bot SMS (`RN-10`)
- **Caso de Uso / Criterio de Aceptación:** `CU-10` / `CA-CU10-03`
- **Actor:** `ACT-01` Paciente
- **Precondición:** El paciente recibió una notificación SMS de reasignación médica para su cita `CIT-2026-0002`.
- **Datos de Entrada:** `id_cita: 2`, Nueva fecha: `"2026-11-26"` (Jueves), Nueva hora: `"12:30"`.
- **Pasos a Realizar:**
  1. En la tarjeta *"Autogestión de Cita vía Link Bot SMS"* del Portal del Paciente, elegir la nueva fecha y hora y confirmar.
- **Resultado Esperado:** La cita se actualiza al `2026-11-26` de `12:30 a 12:50` hrs con estado `REPROGRAMADA`, se añade un SMS de confirmación y se muestra `MSG-05`.
- **Resultado Obtenido:** Cita reprogramada exitosamente por el paciente vía Bot SMS. (**APROBADA**)
