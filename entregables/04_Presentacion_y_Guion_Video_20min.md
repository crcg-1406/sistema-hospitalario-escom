# PRESENTACIÓN DEL SISTEMA Y GUION DEL VIDEO (MÍNIMO 20 MINUTOS) (`DOC-PRES-V1.0`)
## SISTEMA DE GESTIÓN HOSPITALARIA — MÓDULO DE ADMISIÓN Y CONSULTA GENERAL (EQUIPO 1)

---

## PARTE I: ESTRUCTURA DE DIAPOSITIVAS PARA LA PRESENTACIÓN DEL SISTEMA (`PRES-SLIDES`)
> **Fecha de Entrega y Exposición (NOTA 3):** Del 07 de Diciembre al 11 de Diciembre en horario de clase.

### `SLIDE-01`: Portada Institucional
- **Título:** Sistema de Gestión Hospitalaria — Módulo de Admisión y Consulta General
- **Complejo:** Complejo Hospitalario Privado ESCOM
- **Equipo:** Equipo 1 — Admisión y Consulta General
- **Actores del Módulo:** `ACT-01` Paciente · `ACT-02` Recepcionista · `ACT-03` Médico General

### `SLIDE-02`: Problemática y Propuesta de Solución (`Cap. 1`)
- **Problemática (`PROB-01` a `PROB-05`):** Expedientes duplicados sin validación de parentesco, cartillas médicas desactualizadas por edad, traslape de citas, acceso a especialidades sin pase de medicina general y recetas fuera de la norma **NOM-024-SSA3-2012**.
- **Solución:** Aplicación Web en **Node.js + SQLite (3FN)** centrada en la Página Principal y los 3 portales de Admisión y Consulta General.

### `SLIDE-03`: Objetivo General, Alcance y Metodología (`Cap. 2`)
- **`OBJ-G01`:** Automatizar de extremo a extremo la admisión de pacientes, su Cartilla Médica evolutiva, la agenda médica sin solapamientos, la consulta general, la receta NOM-024, la referencia a 22 especialidades y la facturación al egreso.
- **Metodología Iterativa (5 etapas `MET-01` a `MET-05`)** y 24 términos clave del negocio (`TRM-01` a `TRM-24`).

### `SLIDE-04`: Ecosistema de 16 Actores y Delimitación del Equipo 1 (`Cap. 3.2`)
- **Visión Global:** 16 actores hospitalarios en 4 áreas (Atención Médica, Servicios Hospitalarios, Administración y Formación Académica).
- **Foco del Equipo 1:**
  - `ACT-02` **Recepcionista:** Registro CURP/RFC, agenda general/especialidad, admisión a urgencias, reasignación por SMS y facturación al egreso.
  - `ACT-03` **Médico General:** Agenda diaria propia (`RN-07`), nota clínica, actualización de cartilla, receta NOM-024 y referencia a especialidad.
  - `ACT-01` **Paciente:** Cartilla médica digital, vacunas, historial de citas (sin acceso a expediente interno) y Bot SMS de reprogramación.

### `SLIDE-05`: Reglas de Negocio Críticas — Identificación y Cartilla (`RN-01` y `RN-02`)
- **`RN-01` Identificación y Parentesco:** CURP + RFC con homoclave + Código numérico: `1` Titular, `2` Cónyuge, `3` Hijos, `4` Padres, `5` Hermanos.
- **`RN-02` Cambio Automático de Cartilla por Edad:**
  - `< 12 años`: Menores de Edad / Infantes
  - `12 a 17 años`: Adolescentes
  - `18 a 39 años`: Adultos Jóvenes
  - `40 a 64 años`: Adultos de Mediana Edad
  - `65 años y más`: Adultos Mayores

