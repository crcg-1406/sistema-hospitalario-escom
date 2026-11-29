# MANUAL DE USUARIO E INSTALACIÓN DEL SISTEMA (`DOC-MAN-V1.0`)
## SISTEMA DE GESTIÓN HOSPITALARIA — MÓDULO DE ADMISIÓN Y CONSULTA GENERAL (EQUIPO 1)

---

## PARTE I: MANUAL DE INSTALACIÓN Y PUESTA EN MARCHA (`MAN-INST`)

### 1.1 Requisitos del Sistema (`MAN-INST-01`)
Para ejecutar el sistema del **Complejo Hospitalario Privado ESCOM — Módulo de Admisión y Consulta General**, únicamente se requiere:
- **Sistema Operativo:** macOS, Windows 10/11 o Linux.
- **Entorno de Ejecución:** **Node.js v22.5 o superior** (probado y verificado en **Node.js v26.3.0**), el cual incluye de forma nativa el motor de base de datos relacional **SQLite (`node:sqlite`)** sin necesidad de compilar paquetes C++ ni instalar gestores de bases de datos externos.
- **Navegador Web:** Google Chrome, Safari, Microsoft Edge o Mozilla Firefox.

### 1.2 Estructura de Archivos del Sistema (`MAN-INST-02`)
El código fuente del sistema funcional se encuentra en la carpeta `sistema-hospitalario/`:
```text
sistema-hospitalario/
├── package.json              # Metadatos y scripts de arranque (npm start)
├── server.js                 # Servidor Backend Node.js + API REST + Inicializador SQLite
├── database/
│   ├── schema.sql            # Esquema relacional DDL normalizado en 3FN (16 tablas)
│   └── hospital.db           # Base de datos SQLite autogenerada con datos semilla
└── public/
    ├── index.html            # Página Principal + Aplicación de Admisión y Consulta
    ├── styles.css            # Hoja de estilos hospitalaria y formato de impresión (@media print)
    └── app.js                # Lógica de cliente, validaciones y modales NOM-024 / CFDI
```

### 1.3 Pasos para Instalar y Ejecutar el Sistema (`MAN-INST-03`)
1. **Abrir la terminal** y ubicarse dentro de la carpeta del sistema:
   ```bash
   cd sistema-hospitalario
   ```
2. **Iniciar el servidor Node.js + SQLite:**
   ```bash
   node server.js
   ```
   *(O bien ejecutar `npm start`)*.
3. Al arrancar, la consola mostrará el siguiente mensaje de confirmación:
   ```text
   ====================================================================
    SISTEMA DE GESTIÓN HOSPITALARIA - ADMISIÓN Y CONSULTA GENERAL
    Servidor activo en: http://localhost:3000
    Base de datos SQLite (3FN): .../sistema-hospitalario/database/hospital.db
   ====================================================================
   ```
4. **Abrir el navegador web** e ingresar a la dirección:
   ```text
   http://localhost:3000
   ```

### 1.4 Reinicio Limpio de la Base de Datos para Demostraciones (`MAN-INST-04`)
Si antes de la presentación en clase o de la grabación del video desean restaurar la base de datos SQLite a su estado inicial de fábrica (con los 5 pacientes semilla, las 22 especialidades, los médicos generales y especialistas, las vacunas y la receta NOM-024 de ejemplo):
1. Detener el servidor en la terminal con `Ctrl + C`.
2. Eliminar el archivo `database/hospital.db`:
   ```bash
   rm -f database/hospital.db
   ```
3. Volver a ejecutar `node server.js`. El servidor recreará automáticamente todas las tablas normalizadas en 3FN desde `database/schema.sql` e insertará los datos semilla.

