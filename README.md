# Sistema de Gestión Hospitalaria — Complejo Hospitalario Privado ESCOM
## Módulo de Admisión y Consulta General (Equipo 1)

Proyecto Final de la unidad de aprendizaje **Análisis y Diseño de Sistemas (ADS)**.  
Este repositorio contiene tanto el **Sistema Web funcional** (Página Principal + Portal de Admisión y Consulta General con Node.js y SQLite normalizado en 3FN) como la **documentación completa de entrega** (Documento de Requerimientos con diagramas UML, Documento de Pruebas, Manual de Usuario/Instalación, Presentación interactiva y Guion para video de 20+ minutos).

---

## 1. Actores y Alcance del Módulo

El sistema del **Complejo Hospitalario Privado ESCOM** contempla 16 actores globales divididos en 6 equipos. Al **Equipo 1 (Admisión y Consulta General)** le corresponden exclusivamente:

| ID Actor | Rol | Funciones Principales en el Sistema |
| :--- | :--- | :--- |
| **`ACT-02`** | **Recepcionista** | Alta de pacientes (CURP, RFC con homoclave y código de parentesco `1..5`), asignación automática de Cartilla Médica por edad, programación de citas de Medicina General (`09:00-16:00` L-V, sin traslapes ni fechas pasadas), citas de Especialidad condicionadas a Referencia previa, reasignación por ausencia médica con envío de enlace Bot SMS, admisión inicial a Urgencias (sin cita, máx. 200/turno) y liquidación/facturación CFDI al egreso. |
| **`ACT-03`** | **Médico General** | Agenda diaria filtrada por privacidad (`RN-07`: solo visualiza sus propios pacientes asignados), atención de consulta con signos vitales, actualización automática de peso/talla en Cartilla Médica, registro de vacunas, generación de Solicitudes de Referencia hacia 22 especialidades y expedición de Recetas Electrónicas conforme a la norma **NOM-024-SSA3-2012** (bloqueo de medicamentos controlados y vigencia de 72 horas naturales). |
| **`ACT-01`** | **Paciente** | Consulta de Cartilla Médica Digital con clasificación etaria automática, esquema de vacunación, historial de citas (con bloqueo de lectura sobre notas clínicas internas por `RN-07`), bandeja de notificaciones SMS/WhatsApp y autogestión de reprogramación mediante el Bot SMS (`?reprogramar=TOK-XXXX`). |

---

## 2. Estructura del Repositorio (Dónde encontrar cada cosa)

```text
ProyectoFinal/
├── README.md                                  # Este archivo de guía, arquitectura e instrucciones
├── .gitignore                                 # Exclusiones de Git (.DS_Store, logs/, *.db temporales)
├── Entrevista Requerimientos.md               # Transcripción original de la entrevista con el profesor
├── Especificaciones del Proyecto de Análisi.md# Rúbrica y lineamientos oficiales de entrega
├── Proyecto Gestion Hospitalaria.md           # Notas base de levantamiento de requerimientos
│
├── sistema-hospitalario/                      # CÓDIGO FUENTE DEL SISTEMA FINAL
│   ├── package.json                           # Metadatos y scripts (start, local, logs, remote, test)
│   ├── server.js                              # Backend Node.js + API REST + SQLite + QR + Túnel SSH
│   ├── test-suite.js                          # Suite automatizada de 21 pruebas funcionales y de seguridad
│   ├── iniciar-remoto.sh                      # Script auxiliar para limpiar puerto 3000 y arrancar server.js
│   ├── database/
│   │   └── schema.sql                         # Esquema DDL SQLite normalizado en 3FN (16 tablas)
│   └── public/                                # Interfaz Web Responsiva (HTML5 + CSS3 + JS)
│       ├── hospital_admision.html             # Página Principal + Portales de Recepcionista, Médico y Paciente
│       ├── hospital_estilos.css               # Estilos responsivos (desktop/móvil) y reglas de impresión
│       └── hospital_admision.js               # Lógica de cliente, validaciones, modales NOM-024 y Factura CFDI
│
└── entregables/                               # DOCUMENTACIÓN OFICIAL DE ENTREGA (.md, .html, .docx)
    ├── 01_Documento_de_Requerimientos.*       # Capítulos 1 al 5 (RF, RNF, RT, RN, CU, Mockups, UML, 3FN)
    ├── 02_Documento_de_Pruebas.*              # Matriz y 20 casos de prueba trazados a Criterios de Aceptación
    ├── 03_Manual_de_Usuario_e_Instalacion.*   # Manual técnico de instalación y guía paso a paso por rol
    ├── 04_Presentacion_y_Guion_Video_20min.*  # Estructura de exposición y guion cronometrado (22 min)
    └── 05_Presentacion_Interactiva_Slidedeck.html # Presentación de diapositivas navegable en navegador
```

---

## 3. ¿Qué hace cada archivo de código?

### Backend y Base de Datos (`sistema-hospitalario/`)