### `SLIDE-06`: Reglas de Negocio — Citas, Referencias y Reasignación (`RN-03`, `RN-04`, `RN-05`, `RN-06`, `RN-10`)
- **`RN-03` y `RN-04`:** Medicina General L-V de 09:00 a 16:00 hrs (1 turno), duración de 15 a 30 min, **prohibido solapar horarios**.
- **`RN-05` y `RN-06`:** Para agendar Especialidad en Recepción (09:00-14:00 y 15:00-20:00) es **obligatoria una Solicitud de Referencia previa del Médico General** hacia cualquiera de las **22 especialidades** activas.
- **`RN-10`:** Ante falta de un médico, Recepción reasigna la cita y envía un **SMS/WhatsApp con link de Bot** para que el paciente confirme o cambie la fecha.

### `SLIDE-07`: Reglas de Negocio — Privacidad y Receta NOM-024-SSA3-2012 (`RN-07`, `RN-08`, `RN-09`)
- **`RN-07` Privacidad:** El Médico General solo ve el expediente de **sus propios pacientes**; el Paciente solo ve su Cartilla e historial de citas (**nunca el expediente clínico**).
- **`RN-08` Fármacos Controlados:** El Médico General puede recetar fármacos libres y antibióticos generales, pero tiene **bloqueado recetar medicamentos controlados** (morfina, psicotrópicos, oncológicos, inmunosupresores).
- **`RN-09` Receta NOM-024-SSA3-2012:** Incluye fecha de expedición, fecha efectiva de surtimiento y **vigencia obligatoria de 72 horas naturales** (contemplando sábado y domingo).

### `SLIDE-08`: Reglas de Negocio — Costos y Facturación al Egreso (`RN-11` y `RN-12`)
- **Pago al Egreso (sin pago anticipado):**
  - Consulta Medicina General: **$500.00 MXN**
  - Estancia en Urgencias: **$1,000.00 MXN**
  - Consulta Especialidad: **$1,200.00 a $2,000.00 MXN**
  - Hospitalización: **$200.00 MXN/día** + **1 ciclo de honorarios médicos ($1,200-$2,000) por cada 3 días**.
  - Medicamentos: Costo base + **18% de margen hospitalario** (rango 15%-20%).

### `SLIDE-09`: Modelado de Casos de Uso (`Cap. 4` — `CU-01` a `CU-10`)
- Resumen visual de los 3 diagramas de casos de uso (`DCU-01`, `DCU-02`, `DCU-03`) y las 10 fichas especificadas con criterios de aceptación y mockups (`MOCK-01` a `MOCK-10`).

### `SLIDE-10`: Modelado UML — Secuencia, Actividades y Clases (`Cap. 5.1 a 5.3`)
- Trazabilidad 1 a 1: 10 Diagramas de Secuencia (`DS-01` a `DS-10`), 10 Diagramas de Actividades (`DA-01` a `DA-10`) y Diagrama de Clases (`DC-01`).

### `SLIDE-11`: Base de Datos Relacional Normalizada en 3FN (`Cap. 5.4`)
- Esquema SQLite (`DBD-01`) con 16 tablas normalizadas en Tercera Forma Normal (catálogos separados de parentesco, categorías de cartilla, 22 especialidades y medicamentos; tablas maestro-detalle para recetas y facturas).

### `SLIDE-12`: Demostración en Vivo y Resultados de las 20 Pruebas (`CP-01` a `CP-20`)
- Ejecución en vivo del sistema en `http://localhost:3000` y matriz de pruebas 100% aprobadas conforme a los criterios de aceptación.

---

## PARTE II: GUION CRONOMETRADO PARA EL VIDEO DEL SISTEMA (DURACIÓN: 22 MINUTOS)
> **Cumplimiento de NOTA 4:** *"El video debe tener una duración de 20 minutos mínimo."*
> Este guion está estructurado en **5 bloques cronometrados (22 minutos totales)** para que los integrantes del Equipo 1 expongan tanto la trazabilidad documental como la ejecución funcional completa del sistema.

---

### BLOQUE 1: Introducción, Arquitectura y Página Principal (Minuto 00:00 a 04:00 — 4 min)
- **00:00 - 01:30 | Presentación del Equipo y Contexto del Módulo:**
  - Mostrar la portada del Documento de Requerimientos (`01_Documento_de_Requerimientos.html`) y explicar que al **Equipo 1** le corresponde el módulo de **Admisión y Consulta General**, integrado exclusivamente por tres actores: **`ACT-01` Paciente**, **`ACT-02` Recepcionista** y **`ACT-03` Médico General**.