### 1.5 Acceso Remoto para Presentación con Código QR y Registro de Logs (`MAN-INST-05`)
El propio comando **`node server.js`** integra todo en una sola ejecución:
1. Levanta el servidor local (`http://localhost:3000`), el acceso en la misma red Wi-Fi (`http://<IP-LOCAL>:3000`) y abre automáticamente el túnel SSH interactivo de `localhost.run` (`ssh -o ServerAliveInterval=30 -o ServerAliveCountMax=3 -o ExitOnForwardFailure=yes -R 80:localhost:3000 nokey@localhost.run`), mostrando en pantalla la **URL pública** y su **Código QR** para entrar desde cualquier red Wi-Fi o datos móviles.
   - *(Si se desea ejecutar únicamente en modo local/offline sin túnel SSH, usar `node server.js --local`).*
2. **Logs persistentes:** Todas las peticiones HTTP se guardan automáticamente en `logs/accesos.log` (consultables vía `/api/logs` o descargables en `/api/logs?download=1`).
3. **Cierre completo:** Al presionar `Control + C` (o `q` en la pantalla SSH), `server.js` termina el túnel SSH, cierra la base de datos SQLite y libera el puerto `3000` por completo.

---

## PARTE II: MANUAL DE USUARIO POR ROL (`MAN-USR`)

### 2.1 Navegación en la Página Principal (`MAN-USR-01`)
Al ingresar a `http://localhost:3000`, se presenta la **Página Principal del Complejo Hospitalario Privado ESCOM**, diseñada específicamente con enfoque en el área de **Admisión y Consulta General**:
- **Barra Superior Institucional:** Permite alternar en cualquier momento entre las 4 vistas del sistema:
  1. `Página Principal`
  2. `Recepcionista (ACT-02)`
  3. `Médico General (ACT-03)`
  4. `Portal Paciente (ACT-01)`
- **Panel de Indicadores (KPIs):** Muestra en tiempo real el total de pacientes con cartilla activa, citas programadas, consultas atendidas y las **22 especialidades médicas** disponibles.
- **Tablas de Consulta Rápida:** Resume los horarios oficiales (`09:00-16:00` Medicina General; `09:00-14:00` y `15:00-20:00` Especialidades), tarifas por servicio (`$500` General, `$1,000` Urgencias, `$1,200-$2,000` Especialidad, `$200/día` Hospitalización + ciclo de 3 días de honorarios), códigos de parentesco (`1` a `5`) y rangos de edad para la transición automática de la Cartilla Médica.

---

### 2.2 Guía de Uso para el Rol Recepcionista (`ACT-02`) (`MAN-USR-02`)
Al hacer clic en **`Recepcionista (ACT-02)`**, el usuario dispone de 4 pestañas operativas:

#### A. Pestaña `1. Registro de Pacientes (CURP/Cartilla)` (`CU-01`)
1. Complete los campos obligatorios del paciente: **Nombre completo**, **CURP** (18 caracteres) y **RFC con homoclave** (13 caracteres).
2. Seleccione el **Código de Parentesco (`RN-01`)**:
   - `1 - Titular (Derechohabiente principal)`
   - `2 - Esposa o Cónyuge`
   - `3 - Hijos`
   - `4 - Padres`
   - `5 - Hermanos`
3. Seleccione la **Fecha de Nacimiento**, peso, talla, tipo de sangre, teléfono celular (para notificaciones SMS), dirección, padecimientos crónicos y alergias.
4. Haga clic en **`Registrar Paciente y Generar Cartilla`**.
5. El sistema calculará automáticamente la edad del paciente y le asignará su categoría de Cartilla Médica (`Menores de Edad/Infantes`, `Adolescentes`, `Adultos Jóvenes`, `Adultos de Mediana Edad` o `Adultos Mayores`), mostrando su folio en la tabla inferior.