| Archivo | Qué hace exactamente |
| :--- | :--- |
| **`server.js`** | Servidor HTTP nativo (`node:http`) sin dependencias externas. Inicializa automáticamente `database/hospital.db` ejecutando `schema.sql` y cargando los datos semilla (22 especialidades, médicos generales y especialistas, medicamentos libres y controlados, familia de 5 pacientes cubriendo las 5 edades de cartilla, vacunas, cita atendida, receta NOM-024 y factura). Expone la API REST, comprime respuestas con `gzip` (`node:zlib`), guarda logs de accesos en `logs/accesos.log`, valida todas las reglas de negocio (`RN-01` a `RN-12` y bloqueo de fechas/horas pasadas), genera enlaces dinámicos según el host/túnel, dibuja el Código QR en terminal (`renderQrEnConsola`) y levanta el túnel remoto SSH (`localhost.run`) en segundo plano. |
| **`database/schema.sql`** | Define las **16 tablas normalizadas en Tercera Forma Normal (3FN)** con llaves foráneas activas (`PRAGMA foreign_keys = ON`) y restricciones `CHECK`: `cat_parentesco`, `cat_categoria_cartilla`, `cat_especialidades`, `medicos`, `pacientes`, `cartilla_vacunas`, `citas`, `consultas_medicas`, `referencias_especialidad`, `cat_medicamentos`, `recetas_medicas`, `receta_detalles`, `admisiones_urgencias`, `notificaciones_sms`, `facturas` y `factura_conceptos`. |
| **`test-suite.js`** | Ejecuta 21 pruebas automatizadas directas sobre `handleApi` en `server.js` verificando cada Caso de Prueba (`CP-01` a `CP-20` + `CP-05B` para rechazo de fechas pasadas) conforme a los criterios de aceptación. |
| **`package.json`** | Define los atajos `npm start`, `npm run local`, `npm run logs`, `npm run remote` y `npm test`. |
| **`iniciar-remoto.sh`** | Libera cualquier proceso previo que haya quedado ocupando el puerto `3000` y ejecuta `node server.js`. |

#### Endpoints de la API REST en `server.js`
- `GET /api/bootstrap` — Carga unificada en 1 sola petición (catálogos, pacientes, citas, referencias, urgencias, facturas y recetas) optimizada para móviles y túneles.
- `GET /api/catalogos` — Catálogos institucionales, tarifas, parentescos, categorías de cartilla, especialidades y KPIs.
- `GET / POST /api/pacientes` — Padrón de pacientes y registro con validación de CURP/RFC y cálculo automático de categoría de Cartilla Médica.
- `GET /api/pacientes/:id/cartilla?rol=PACIENTE|MEDICO_GENERAL` — Cartilla Médica Digital, vacunas e historial de citas (oculta `expediente_clinico` cuando `rol=PACIENTE`).
- `POST /api/pacientes/:id/vacunas` — Registro de nuevas vacunas en la cartilla.
- `GET / POST /api/citas` — Agenda de citas de Medicina General y Especialidad (valida fecha/hora no pasada, días L-V, horario de turno, duración 15-30 min, anti-solapamiento y referencia previa para especialidad).
- `POST /api/citas/reasignar` — Reasignación por ausencia médica y despacho automático de SMS con enlace Bot dinámico.
- `POST /api/citas/reprogramar-bot` — Autogestión de cambio de fecha/hora por el paciente (valida fecha/hora no pasada y L-V).
- `GET / POST /api/urgencias` — Registro inicial de admisión a urgencias sin cita (máx. 200 por turno).
- `GET / POST /api/consultas` — Notas clínicas filtradas por médico asignado, actualización de peso/talla en cartilla y emisión de Referencias a Especialidad.
- `GET /api/referencias` — Listado de solicitudes de referencia pendientes para Recepción.
- `GET / POST /api/recetas` — Emisión de recetas NOM-024-SSA3-2012 (bloquea fármacos controlados a médicos generales y calcula vencimiento de 72 horas naturales).
- `GET / POST /api/facturas` — Liquidación al egreso con cálculo de estancia (`$200/día`) + ciclos de 3 días de honorarios médicos e IVA.
- `GET /api/logs` — Consulta los últimos registros de `logs/accesos.log` en JSON (o descarga el archivo completo con `?download=1`).

---

### Frontend Web (`sistema-hospitalario/public/`)

| Archivo | Qué hace exactamente |
| :--- | :--- |
| **`hospital_admision.html`** | Estructura la **Página Principal del Complejo Hospitalario Privado ESCOM** (KPIs, tarjetas de acceso por actor, tabla de tarifas oficiales, tabla de clasificación etaria y catálogo de 22 especialidades) y las vistas de **Recepcionista (`ACT-02`)**, **Médico General (`ACT-03`)** y **Portal Paciente (`ACT-01`)**, además del modal imprimible para Receta NOM-024 y Factura CFDI. |
| **`hospital_estilos.css`** | Diseño responsivo para computadora, tablet y celular (cuadrícula adaptativa, tablas con scroll táctil, prevención de desbordamientos) y reglas `@media print` que ocultan la página trasera al imprimir para que salga **únicamente la Factura CFDI o la Receta NOM-024 pura**. |
| **`hospital_admision.js`** | Consume la API REST, gestiona las vistas y formularios de los 3 actores, bloquea fechas pasadas en los campos de calendario (`inicializarFechasMinimas()`), detecta enlaces `?reprogramar=TOK-XXXX` del Bot SMS al abrir la página y construye las vistas imprimibles de la Receta NOM-024 y Factura CFDI. |