- **01:30 - 02:30 | Arranque del Servidor Node.js y Base de Datos SQLite (3FN):**
  - Mostrar la terminal ejecutando `node server.js` dentro de `sistema-hospitalario/`.
  - Mostrar brevemente `database/schema.sql` explicando que la base de datos SQLite está normalizada en 3FN con 16 tablas y llaves foráneas activas.
- **02:30 - 04:00 | Recorrido por la Página Principal (`http://localhost:3000`):**
  - Mostrar la **Página Principal del Complejo Hospitalario Privado ESCOM**:
    - Señalar los KPIs en vivo (pacientes con cartilla, citas activas, consultas atendidas y las **22 especialidades médicas**).
    - Explicar la tabla de horarios y tarifas oficiales ($500 Medicina General, $1,000 Urgencias, $1,200-$2,000 Especialidades, $200/día Cama + honorarios cada 3 días).
    - Explicar la tabla de clasificación automática de Cartilla Médica por edad (`<12`, `12-17`, `18-39`, `40-64`, `>=65`) y los códigos de parentesco (`1` a `5`).

---

### BLOQUE 2: Demostración del Rol Recepcionista — Registro, Cartilla y Agenda (Minuto 04:00 a 10:00 — 6 min)
- **04:00 - 06:00 | `CU-01` Alta de Pacientes, Parentesco y Cartilla Automática (`RN-01`, `RN-02`, `CP-01` a `CP-03`):**
  - Entrar a **`Recepcionista (ACT-02)`** &rarr; Pestaña **`1. Registro de Pacientes (CURP/Cartilla)`**.
  - Mostrar en el padrón inferior cómo el sistema ya clasificó automáticamente a los 5 integrantes de una familia según su edad:
    - *Carlos García (45 años, Cód. 1 Titular)* &rarr; **Adultos de Mediana Edad**
    - *Laura Méndez (34 años, Cód. 2 Esposa)* &rarr; **Adultos Jóvenes**
    - *Mateo García (8 años, Cód. 3 Hijo)* &rarr; **Menores de Edad / Infantes**
    - *Valeria García (15 años, Cód. 3 Hija)* &rarr; **Adolescentes**
    - *Jorge García (70 años, Cód. 4 Padre)* &rarr; **Adultos Mayores**
  - **Prueba en vivo `CP-01`:** Registrar un nuevo paciente (ej. *Ana Sofía López Díaz*, CURP `LODA950412MDFRRL08`, RFC `LODA950412AB3`, Parentesco `1 - Titular`, fecha de nacimiento `1995-04-12`). Mostrar el mensaje `MSG-01` y su folio `EXP-LODA95-1`.
  - **Prueba negativa en vivo `CP-03`:** Intentar registrar de nuevo la misma CURP `GARC810514HDFRRL09` y mostrar cómo el sistema lanza la alerta roja **`ERR-01`**.
- **06:00 - 08:30 | `CU-02` y `CU-03` Programación de Citas Generales y de Especialidad (`RN-03`, `RN-04`, `RN-05`, `CP-04` a `CP-09`):**
  - Pasar a la pestaña **`2. Agendar y Reasignar Citas`**.
  - **Prueba negativa `CP-05` (Horario inválido):** Intentar agendar una cita de Medicina General a las `18:30` hrs o en domingo y mostrar el bloqueo **`ERR-03`** (recordando que Medicina General es solo L-V de 09:00 a 16:00 hrs).
  - **Prueba negativa `CP-06` (Anti-solapamiento `RN-04`):** Intentar agendar una cita con el *Dr. Alejandro Ramírez* el día `2026-11-20` a las `10:05` hrs (cuando ya tiene una cita de `10:00 a 10:20`) y mostrar el bloqueo **`ERR-04`**.
  - **Prueba positiva `CP-04`:** Agendar la cita en un horario libre (ej. `2026-11-24` a las `11:00` hrs, duración `20 min`) y mostrar el mensaje **`MSG-03`** confirmando el envío del SMS al paciente.
  - **Demostración de Cita de Especialidad (`CU-03`, `RN-05`):** Cambiar el selector a *"Consulta de Especialidad"*, mostrar cómo aparece el recuadro amarillo que exige obligatoriamente seleccionar una **Solicitud de Referencia del Médico General** (ej. `REF-2026-0001` hacia Cardiología) y agendar la cita con el Cardiólogo.