#### B. Pestaña `2. Agendar y Reasignar Citas` (`CU-02`, `CU-03`, `CU-04`)
- **Para agendar una Cita de Medicina General (`CU-02`):**
  1. En **Tipo de Cita**, elija *"Consulta de Medicina General (09:00 a 16:00 L-V · Sin referencia)"*.
  2. Seleccione al paciente y al Médico General.
  3. Elija una fecha de **Lunes a Viernes**, una hora entre **09:00 y 15:45** y una duración de **15, 20 o 30 minutos**.
  4. Escriba el motivo de la consulta y presione **`Programar Cita y Enviar SMS al Paciente`**.
  5. Si el horario se empalma con otra cita del mismo médico o paciente, el sistema mostrará una alerta roja `ERR-04` impidiendo el traslape.
- **Para agendar una Cita de Especialidad (`CU-03`):**
  1. En **Tipo de Cita**, elija *"Consulta de Especialidad"*.
  2. El sistema mostrará un recuadro amarillo exigiendo seleccionar la **Solicitud de Referencia del Médico General (`RN-05`)**.
  3. Seleccione el folio de referencia pendiente (ej. `REF-2026-0001`), elija al Médico Especialista, la fecha (L-V) y una hora dentro del turno matutino (`09:00-14:00`) o vespertino (`15:00-20:00`).
  4. Presione **`Programar Cita y Enviar SMS al Paciente`**.
- **Para reasignar una cita por ausencia de un médico (`CU-04`):**
  1. En la tarjeta derecha *"Reasignación por Ausencia de Médico"*, seleccione la cita activa del doctor que faltó.
  2. Seleccione al **Nuevo Médico Disponible** en el área.
  3. Presione **`Ejecutar Reasignación y Enviar Link SMS`**. El paciente recibirá automáticamente en su bandeja un SMS con el enlace del Bot por si prefiere cambiar la fecha.

#### C. Pestaña `3. Admisión a Urgencias (Sin Cita)` (`CU-05`)
1. Cuando un paciente llega a Urgencias sin cita previa, seleccione su expediente en **Paciente que Ingresa a Urgencias**.
2. Capture sus **Padecimientos Crónicos**, el **Motivo de Urgencia**, el **Nombre y Teléfono del Familiar Responsable** y el **Triaje Inicial** (`Verde`, `Naranja` o `Rojo`).
3. Presione **`Registrar Ingreso a Urgencias y Canalizar a Médico`**. El sistema verificará que no se exceda el límite de 200 pacientes por turno y generará el folio `URG-2026-XXXX`.

#### D. Pestaña `4. Pagos y Facturación al Egreso` (`CU-06`)
1. Cuando el paciente concluye su consulta o recibe el alta médica, selecciónelo en **Paciente que Egresa** (su RFC se autocompletará).
2. Verifique el folio de su **Constancia de Situación Fiscal** y el **Método de Pago**.
3. Marque las casillas de los servicios devengados:
   - Consulta de Medicina General (`$500.00 MXN`)
   - Estancia en Urgencias (`$1,000.00 MXN`)
   - Consulta de Especialidad (`$1,500.00 MXN`)
   - Días de Hospitalización (`$200.00/día` + cálculo automático de honorarios médicos por cada ciclo de 3 días).
4. Presione **`Liquidar Cuenta y Generar Factura CFDI`**.
5. En la tabla derecha, haga clic en **`Ver Factura CFDI`** para abrir el comprobante fiscal listo para imprimir o guardar como PDF.

---

### 2.3 Guía de Uso para el Rol Médico General (`ACT-03`) (`MAN-USR-03`)
Al hacer clic en **`Médico General (ACT-03)`**:
1. En la esquina superior derecha, seleccione qué **Médico en Turno** está utilizando el consultorio (ej. *Dr. Alejandro Ramírez Mendoza* o *Dra. Sofía Castellanos Vega*). Conforme a la regla de privacidad `RN-07`, solo verá las citas y expedientes de sus propios pacientes asignados.