---

## 4. Guía de Entregables (`entregables/`)

| Archivo | Contenido |
| :--- | :--- |
| **`01_Documento_de_Requerimientos`** (`.md` / `.html` / `.docx`) | Portada, índices, Cap. 1 (Introducción, Problemática, Propuesta, Estado del Arte, Alcance), Cap. 2 (Descripción, Objetivos, Metodología, 24 términos del negocio), Cap. 3 (Técnicas, 16 Actores, `RF-01..16`, `RNF-01..08`, `RT-01..07`, 12 Fichas de Reglas de Negocio con 3 ejemplos positivos y 3 negativos, `MSG` y `ERR`), Cap. 4 (Diagramas de Casos de Uso por actor, Especificación `CU-01..10` con Mockups), Cap. 5 (`DS-01..10`, `DA-01..10`, `DC-01`, `DBD-01` en 3FN) y Anexos. *(La versión `.html` renderiza todos los diagramas UML Mermaid e incluye botón para exportar a PDF).* |
| **`02_Documento_de_Pruebas`** (`.md` / `.html` / `.docx`) | Matriz de trazabilidad y especificación de los 20 casos de prueba (`CP-01` a `CP-20`) alineados directamente con los Criterios de Aceptación de los casos de uso. |
| **`03_Manual_de_Usuario_e_Instalacion`** (`.md` / `.html` / `.docx`) | Requisitos, instalación, reinicio limpio de la base de datos, configuración de acceso remoto y guía paso a paso por cada rol. |
| **`04_Presentacion_y_Guion_Video_20min`** (`.md` / `.html` / `.docx`) | Contenido de diapositivas y guion cronometrado minuto a minuto (22 minutos en 5 bloques) para grabar el video demostrativo exigido (mínimo 20 min). |
| **`05_Presentacion_Interactiva_Slidedeck.html`** | Presentación interactiva de 10 diapositivas para exponer en clase (navegable con `←` / `→` o botones). |

---

## 5. Instrucciones de Instalación y Ejecución

### Requisitos previos
- **Node.js v22.5 o superior** (verificado en **Node.js v26.3.0**).  
  No requiere ejecutar `npm install` ni instalar servidores externos: utiliza módulos nativos (`node:http`, `node:sqlite`, `node:zlib`).
- **Cliente `ssh`** (incluido por defecto en macOS/Linux/Windows 10+) si se desea generar la URL pública remota automáticamente.

### A. Iniciar el sistema (Local + Mismo Wi-Fi + URL Remota con Código QR)
```bash
cd sistema-hospitalario
node server.js
```
Al iniciar mostrará en consola:
- **En esta computadora:** `http://localhost:3000`
- **En otro dispositivo del mismo Wi-Fi:** `http://<tu-IP-local>:3000`
- **En otro dispositivo desde otra red Wi-Fi / datos móviles:** la URL pública (`https://xxxxx.lhr.life`) y **su Código QR** para escanear directamente con el celular.

### B. Iniciar únicamente en modo local/offline (sin túnel SSH)
```bash
cd sistema-hospitalario
node server.js --local
```
*(También disponible como `npm run local`).*

### C. Ver logs de accesos en vivo (en otra terminal)
Todas las peticiones HTTP quedan registradas silenciosamente en `sistema-hospitalario/logs/accesos.log`. Para verlas en tiempo real desde otra terminal:
```bash
cd sistema-hospitalario
tail -f logs/accesos.log
```
*(O `npm run logs`, o bien desde el navegador en `http://localhost:3000/api/logs`).*

### D. Apagar el sistema por completo
En la terminal donde iniciaste `node server.js`, presiona **`Control + C`**.  
El servidor cerrará automáticamente el túnel SSH en segundo plano, todas las conexiones HTTP activas, la base de datos SQLite y liberará el puerto `3000`.  
*(Si quedara algún proceso huérfano, ejecutar `pkill -f "node server.js"`).*

### E. Ejecutar la suite de pruebas automatizadas
```bash
cd sistema-hospitalario
node test-suite.js
```
*(o `npm test`)*. Verifica los **21 casos de prueba** funcionales, de reglas de negocio, privacidad y normatividad NOM-024-SSA3-2012.

### F. Restaurar la base de datos semilla de fábrica
```bash
cd sistema-hospitalario
rm -f database/hospital.db
node server.js --local
```
Al no encontrar `hospital.db`, `server.js` reconstruye automáticamente las 16 tablas desde `database/schema.sql` e inserta los datos iniciales de demostración.

---

## 6. Subir futuros cambios a GitHub

```bash
git add .
git commit -m "Descripción breve del cambio"
git push
```