- **08:30 - 10:00 | `CU-04` Reasignación por Falta de Médico y `CU-05` Admisión a Urgencias (`CP-10`, `CP-11`):**
  - En la tarjeta **"Reasignación por Ausencia de Médico"**, seleccionar la cita `CIT-2026-0002` del Dr. Alejandro y reasignarla a la *Dra. Sofía Castellanos*. Mostrar el mensaje **`MSG-04`** con el link del Bot SMS enviado a la paciente.
  - Pasar a la pestaña **`3. Admisión a Urgencias (Sin Cita)`**, explicar el flujo paso a paso desde que el paciente llega a urgencias y pasa por recepción, capturar un ingreso sin cita previa (indicando padecimientos, responsable, teléfono, motivo y triaje) y mostrar el contador de capacidad **`1 / 200 pacientes en turno`** (`MSG-06`).

---

### BLOQUE 3: Demostración del Rol Médico General — Consulta, Referencia y Receta NOM-024 (Minuto 10:00 a 16:00 — 6 min)
- **10:00 - 11:30 | `RN-07` Privacidad del Expediente Clínico por Médico Asignado (`CP-14`):**
  - Entrar a **`Médico General (ACT-03)`**.
  - Cambiar el selector superior **"Médico en Turno"** entre el *Dr. Alejandro Ramírez*, la *Dra. Sofía Castellanos* y el *Dr. Héctor Morales*.
  - Explicar cómo se cumple la regla del profesor (`RN-07`): a diferencia del médico de urgencias, cada Médico General solo puede ver la agenda y el expediente clínico de **sus propios pacientes asignados**.
- **11:30 - 13:30 | `CU-07` y `CU-08` Atención de Consulta, Actualización de Cartilla y Referencia a Especialidad (`CP-15`, `CP-16`):**
  - Hacer clic en **`Atender`** sobre una cita programada.
  - Capturar signos vitales, nuevo **peso (kg)**, nueva **talla (cm)**, presión arterial, temperatura, exploración física, diagnóstico clínico y plan de tratamiento.
  - Activar la casilla **`¿Referir paciente a Consulta de Especialidad? (CU-08)`**, desplegar el selector para mostrar las **22 especialidades médicas** (superando el mínimo de 20 requerido en `RN-06`), elegir una especialidad y guardar la consulta.
  - Mostrar el mensaje **`MSG-07`** que confirma tanto la actualización automática del peso y talla en la Cartilla Médica como la creación del folio `REF-2026-XXXX` enviado a Recepción.