#### A. Pestaña `1. Agenda del Día y Atención de Consulta` (`CU-07` y `CU-08`)
1. En la tabla *"Mis Citas Asignadas del Día"*, presione el botón **`Atender`** junto a la cita programada.
2. Capture los datos clínicos: **Peso actual (kg)**, **Talla actual (cm)**, **Presión Arterial**, **Temperatura**, **Síntomas subjetivos**, **Exploración física**, **Diagnóstico Clínico (CIE-10)** y **Plan de Tratamiento**.
3. **Si el paciente requiere ser enviado a un Especialista (`CU-08`):**
   - Marque la casilla **`¿Referir paciente a Consulta de Especialidad?`**.
   - Elija una de las **22 especialidades médicas** disponibles, seleccione la prioridad (`Normal`, `Alta` o `Urgente`) y escriba el motivo de envío.
4. Presione **`Guardar Consulta en Expediente y Actualizar Cartilla`**. El sistema guardará la nota clínica, actualizará el peso y la talla en la Cartilla Médica del paciente y, si marcó referencia, enviará la orden `REF-2026-XXXX` a Recepción.

#### B. Pestaña `2. Emitir Receta Médica NOM-024-SSA3-2012` (`CU-09`)
1. Seleccione la **Consulta Médica Atendida**, la **Fecha de Expedición** y la **Fecha Efectiva de Surtimiento en Farmacia**.
2. Seleccione el **Medicamento del Inventario de Farmacia**:
   - Si elige un medicamento de `[DISTRIBUCIÓN GENERAL]` (incluyendo antibióticos como Amoxicilina), la receta se emitirá correctamente.
   - Si intenta elegir un medicamento `[CONTROLADO - SOLO ESPECIALISTA]` (como *Sulfato de Morfina* o *Clonazepam*), el sistema bloqueará la operación con la alerta **`ERR-06 (RN-08)`**, demostrando que solo los Médicos Especialistas pueden prescribir fármacos controlados.
3. Capture dosis, frecuencia, duración e instrucciones y presione **`Firmar y Expedir Receta NOM-024-SSA3-2012`**.
4. En la tabla derecha, haga clic en **`Ver Receta NOM-024`** para abrir el formato oficial con todos los datos exigidos por la norma **NOM-024-SSA3-2012**, firma digital, fecha de vencimiento a 72 horas y botón **`Imprimir / Guardar PDF`**.

#### C. Pestaña `3. Mis Consultas, Expedientes y Vacunación`
- Permite registrar nuevas vacunas aplicadas en la Cartilla Médica del paciente y revisar las notas clínicas históricas de los pacientes atendidos por el médico en turno.

---

### 2.4 Guía de Uso para el Rol Paciente (`ACT-01`) (`MAN-USR-04`)
Al hacer clic en **`Portal Paciente (ACT-01)`**:
1. En el selector superior **Paciente Activo**, elija cualquiera de los pacientes registrados (por ejemplo, puede alternar entre un titular de 45 años, su esposa de 34 años, su hijo infante de 8 años, su hija adolescente de 15 años o su padre adulto mayor de 70 años para observar cómo cambia automáticamente la categoría de la Cartilla Médica).
2. **Cartilla Médica Digital (`CU-10`):** Muestra la insignia automática de grupo etario, el código de parentesco (`1` a `5`), CURP, RFC, peso, talla, tipo de sangre, padecimientos crónicos, alergias, **Esquema de Vacunación** e **Historial de Citas** (manteniendo oculto el expediente clínico de notas médicas conforme a `RN-07`).
3. **Bandeja de Notificaciones SMS / WhatsApp y Bot de Reprogramación:**
   - En la tarjeta izquierda se visualizan todos los mensajes SMS enviados al teléfono del paciente.
   - En la tarjeta derecha (**Autogestión de Cita vía Link Bot SMS**), el paciente puede seleccionar su cita reasignada, elegir una nueva fecha hábil (Lunes a Viernes) y nueva hora, y presionar **`Confirmar Cambio de Fecha vía Bot SMS`**.