- **13:30 - 16:00 | `CU-09` Expedición de Receta Médica NOM-024-SSA3-2012 y Bloqueo de Controlados (`RN-08`, `RN-09`, `CP-17`, `CP-18`):**
  - Pasar a la pestaña **`2. Emitir Receta Médica NOM-024-SSA3-2012`**.
  - **Prueba negativa en vivo `CP-17` (`RN-08`):** Seleccionar la consulta recién atendida y elegir del inventario el medicamento **`FAR-C01 · Sulfato de Morfina [CONTROLADO - SOLO ESPECIALISTA]`** (o Clonazepam/Cisplatino). Presionar *"Firmar y Expedir Receta"* y mostrar la alerta roja **`ERR-06 (RN-08)`**, explicando que los psicotrópicos, opioides, sedantes, oncológicos e inmunosupresores solo pueden ser recetados por Médicos Especialistas con autorización del Director.
  - **Prueba positiva en vivo `CP-18` (`RN-09`):** Seleccionar ahora un medicamento de distribución general o antibiótico general (ej. **`FAR-003 · Amoxicilina con Ácido Clavulánico`**), indicar fecha de expedición, fecha de surtimiento, dosis, frecuencia y duración, y expedir la receta (`MSG-08`).
  - Hacer clic en **`Ver Receta NOM-024`** para abrir el documento oficial en pantalla completa y señalar todos los elementos normativos exigidos por el profesor:
    - Nombre del médico, firma digital, cédula profesional, universidad de donde egresó, nombre/domicilio/teléfono del complejo hospitalario.
    - Nombre del paciente, edad, sexo, **peso y talla** y diagnóstico.
    - Sustancia activa, forma farmacéutica, posología, presentación, frecuencia, duración, **fecha de expedición**, **fecha de surtimiento** y la **leyenda obligatoria de 72 horas naturales de vigencia**.

---

### BLOQUE 4: Demostración del Rol Paciente y Facturación al Egreso (Minuto 16:00 a 20:00 — 4 min)
- **16:00 - 18:00 | `CU-10` Portal del Paciente, Cartilla Médica Digital y Bot SMS (`RN-02`, `RN-07`, `RN-10`, `CP-19`, `CP-20`):**
  - Entrar a **`Portal Paciente (ACT-01)`**.
  - Cambiar en el selector **"Paciente Activo"** entre los diferentes miembros de la familia para mostrar cómo la Cartilla Médica Digital muestra su categoría automática por edad, su código de parentesco (`1` a `5`), su peso y talla actualizados por el médico, sus vacunas y su **Historial de Citas**.
  - Resaltar el cumplimiento de **`RN-07`**: el paciente ve su historial de citas y su cartilla, pero **no puede ver su expediente clínico de notas médicas**.
  - Mostrar la **Bandeja de Notificaciones SMS / WhatsApp** donde llegó la alerta de reasignación médica con el link del Bot, y en la tarjeta **"Autogestión de Cita vía Link Bot SMS"**, reprogramar la cita a una nueva fecha hábil (Lunes a Viernes) mostrando el mensaje **`MSG-05`**.
- **18:00 - 20:00 | `CU-06` Liquidación de Cuenta y Facturación Digital al Egreso (`RN-11`, `RN-12`, `CP-12`, `CP-13`):**
  - Regresar a **`Recepcionista (ACT-02)`** &rarr; Pestaña **`4. Pagos y Facturación al Egreso`**.
  - Explicar que en el hospital privado no hay pago anticipado (`RN-12`): todo se cobra cuando el paciente egresa.
  - Seleccionar al paciente, verificar su RFC y Constancia de Situación Fiscal, y marcar una consulta general (`$500`) más una estancia de **5 días de hospitalización**.
  - Mostrar cómo el sistema aplica automáticamente la regla contable del profesor (`RN-11`): cobra 5 días de cama (`5 x $200 = $1,000`) más **1 ciclo de 3 días de honorarios médicos** (`$1,800`), y abrir el modal **`Ver Factura CFDI`** listo para imprimir o exportar a PDF.

---

### BLOQUE 5: Trazabilidad Documental, Diagramas UML y Conclusiones (Minuto 20:00 a 22:00 — 2 min)
- **20:00 - 22:00 | Revisión de Entregables y Cierre:**
  - Mostrar en pantalla los documentos generados en la carpeta `entregables/` en sus formatos `.md`, `.html` (con diagramas UML renderizados) y `.docx` (Word):
    - `01_Documento_de_Requerimientos` (Capítulos 1 al 5 completos con identificadores en todos los elementos conforme a `NOTA 1`).
    - `02_Documento_de_Pruebas` (20 casos de prueba trazados a los criterios de aceptación conforme a `NOTA 2`).
    - `03_Manual_de_Usuario_e_Instalacion`.
  - Concluir destacando cómo el sistema cumple el 100% de las especificaciones de Admisión y Consulta General de manera funcional, limpia y eficaz.
