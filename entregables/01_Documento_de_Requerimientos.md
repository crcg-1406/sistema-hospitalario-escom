# DOCUMENTO DE REQUERIMIENTOS DEL SISTEMA
## SISTEMA DE GESTIÓN HOSPITALARIA — MÓDULO DE ADMISIÓN Y CONSULTA GENERAL

---

### PORTADA

| Campo | Detalle Institucional |
| :--- | :--- |
| **Unidad de Aprendizaje** | Análisis y Diseño de Sistemas (ADS) |
| **Proyecto Final** | Sistema Integral de Gestión Hospitalaria — Complejo Hospitalario Privado ESCOM |
| **Módulo Asignado** | **Equipo 1: Admisión y Consulta General** |
| **Actores Asignados al Módulo** | `ACT-01` Paciente · `ACT-02` Recepcionista · `ACT-03` Médico General |
| **Versión del Documento** | `DOC-REQ-V1.0` |
| **Fecha de Entrega** | 07 al 11 de Diciembre (Horario de Clase) |
| **Normativa Aplicada** | NOM-024-SSA3-2012 (Sistemas de Registro Electrónico para la Salud y Receta Médica) y NOM-004-SSA3-2012 (Expediente Clínico) |

---

### ÍNDICE GENERAL

1. **Portada, Índice y Tablas de Contenido**
2. **Capítulo 1: Introducción**
   - 1.1 Introducción (`SEC-1.1`)
   - 1.2 Problemática (`SEC-1.2`)
   - 1.3 Propuesta de Solución (`SEC-1.3`)
   - 1.4 Estado del Arte (`SEC-1.4`)
   - 1.5 Alcance (`SEC-1.5`)
3. **Capítulo 2: Descripción General del Proyecto**
   - 2.1 Descripción del Sistema (`SEC-2.1`)
   - 2.2 Objetivo General y Objetivos Específicos (`SEC-2.2`)
   - 2.3 Metodología de Desarrollo (`SEC-2.3`)
   - 2.4 Terminología del Negocio (`SEC-2.4`)
4. **Capítulo 3: Análisis de Requerimientos**
   - 3.1 Técnicas para la Toma de Requerimientos (`SEC-3.1`)
   - 3.2 Actores Involucrados (`SEC-3.2`)
   - 3.3 Requerimientos Funcionales (`SEC-3.3`)
   - 3.4 Requerimientos No Funcionales (`SEC-3.4`)
   - 3.5 Requerimientos Técnicos (`SEC-3.5`)
   - 3.6 Reglas de Negocio (`SEC-3.6`)
   - 3.7 Tabla de Mensajes (`SEC-3.7`)
   - 3.8 Tabla de Errores (`SEC-3.8`)
5. **Capítulo 4: Modelado de Casos de Uso**
   - 4.1 Diagramas de Casos de Uso por Actor (`SEC-4.1`)
   - 4.2 Especificación Detallada de Casos de Uso (`CU-01` a `CU-10`) (`SEC-4.2`)
6. **Capítulo 5: Modelado UML y Base de Datos**
   - 5.1 Diagramas de Secuencia (`DS-01` a `DS-10`) (`SEC-5.1`)
   - 5.2 Diagramas de Actividades (`DA-01` a `DA-10`) (`SEC-5.2`)
   - 5.3 Diagrama de Clases del Sistema (`DC-01`) (`SEC-5.3`)
   - 5.4 Diagrama de Base de Datos Normalizado en 3FN (`DBD-01`) (`SEC-5.4`)
7. **Anexos**
   - Anexo A: Glosario Técnico (`ANX-A`)
   - Anexo B: Referencias Bibliográficas y Normativas (`ANX-B`)

---

### TABLAS DE CONTENIDO (DIAGRAMAS, IMÁGENES / MOCKUPS Y TABLAS)

#### A. Índice de Diagramas
| ID Diagrama | Título del Diagrama | Capítulo / Sección |
| :--- | :--- | :--- |
| `DCU-01` | Diagrama de Casos de Uso del Actor Recepcionista (`ACT-02`) | Cap. 4.1 |
| `DCU-02` | Diagrama de Casos de Uso del Actor Médico General (`ACT-03`) | Cap. 4.1 |
| `DCU-03` | Diagrama de Casos de Uso del Actor Paciente (`ACT-01`) | Cap. 4.1 |
| `DS-01` | Diagrama de Secuencia — `CU-01` Registrar Paciente y Asignar Cartilla | Cap. 5.1 |
| `DS-02` | Diagrama de Secuencia — `CU-02` Agendar Cita de Medicina General | Cap. 5.1 |
| `DS-03` | Diagrama de Secuencia — `CU-03` Agendar Cita de Especialidad con Referencia | Cap. 5.1 |
| `DS-04` | Diagrama de Secuencia — `CU-04` Reasignar Cita por Ausencia Médica y Notificar SMS | Cap. 5.1 |
| `DS-05` | Diagrama de Secuencia — `CU-05` Registrar Admisión Inicial a Urgencias | Cap. 5.1 |
| `DS-06` | Diagrama de Secuencia — `CU-06` Liquidar Cuenta y Emitir Factura al Egreso | Cap. 5.1 |
| `DS-07` | Diagrama de Secuencia — `CU-07` Atender Consulta General y Actualizar Cartilla | Cap. 5.1 |
| `DS-08` | Diagrama de Secuencia — `CU-08` Generar Solicitud de Referencia a Especialidad | Cap. 5.1 |
| `DS-09` | Diagrama de Secuencia — `CU-09` Expedir Receta Médica NOM-024-SSA3-2012 | Cap. 5.1 |
| `DS-10` | Diagrama de Secuencia — `CU-10` Consultar Cartilla, Historial y Reprogramar por Bot SMS | Cap. 5.1 |
| `DA-01` a `DA-10` | Diagramas de Actividades por cada Caso de Uso (`CU-01` a `CU-10`) | Cap. 5.2 |
| `DC-01` | Diagrama de Clases del Módulo de Admisión y Consulta General | Cap. 5.3 |
| `DBD-01` | Diagrama Entidad-Relación de Base de Datos Normalizado (3FN) | Cap. 5.4 |

#### B. Índice de Imágenes y Mockups
| ID Mockup | Título del Mockup / Interfaz Visual | Caso de Uso Asociado |
| :--- | :--- | :--- |
| `MOCK-00` | Mockup de la Página Principal Institucional del Complejo Hospitalario | Vista Principal |
| `MOCK-01` | Mockup de Alta de Paciente, CURP/RFC y Código de Parentesco (1 a 5) | `CU-01` |
| `MOCK-02` | Mockup de Agenda de Cita de Medicina General (09:00-16:00 L-V) | `CU-02` |
| `MOCK-03` | Mockup de Programación de Cita de Especialidad Vinculada a Referencia | `CU-03` |
| `MOCK-04` | Mockup de Reasignación de Médico Ausente y Despacho de Link Bot SMS | `CU-04` |
| `MOCK-05` | Mockup de Registro de Admisión a Urgencias sin Cita en Recepción | `CU-05` |
| `MOCK-06` | Mockup de Caja, Desglose de Honorarios/Estancia y Factura CFDI al Egreso | `CU-06` |
| `MOCK-07` | Mockup de Consultorio de Medicina General y Nota Clínica del Expediente | `CU-07` |
| `MOCK-08` | Mockup de Orden de Referencia a Especialidad (Catálogo de 22 Especialidades) | `CU-08` |
| `MOCK-09` | Mockup de Receta Médica Oficial conforme a la Norma NOM-024-SSA3-2012 | `CU-09` |
| `MOCK-10` | Mockup de Cartilla Médica Digital del Paciente y Autogestión vía Bot SMS | `CU-10` |

#### C. Índice de Tablas
| ID Tabla | Título de la Tabla | Capítulo / Sección |
| :--- | :--- | :--- |
| `TAB-01` | Etapas y Entregables de la Metodología de Desarrollo | Cap. 2.3 |
| `TAB-02` | Terminología del Negocio Hospitalario (`TRM-01` a `TRM-24`) | Cap. 2.4 |
| `TAB-03` | Actores Involucrados en el Ecosistema Hospitalario (`ACT-01` a `ACT-16`) | Cap. 3.2 |
| `TAB-04` | Requerimientos Funcionales del Módulo (`RF-01` a `RF-16`) | Cap. 3.3 |
| `TAB-05` | Requerimientos No Funcionales (`RNF-01` a `RNF-08`) | Cap. 3.4 |
| `TAB-06` | Requerimientos Técnicos (`RT-01` a `RT-07`) | Cap. 3.5 |
| `TAB-07` | Fichas de Reglas de Negocio (`RN-01` a `RN-12`) | Cap. 3.6 |
| `TAB-08` | Catálogo de Mensajes del Sistema (`MSG-01` a `MSG-12`) | Cap. 3.7 |
| `TAB-09` | Catálogo de Errores del Sistema (`ERR-01` a `ERR-10`) | Cap. 3.8 |

---

## CAPÍTULO 1: INTRODUCCIÓN

### 1.1 Introducción (`SEC-1.1`)
La gestión hospitalaria moderna en un complejo médico privado exige la integración precisa entre la recepción administrativa de pacientes, el control de agendas clínicas, la atención de consulta médica general, la prescripción normativa de fármacos y la derivación oportuna hacia especialidades médicas o servicios de urgencias. El área de **Admisión y Consulta General** constituye la puerta de entrada principal del paciente al hospital: allí se formaliza su registro único mediante CURP y RFC con homoclave, se estructura su grupo familiar a través de códigos de parentesco (`1` a `5`), se clasifica automáticamente su Cartilla Médica conforme a su etapa de vida y se coordina el flujo de citas y cobros al egreso.

El presente Documento de Requerimientos especifica de manera integral el análisis, diseño y modelado UML del **Módulo de Admisión y Consulta General (Equipo 1)** para el *Complejo Hospitalario Privado ESCOM*, asegurando trazabilidad total mediante identificadores únicos para cada actor, requerimiento, regla de negocio, mensaje, error, caso de uso, diagrama y prueba.

### 1.2 Problemática (`SEC-1.2`)
Actualmente, los complejos hospitalarios que carecen de un sistema automatizado en el área de admisión y consulta general enfrentan las siguientes problemáticas críticas:
1. **`PROB-01` Duplicidad e inconsistencia en la identificación de pacientes y dependientes:** El registro manual sin validación de CURP, RFC con homoclave y código de parentesco (`1: Titular`, `2: Cónyuge`, `3: Hijos`, `4: Padres`, `5: Hermanos`) provoca expedientes fragmentados y errores al identificar beneficiarios.
2. **`PROB-02` Desactualización de la Cartilla Médica por grupo etario:** La transición del paciente entre etapas clínicas (infantes menores de 12 años, adolescentes de 12 a 17, adultos jóvenes de 18 a 39, adultos de mediana edad de 40 a 64 y adultos mayores de 65 o más) no se refleja automáticamente, afectando el seguimiento de vacunas, somatometría (peso y talla) y padecimientos crónicos.
3. **`PROB-03` Solapamiento de citas e incumplimiento de reglas de derivación a especialidad:** La programación sin control de horarios permite citas empalmadas, agendamiento fuera de la jornada de medicina general (09:00 a 16:00 hrs L-V) o la asignación indebida de consultas de especialidad en recepción sin contar con la solicitud previa de referencia de un Médico General.
4. **`PROB-04` Incumplimiento normativo en recetas médicas y prescripción no autorizada:** La emisión de recetas sin apego a la norma **NOM-024-SSA3-2012** omite datos obligatorios (cédula, institución de egreso, fecha de expedición vs. fecha de surtimiento, vigencia de 72 horas) o permite que médicos generales prescriban medicamentos controlados (psicotrópicos, opioides, oncológicos) reservados exclusivamente para médicos especialistas.
5. **`PROB-05` Vulneración de la privacidad del expediente clínico y descontrol en reasignaciones y facturación:** La falta de control de acceso por rol expone notas médicas confidenciales a actores no autorizados, dificulta la notificación por SMS/WhatsApp ante la inasistencia de un médico y retrasa el cálculo de honorarios y facturación al egreso del paciente.

### 1.3 Propuesta de Solución (`SEC-1.3`)
Se propone el desarrollo e implementación de una **Aplicación Web de Gestión Hospitalaria enfocada en Admisión y Consulta General**, construida sobre una arquitectura cliente-servidor ligera y eficaz (**Node.js + API REST + Base de Datos Relacional SQLite en 3FN + Interfaz Web Responsiva HTML5/CSS3/JS**). La solución comprende:
- **Página Principal Institucional del Complejo Hospitalario:** Portal informativo con indicadores en tiempo real, horarios oficiales, catálogo de 22 especialidades médicas, tarifas vigentes, reglas de clasificación automática de cartilla y acceso directo a los portales de los tres actores del módulo.
- **Módulo para Recepcionista (`ACT-02`):** Alta de pacientes con validación de CURP/RFC y código de parentesco (1 al 5), programación de citas de medicina general (15 a 30 min, sin solapamientos, L-V 09:00-16:00), agendamiento de citas de especialidad vinculadas obligatoriamente a una orden de referencia del Médico General, admisión rápida a urgencias sin cita (controlando el límite de 200 pacientes por turno), reasignación de citas por falta de médico con envío de notificación SMS/Bot y emisión de facturas CFDI al egreso.
- **Módulo para Médico General (`ACT-03`):** Consulta de agenda diaria con filtro estricto de privacidad (solo visualiza el expediente de sus propios pacientes asignados), captura de signos vitales, peso, talla, exploración física, diagnóstico y plan terapéutico, actualización automática de la Cartilla Médica, generación de solicitudes de referencia hacia cualquiera de las 22 especialidades y expedición de recetas electrónicas bajo la norma **NOM-024-SSA3-2012** con bloqueo de medicamentos controlados y cálculo automático de vigencia de 72 horas naturales.
- **Módulo para Paciente (`ACT-01`):** Visualización de su Cartilla Médica Digital con actualización automática de categoría por edad, esquema de vacunación, historial de citas (con restricción de lectura sobre las notas clínicas internas del expediente) y bandeja de notificaciones SMS/WhatsApp con enlace (Bot) de autogestión para reprogramar citas reasignadas.

### 1.4 Estado del Arte (`SEC-1.4`)
Los Sistemas de Información Hospitalaria (*HIS, Hospital Information Systems*) y los Sistemas de Registro Electrónico para la Salud (*SRES*) han evolucionado hacia plataformas web modulares regidas por estándares de interoperabilidad y normativas sanitarias nacionales:
- **Norma Oficial Mexicana NOM-024-SSA3-2012:** Establece los objetivos funcionales y funcionalidades que deberán observar los productos de Sistemas de Registro Electrónico para la Salud, incluyendo la estructura obligatoria de la receta médica electrónica, autenticación del profesional de la salud, firma electrónica y confidencialidad por rol.
- ** Plataformas HIS comerciales y de código abierto (OpenMRS, GNU Health, Medesk):** Demuestran que la separación clara entre el flujo administrativo de recepción (admisión, agenda, caja/facturación) y el acto clínico en consultorio (nota médica, somatometría, receta y referencia) reduce tiempos de espera en más de un 40% y elimina errores de transcripción farmacéutica.

### 1.5 Alcance (`SEC-1.5`)
El alcance del sistema desarrollado por el **Equipo 1** abarca de manera completa y funcional la **Página Principal del Complejo Hospitalario** y el **Módulo de Admisión y Consulta General**, cubriendo todas las operaciones de sus tres actores asignados:
- **Incluido en el alcance (`ALC-IN`):**
  1. Registro y actualización de pacientes con CURP, RFC con homoclave y código numérico de parentesco (`1` a `5`).
  2. Cartilla Médica Digital con clasificación automática en 5 etapas de vida por edad (`<12`, `12-17`, `18-39`, `40-64`, `>=65`), registro de vacunas, peso, talla y padecimientos.
  3. Agendamiento de citas de Medicina General (L-V 09:00 a 16:00 hrs, 15 a 30 min, validación anti-solapamiento).
  4. Emisión de Solicitudes de Referencia por el Médico General hacia un catálogo de 22 Especialidades Médicas y agendamiento de la cita de especialidad correspondiente por Recepción.
  5. Reasignación de citas por ausencia médica con notificación vía SMS/WhatsApp y enlace interactivo (Bot) para reprogramación por el paciente.
  6. Registro administrativo de Admisión Inicial a Urgencias en Recepción (sin cita previa, validando límite de 200 pacientes por turno).
  7. Atención de Consulta de Medicina General, llenado de expediente clínico con privacidad por médico asignado y expedición de Receta Médica bajo la norma **NOM-024-SSA3-2012** (restringida a medicamentos de distribución libre/general y vigencia de 72 horas).
  8. Gestión de cargos, pagos y facturación digital al egreso del paciente en Recepción ($500 consulta general, $1,000 urgencias, $1,200-$2,000 especialidad, $200/día hospitalización + ciclo de 3 días de honorarios médicos, y medicamentos con margen del 15%-20%).
- **Excluido del alcance del módulo (`ALC-OUT`):**
  1. Protocolos por fallecimiento de pacientes (explícitamente fuera del sistema por instrucción del cliente).
  2. Integración con compañías aseguradoras externas (explícitamente fuera del sistema).
  3. Estudios de imagenología externa (tomografías y resonancias magnéticas).
  4. Operación interna de quirófanos, anestesiología, procesamiento interno de muestras de laboratorio y administración académica de residentes, los cuales corresponden a los módulos de los Equipos 2 al 6.

---

## CAPÍTULO 2: DESCRIPCIÓN GENERAL DEL PROYECTO

### 2.1 Descripción del Sistema (`SEC-2.1`)
El sistema del *Complejo Hospitalario Privado ESCOM — Módulo de Admisión y Consulta General* es una aplicación web transaccional que articula el ciclo completo de atención ambulatoria y admisión hospitalaria. Cuando un paciente acude al complejo por primera vez, el **Recepcionista (`ACT-02`)** captura su información demográfica, CURP, RFC con homoclave y parentesco respecto al titular, generando automáticamente su expediente y su **Cartilla Médica Digital**, cuya categoría evoluciona dinámicamente conforme a la edad del paciente.

Para recibir atención médica, el Recepcionista programa citas de Medicina General dentro del turno único de 09:00 a 16:00 horas (Lunes a Viernes) o registra admisiones directas a Urgencias sin cita previa. Durante la consulta, el **Médico General (`ACT-03`)** revisa su agenda del día, accede únicamente al historial clínico de sus pacientes asignados, registra signos vitales y somatometría (actualizando automáticamente la cartilla), emite recetas médicas apegadas a la norma **NOM-024-SSA3-2012** (con bloqueo automático de fármacos controlados y vigencia de 72 horas) y, cuando el cuadro clínico lo amerita, genera una solicitud de referencia hacia alguna de las 22 especialidades del hospital para que Recepción programe la cita especializada. Finalmente, el **Paciente (`ACT-01`)** puede consultar su cartilla médica, vacunas, historial de citas y notificaciones SMS, mientras que al egreso se liquida la cuenta en Recepción emitiendo la factura fiscal correspondiente.

### 2.2 Objetivo General y Objetivos Específicos (`SEC-2.2`)

- **`OBJ-G01` Objetivo General:**
  Desarrollar e implementar el Sistema Web de Gestión Hospitalaria para el área de **Admisión y Consulta General**, automatizando el registro de pacientes y su Cartilla Médica dinámica, la programación y reasignación de citas médicas, la atención clínica de consulta general, la emisión normativa de recetas bajo la **NOM-024-SSA3-2012**, la referencia hacia especialidades médicas y la facturación al egreso.

- **Objetivos Específicos:**
  - **`OBJ-E01`:** Implementar el padrón de pacientes identificado por CURP, RFC con homoclave y código numérico de parentesco (`1` a `5`), con clasificación y actualización automática de la Cartilla Médica en cinco grupos etarios (`<12`, `12-17`, `18-39`, `40-64` y `>=65` años).
  - **`OBJ-E02`:** Controlar la agenda de citas de Medicina General (09:00 a 16:00 hrs L-V, duración de 15 a 30 minutos sin traslapes) y de Especialidad (09:00-14:00 y 15:00-20:00 hrs L-V condicionadas a una referencia previa del Médico General).
  - **`OBJ-E03`:** Automatizar el protocolo de reasignación de citas ante la ausencia de un médico, enviando notificaciones SMS/WhatsApp al paciente con un enlace (Bot) de autogestión para confirmar o reprogramar su fecha de atención.
  - **`OBJ-E04`:** Garantizar la privacidad del expediente clínico de modo que el Médico General solo consulte el historial de sus propios pacientes asignados y el Paciente visualice únicamente su Cartilla Médica e historial de citas.
  - **`OBJ-E05`:** Diseñar el generador de Recetas Médicas conforme a la norma **NOM-024-SSA3-2012**, validando que el Médico General solo prescriba medicamentos de distribución libre/general y calculando la ventana de surtimiento de 72 horas naturales.
  - **`OBJ-E06`:** Integrar el módulo administrativo de recepción para admisión rápida a urgencias (sin cita) y facturación detallada al egreso con tarifas diferenciadas de consulta, estancia, ciclos de 3 días de honorarios médicos y medicamentos.

### 2.3 Metodología de Desarrollo (`SEC-2.3`)
Para el desarrollo del proyecto se adoptó una **Metodología Iterativa e Incremental basada en el Proceso Unificado Ágil (AUP)** dividida en cinco etapas estructuradas (`TAB-01`):

#### `TAB-01`: Etapas y Realización de Elementos de la Metodología
| ID Etapa | Nombre de la Etapa | Descripción de Actividades Realizadas | Elementos y Artefactos Generados |
| :--- | :--- | :--- | :--- |
| `MET-01` | **1. Levantamiento y Análisis de Requerimientos** | Análisis de la entrevista con el usuario/cliente (Profesor), extracción de reglas de negocio hospitalarias, identificación de los 16 actores globales y delimitación de los 3 actores del Equipo 1 (`ACT-01`, `ACT-02`, `ACT-03`). | Capítulos 1, 2 y 3: Matrices `ACT`, `RF`, `RNF`, `RT`, Fichas `RN-01` a `RN-12`, Tablas `MSG` y `ERR`. |
| `MET-02` | **2. Modelado Funcional y de Casos de Uso** | Diseño de los diagramas de casos de uso por actor y especificación detallada de los 10 casos de uso del módulo con precondiciones, postcondiciones, criterios de aceptación, trayectorias y mockups. | Capítulo 4: Diagramas `DCU-01` a `DCU-03`, Fichas `CU-01` a `CU-10` y Mockups `MOCK-00` a `MOCK-10`. |
| `MET-03` | **3. Diseño Arquitectónico, UML y Base de Datos** | Modelado del comportamiento dinámico (secuencia y actividades por caso de uso), estructura estática de clases y diseño relacional normalizado en Tercera Forma Normal (3FN). | Capítulo 5: Diagramas `DS-01`..`DS-10`, `DA-01`..`DA-10`, `DC-01`, `DBD-01` y script `schema.sql`. |
| `MET-04` | **4. Construcción e Implementación del Sistema** | Codificación del backend REST en Node.js con persistencia nativa en SQLite (`node:sqlite`) y construcción de la interfaz web para Página Principal, Recepcionista, Médico General y Paciente. | Sistema Final funcional en `sistema-hospitalario/` (`server.js`, `index.html`, `styles.css`, `app.js`). |
| `MET-05` | **5. Verificación, Pruebas y Documentación de Entrega** | Ejecución de casos de prueba alineados con los criterios de aceptación de cada caso de uso, elaboración del manual de usuario/instalación y guion del video de 20 minutos. | `02_Documento_de_Pruebas`, `03_Manual_de_Usuario_e_Instalacion`, `04_Presentacion_y_Guion_Video_20min`. |

### 2.4 Terminología del Negocio (`SEC-2.4`)

#### `TAB-02`: Terminología del Negocio Hospitalario (Palabra => Significado dentro del negocio)
| ID | Palabra / Término | Significado dentro del Negocio Hospitalario |
| :--- | :--- | :--- |
| `TRM-01` | **Derechohabiente Titular (Código 1)** | Paciente principal registrado con su CURP y RFC con homoclave que contrata o encabeza el expediente familiar dentro del complejo hospitalario privado. |
| `TRM-02` | **Beneficiario / Dependiente (Códigos 2 al 5)** | Familiar vinculado a la CURP del titular mediante un código numérico de parentesco: `2` (Esposa/Cónyuge), `3` (Hijos), `4` (Padres) o `5` (Hermanos). |
| `TRM-03` | **Cartilla Médica Digital** | Documento electrónico evolutivo del paciente que concentra su foto, peso, talla, edad, dirección, parentesco, vacunas aplicadas, padecimientos crónicos e historial de citas. |
| `TRM-04` | **Transición Automática de Cartilla** | Regla del sistema que reclasifica automáticamente el tipo de cartilla del paciente al cumplir 12 años (Adolescente), 18 años (Adulto Joven), 40 años (Adulto de Mediana Edad) y 65 años (Adulto Mayor). |
| `TRM-05` | **Consulta de Medicina General** | Atención médica primaria programada con cita previa de Lunes a Viernes de 09:00 a 16:00 hrs, con duración de 15 a 30 minutos y costo fijo de $500.00 MXN. |
| `TRM-06` | **Solicitud de Referencia a Especialidad** | Orden clínica emitida obligatoriamente por un Médico General durante una consulta para autorizar que Recepción agende una cita de primera vez con alguna de las 22 especialidades del hospital. |
| `TRM-07` | **Consulta de Especialidad** | Atención médica de segundo/tercer nivel impartida en dos turnos (09:00-14:00 y 15:00-20:00 L-V) con honorarios de $1,200.00 a $2,000.00 MXN. |
| `TRM-08` | **Admisión a Urgencias** | Registro administrativo inmediato en Recepción (sin cita previa) donde se capturan padecimientos, responsable, teléfono y motivo de urgencia para canalizar al paciente con el Médico de Urgencias. |
| `TRM-09` | **Triaje Hospitalario** | Clasificación de prioridad clínica por colores: **Verde** (revisión de rutina / próximo a salida), **Naranja** (en observación con riesgo de recaída) y **Rojo** (crítico / cuidados intensivos). |
| `TRM-10` | **Interconsulta en Urgencias** | Colaboración clínica solicitada por el Médico de Urgencias a un Médico Especialista; cuando existe interconsulta, ambos médicos comparten acceso al expediente y ambos deben autorizar el alta. |
| `TRM-11` | **Expediente Clínico** | Conjunto confidencial de notas médicas, signos vitales, diagnósticos y tratamientos al que solo tienen acceso los médicos tratantes del paciente (y jamás el paciente de forma directa ni estudiantes en modo escritura). |
| `TRM-12` | **Receta Médica NOM-024-SSA3-2012** | Prescripción digital normativa que incluye datos del médico (cédula, institución de egreso, firma), del complejo, del paciente (peso, talla, edad, diagnóstico) y del medicamento, con vigencia controlada. |
| `TRM-13` | **Fecha de Expedición vs. Fecha de Surtimiento** | La fecha de expedición es el día en que el médico emite la receta; la fecha de surtimiento es el día a partir del cual la receta puede hacerse efectiva en la farmacia hospitalaria. |
| `TRM-14` | **Vigencia de 72 Horas Naturales** | Plazo máximo de 3 días (incluyendo sábado y domingo) a partir de la fecha de surtimiento para canjear en farmacia una receta expedida por un Médico General. |
| `TRM-15` | **Medicamento de Distribución Libre / General** | Fármacos (incluyendo analgésicos, antihipertensivos y antibióticos generales) que pueden ser recetados por un Médico General sin requerir autorización del Director. |
| `TRM-16` | **Medicamento Controlado** | Fármacos restringidos (psicotrópicos, morfina, sedantes, oncológicos, inmunosupresores) cuya prescripción es exclusiva de Médicos Especialistas con autorización del Director y distribución L-V de 09:00 a 14:00 hrs. |
| `TRM-17` | **Bot SMS / Link de Reprogramación** | Enlace único enviado por mensaje SMS/WhatsApp al paciente cuando su médico falta y su cita es reasignada, permitiéndole aceptar al nuevo médico o reprogramar la fecha de atención. |
| `TRM-18` | **Folio de Paciente Hospitalizado** | Identificador compuesto por tres valores: Número de Expediente + Número de Cama + Código del Servicio o Especialidad de ingreso. |
| `TRM-19` | **Ciclo de Honorarios de 3 Días** | Regla contable mediante la cual, por cada 3 días de estancia hospitalaria o en urgencias, se carga un ciclo de honorarios del médico tratante ($1,200-$2,000 especialista o $1,000 urgencias), adicional a los $200/día de cama. |
| `TRM-20` | **Margen Farmacéutico Hospitalario** | Incremento del 15% al 20% (18% estándar en el sistema) aplicado sobre el costo base de los medicamentos para financiar la operación del complejo privado. |
| `TRM-21` | **Liquidación y Facturación al Egreso** | Proceso administrativo en Recepción mediante el cual el paciente paga el total acumulado de su atención al finalizar su consulta o al ser dado de alta, emitiéndose su factura CFDI con RFC y Constancia Fiscal. |
| `TRM-22` | **Estudiante de Medicina (R1 a R4)** | Interno o residente en formación académica supervisado por un Médico Docente; posee permisos exclusivos de lectura (consulta visual) y solo los niveles R3 y R4 pueden ingresar a quirófano. |
| `TRM-23` | **Capacidad de Turno en Urgencias** | Límite operativo de hasta 200 pacientes por turno en el área de urgencias, buscando mantener una proporción ideal de 1 médico y 1 enfermero por cada 5 pacientes. |
| `TRM-24` | **Posología** | Dosis, gramaje, frecuencia y duración exacta con la que debe administrarse un medicamento al paciente según su edad, peso y talla. |

---

## CAPÍTULO 3: ANÁLISIS DE REQUERIMIENTOS

### 3.1 Técnica(s) para la Toma de Requerimientos (`SEC-3.1`)
Para la obtención precisa de los requerimientos del sistema se emplearon tres técnicas complementarias de ingeniería de requerimientos:
1. **`TEC-01` Entrevista Grupal Estructurada con el Cliente (Stakeholder Principal / Profesor):** Sesión de preguntas y respuestas documentada en la transcripción oficial (`Entrevista Requerimientos.md`), donde se definieron los 16 actores del hospital, los horarios por turno, la estructura de la cartilla médica, las reglas de derivación a especialidades, las tarifas por servicio y la división del sistema en 6 módulos de trabajo.
2. **`TEC-02` Análisis Documental y Normativo (`NOM-024-SSA3-2012` y `NOM-004-SSA3-2012`):** Revisión de los lineamientos oficiales de la Secretaría de Salud para garantizar que los campos de la receta médica electrónica y la privacidad del expediente clínico cumplan con la regulación sanitaria vigente en México.
3. **`TEC-03` Prototipado Rápido (Mockups de Interfaz por Caso de Uso):** Diseño de vistas preliminares para validar con los integrantes del Equipo 1 el flujo de interacción entre Recepcionista, Médico General y Paciente antes de su codificación.

### 3.2 Actores Involucrados (`SEC-3.2`)
El ecosistema completo del Complejo Hospitalario contempla **16 actores** divididos en 4 áreas operativas (`TAB-03`). Por sorteo y asignación oficial, al **Equipo 1 (Módulo de Admisión y Consulta General)** le corresponden exclusivamente los actores **`ACT-01` Paciente**, **`ACT-02` Recepcionista** y **`ACT-03` Médico General**.

#### `TAB-03`: Tabla de Actores Involucrados en el Sistema Hospitalario
| ID Actor | Rol / Nombre del Actor | Área Hospitalaria | Asignado a Equipo 1 | Descripción y Permisos dentro del Sistema |
| :--- | :--- | :--- | :---: | :--- |
| **`ACT-01`** | **Paciente** | Atención Médica | **SÍ (Actor Asignado)** | Recibe los servicios médicos, consulta su información personal, su Cartilla Médica Digital, sus vacunas, sus recetas, su historial de citas (sin acceso a las notas del expediente clínico) y recibe notificaciones SMS/WhatsApp para confirmar o reprogramar citas. |
| **`ACT-02`** | **Recepcionista** | Atención Médica / Administración | **SÍ (Actor Asignado)** | Gestiona el alta y actualización de pacientes (CURP/RFC y parentesco 1-5), agenda citas de medicina general, programa citas de especialidad con referencia previa, registra admisiones iniciales a urgencias, reasigna citas por falta de médico y ejecuta el cobro y facturación al egreso. |
| **`ACT-03`** | **Médico General** | Atención Médica | **SÍ (Actor Asignado)** | Revisa sus citas del día (09:00-16:00 L-V), consulta exclusivamente el expediente clínico de sus propios pacientes asignados, registra signos vitales, peso, talla, diagnóstico y tratamiento, actualiza la Cartilla Médica, expide recetas bajo la NOM-024-SSA3-2012 (solo medicamentos libres/generales) y refiere pacientes a especialidad. |
| `ACT-04` | Médico Especialista | Atención Médica | No (Módulo Esp.) | Atiende consultas de especialidad (09:00-14:00 y 15:00-20:00), ordena estudios, receta medicamentos controlados, solicita quirófano y autoriza altas en piso o interconsulta de urgencias. |
| `ACT-05` | Médico de Urgencias | Atención Médica | No (Módulo Urg.) | Atiende pacientes ingresados a urgencias en turnos rotativos (07-14, 14-22, 22-07), visualiza el historial clínico de todos los pacientes de urgencias, solicita interconsultas y otorga altas de urgencias. |
| `ACT-06` | Enfermero | Servicios Hospitalarios | No (Módulo Hosp/Urg) | Proporciona cuidados, registra signos vitales en el expediente clínico, visualiza tratamientos prescritos y registra la administración de medicamentos. |
| `ACT-07` | Personal de Laboratorio | Servicios Hospitalarios | No (Módulo Lab/Farm) | Recibe y gestiona muestras, programa tomas de muestra, realiza estudios clínicos (con prioridad urgente para cuidados intensivos), anexa resultados al expediente y notifica anomalías. |
| `ACT-08` | Farmacéutico | Servicios Hospitalarios | No (Módulo Lab/Farm) | Controla el inventario general de medicamentos e insumos, da de alta fármacos, monitorea alertas de stock (<25 unidades o caducidad <2 meses) y surte recetas vigentes (72 hrs). |
| `ACT-09` | Personal de Quirófano | Servicios Hospitalarios | No (Módulo Hosp/Quir) | Gestiona la preparación y disponibilidad de los 4 quirófanos del complejo y participa en las intervenciones quirúrgicas programadas o de emergencia. |
| `ACT-10` | Cirujano | Servicios Hospitalarios | No (Módulo Hosp/Quir) | Médico especialista encargado de ejecutar la intervención quirúrgica y registrar el procedimiento detallado (qué se hizo, cómo y cuándo). |
| `ACT-11` | Anestesiólogo | Servicios Hospitalarios | No (Módulo Hosp/Quir) | Médico especialista que valora los parámetros fisiológicos del paciente para determinar y administrar la anestesia durante la cirugía. |
| `ACT-12` | Administrador del Sistema (Director) | Administración | No (Módulo Admin) | Gestiona cuentas de usuario, roles, permisos, catálogos, configuración general, reportes globales y autoriza la dispensación de medicamentos controlados. |
| `ACT-13` | Personal Administrativo de Facturación | Administración | No (Módulo Admin) | Gestiona la contabilidad financiera del complejo privado, precios de medicamentos (margen 15%-20%), pago quincenal a enfermeros y liquidación de honorarios médicos. |
| `ACT-14` | Estudiante de Medicina (R1, R2, R3, R4) | Formación Académica | No (Módulo Acad.) | Realiza prácticas clínicas supervisadas con permisos exclusivos de visualización (no registra pacientes ni da consulta); solo R3 y R4 pueden ingresar a quirófano. |
| `ACT-15` | Médico Docente | Formación Académica | No (Módulo Acad.) | Médico (general, especialista o de urgencias) encargado de supervisar, asignar actividades clínicas y evaluar a los estudiantes de medicina. |
| `ACT-16` | Coordinador Académico | Formación Académica | No (Módulo Acad.) | Administra grupos de estudiantes, materias, semestres, categorías (R1-R4), rotaciones hospitalarias y actividades académicas. |

### 3.3 Requerimientos Funcionales (`SEC-3.3`)

#### `TAB-04`: Tabla de Requerimientos Funcionales del Módulo de Admisión y Consulta General
| ID | Nombre del Requerimiento Funcional | Descripción Detallada |
| :--- | :--- | :--- |
| `RF-01` | **Presentación de Página Principal Institucional** | El sistema debe mostrar una Página Principal enfocada en el área de Admisión y Consulta General con indicadores en tiempo real, horarios de consulta, tarifas oficiales, catálogo de 22 especialidades, tabla de clasificación de cartillas por edad y accesos a los portales de Recepcionista, Médico General y Paciente. |
| `RF-02` | **Registro de Pacientes con CURP, RFC y Parentesco** | El sistema debe permitir al Recepcionista registrar pacientes capturando nombre, CURP, RFC con homoclave, fecha de nacimiento, sexo, tipo de sangre, peso, talla, dirección, teléfono, padecimientos, alergias y código numérico de parentesco (`1` Titular, `2` Cónyuge, `3` Hijos, `4` Padres, `5` Hermanos), generando un folio único de expediente. |
| `RF-03` | **Clasificación y Actualización Automática de Cartilla Médica por Edad** | El sistema debe calcular automáticamente la edad del paciente a partir de su fecha de nacimiento y asignarle o actualizarle su categoría de Cartilla Médica: Menores de edad/Infantes (`<12` años), Adolescentes (`12-17` años), Adultos jóvenes (`18-39` años), Adultos de mediana edad (`40-64` años) o Adultos mayores (`>=65` años). |
| `RF-04` | **Gestión de Vacunas y Datos Somatométricos en Cartilla** | El sistema debe permitir registrar y actualizar en la Cartilla Médica del paciente las vacunas aplicadas (nombre, dosis, fecha, lote), así como actualizar automáticamente el peso, la talla y el historial de citas cada vez que concluye una consulta. |
| `RF-05` | **Programación de Citas de Medicina General** | El sistema debe permitir al Recepcionista agendar citas de Medicina General validando que la fecha corresponda a días hábiles (Lunes a Viernes), dentro del horario de 09:00 a 16:00 horas y con una duración de entre 15 y 30 minutos. |
| `RF-06` | **Validación Anti-Solapamiento de Horarios de Cita** | El sistema debe verificar antes de guardar cualquier cita que no exista traslape de horario para el mismo médico ni para el mismo paciente en la fecha seleccionada. |
| `RF-07` | **Programación de Citas de Especialidad con Referencia Previa** | El sistema debe permitir al Recepcionista agendar citas de primera vez para Especialidad Médica (en horario matutino de 09:00 a 14:00 o vespertino de 15:00 a 20:00 L-V) únicamente cuando exista una Solicitud de Referencia previa emitida por un Médico General. |
| `RF-08` | **Reasignación de Citas por Ausencia Médica** | El sistema debe permitir al Recepcionista reasignar las citas de un médico ausente a otro médico disponible del área, actualizando el estado de la cita a `REPROGRAMADA`. |
| `RF-09` | **Notificación SMS/WhatsApp y Bot de Reprogramación** | El sistema debe generar y enviar notificaciones por SMS/WhatsApp al paciente cuando se agende o reasigne su cita, incluyendo un enlace interactivo (Bot) para que el paciente pueda reprogramar la fecha y hora en caso de no aceptar la reasignación. |
| `RF-10` | **Registro de Admisión Inicial a Urgencias en Recepción** | El sistema debe permitir al Recepcionista registrar el ingreso inmediato de pacientes a Urgencias sin cita previa, capturando padecimientos reportados, motivo de urgencia, nombre y teléfono del familiar responsable y triaje inicial, validando el límite de 200 pacientes por turno. |
| `RF-11` | **Consulta de Agenda Diaria y Privacidad del Expediente por Médico General** | El sistema debe mostrar al Médico General su agenda de citas del día y permitirle consultar el expediente clínico exclusivamente de sus propios pacientes asignados. |
| `RF-12` | **Registro de Consulta Médica General y Nota Clínica** | El sistema debe permitir al Médico General registrar la atención de una cita capturando signos vitales (presión arterial, temperatura, frecuencia cardíaca), peso, talla, síntomas subjetivos, exploración física, diagnóstico clínico y plan de tratamiento, cambiando el estado de la cita a `ATENDIDA`. |
| `RF-13` | **Emisión de Solicitud de Referencia a Especialidad** | El sistema debe permitir al Médico General generar durante la consulta una orden de referencia hacia cualquiera de las 22 especialidades médicas registradas en el catálogo, especificando prioridad y resumen clínico para Recepción. |
| `RF-14` | **Expedición de Receta Médica bajo Norma NOM-024-SSA3-2012** | El sistema debe permitir al Médico General emitir recetas médicas electrónicas con todos los campos exigidos por la NOM-024-SSA3-2012 (datos del médico, cédula, universidad de egreso, firma digital, domicilio del complejo, datos somatométricos del paciente, diagnóstico, medicamento genérico, forma farmacéutica, posología, duración, fecha de expedición, fecha de surtimiento y leyenda de vigencia de 72 horas naturales). |
| `RF-15` | **Restricción de Prescripción de Medicamentos Controlados** | El sistema debe impedir que un Médico General prescriba medicamentos clasificados como controlados (psicotrópicos, opioides/morfina, sedantes, oncológicos, inmunosupresores), permitiendo su selección únicamente a Médicos Especialistas. |
| `RF-16` | **Cálculo de Cargos, Cobro y Facturación Digital al Egreso** | El sistema debe permitir al Recepcionista calcular la cuenta del paciente al egreso (Consulta General $500, Urgencias $1,000, Especialidad $1,200-$2,000, Hospitalización $200/día + honorarios por cada ciclo de 3 días, y medicamentos con margen del 15%-20%) y emitir la factura CFDI con RFC y Constancia de Situación Fiscal. |

### 3.4 Requerimientos No Funcionales (`SEC-3.4`)

#### `TAB-05`: Tabla de Requerimientos No Funcionales
| ID | Nombre del Requerimiento No Funcional | Descripción Detallada |
| :--- | :--- | :--- |
| `RNF-01` | **Control de Acceso y Privacidad Clínica por Rol** | El sistema debe garantizar que el Paciente solo visualice su Cartilla Médica e historial de citas (nunca las notas del expediente clínico) y que el Médico General solo acceda a los expedientes de sus pacientes asignados. |
| `RNF-02` | **Cumplimiento Normativo Sanitario (NOM-024-SSA3-2012)** | El formato visual e impreso de la receta médica debe cumplir al 100% con los campos obligatorios y la leyenda de vigencia de 72 horas establecidos en la Norma Oficial Mexicana NOM-024-SSA3-2012. |
| `RNF-03` | **Usabilidad e Interfaz Intuitiva** | La interfaz web debe permitir que cualquier usuario (Recepcionista, Médico General o Paciente) complete cualquier flujo de admisión o consulta en un máximo de 3 clics y sin requerir capacitación técnica avanzada. |
| `RNF-04` | **Tiempo de Respuesta Transaccional** | Las consultas de catálogos, validación de traslape de citas, generación de cartilla médica y emisión de recetas o facturas deben responder en un tiempo inferior a 500 milisegundos. |
| `RNF-05` | **Integridad Referencial y Normalización de Datos** | Toda la información persistida debe almacenarse sin redundancia bajo Tercera Forma Normal (3FN) con llaves foráneas activas (`PRAGMA foreign_keys = ON`) y restricciones de dominio (`CHECK`). |
| `RNF-06` | **Capacidad Operativa por Turno** | El sistema debe soportar sin degradación el registro de al menos 200 admisiones por turno en urgencias y un catálogo activo de mínimo 20 especialidades médicas (22 preconfiguradas). |
| `RNF-07` | **Imprimibilidad de Documentos Digitales** | Las recetas médicas NOM-024-SSA3-2012 y las facturas digitales generadas en Recepción deben contar con hojas de estilo de impresión (`@media print`) listas para exportarse a PDF o imprimirse directamente desde el navegador. |
| `RNF-08` | **Portabilidad y Ejecución Autónoma** | El sistema debe ejecutarse de forma autónoma en cualquier equipo con Node.js estándar sin depender de servidores de bases de datos externos ni configuraciones complejas. |

### 3.5 Requerimientos Técnicos (`SEC-3.5`)

#### `TAB-06`: Tabla de Requerimientos Técnicos
| ID | Nombre del Requerimiento Técnico | Descripción Detallada |
| :--- | :--- | :--- |
| `RT-01` | **Entorno de Ejecución Backend** | Node.js v22.5+ / v26+ utilizando los módulos nativos `node:http` (compatible con arquitectura Express REST) y `node:sqlite` (`DatabaseSync`). |
| `RT-02` | **Motor de Base de Datos Relacional** | SQLite 3 embebido (`database/hospital.db`), inicializado automáticamente mediante el esquema DDL normalizado en 3FN (`database/schema.sql`). |
| `RT-03` | **Tecnologías de Frontend Web** | HTML5 semántico, CSS3 moderno con variables de diseño responsivo e impresión (`@media print`) y JavaScript ES2023 (`Fetch API` asíncrona). |
| `RT-04` | **Arquitectura de Comunicación** | API RESTful sobre HTTP en el puerto `3000` con intercambio de cargas útiles en formato `JSON` codificado en `UTF-8`. |
| `RT-05` | **Compatibilidad de Navegadores** | Soporte completo en navegadores modernos basados en Chromium (Google Chrome, Microsoft Edge), Safari y Mozilla Firefox en resoluciones de escritorio y tableta. |
| `RT-06` | **Requisitos de Hardware del Servidor/Equipo** | Procesador de 64 bits (x64 o ARM64 / Apple Silicon), mínimo 2 GB de memoria RAM disponible y 100 MB de almacenamiento libre en disco. |
| `RT-07` | **Formatos de Documentación y Modelado** | Diagramación estándar mediante sintaxis UML 2.5 renderizable en Mermaid y entregables documentales en formatos Markdown (`.md`), HTML imprimible a PDF (`.html`) y Microsoft Word OpenXML (`.docx`). |

### 3.6 Reglas de Negocio (`SEC-3.6`)
A continuación se especifican las **12 fichas de Reglas de Negocio (`RN-01` a `RN-12`)** que gobiernan el módulo de Admisión y Consulta General. Cada ficha incluye su identificador, nombre, descripción, condición, acción, **3 ejemplos positivos y 3 ejemplos negativos**.

---

#### `RN-01`: Identificación Única del Paciente y Código de Parentesco
| Atributo | Especificación |
| :--- | :--- |
| **ID** | `RN-01` |
| **Nombre** | Identificación por CURP/RFC y Codificación Numérica de Parentesco |
| **Descripción** | Todo paciente debe registrarse con su CURP (18 caracteres) y RFC con homoclave (13 caracteres), asignándole un código numérico de parentesco respecto al derechohabiente titular: `1` (Titular), `2` (Esposa o Cónyuge), `3` (Hijos), `4` (Padres) o `5` (Hermanos). |
| **Condición** | `SI` el Recepcionista solicita dar de alta un nuevo paciente en el sistema `Y` proporciona CURP única, RFC con homoclave y un código de parentesco válido en el rango `[1..5]`. |
| **Acción** | `ENTONCES` el sistema genera el folio de expediente compuesto (`EXP-<CURP6>-<CODIGO>`), vincula al paciente con la CURP del titular y almacena su registro; `SINO` rechaza el alta con los errores `ERR-01` o `ERR-02`. |
| **Ejemplos Positivos (3)** | 1. **Positivo 1:** Alta de Carlos García con CURP `GARC810514HDFRRL09`, RFC `GARC810514AB1` y código `1` (Titular) &rarr; Se crea el folio `EXP-GARC81-1`.<br/>2. **Positivo 2:** Alta de Laura Méndez con CURP `MEPL920822MDFNNA04`, RFC `MEPL920822XY9` y código `2` (Esposa/Cónyuge del titular Carlos) &rarr; Se crea el folio `EXP-MEPL92-2`.<br/>3. **Positivo 3:** Alta de Mateo García con CURP `GAML180310HDFRRL02`, RFC familiar `GARC810514AB1` y código `3` (Hijo) &rarr; Se crea el folio `EXP-GAML18-3`. |
| **Ejemplos Negativos (3)** | 1. **Negativo 1:** Intento de alta sin capturar la CURP o con una CURP de solo 5 caracteres (`GARC8`) &rarr; Rechazado por `ERR-01`.<br/>2. **Negativo 2:** Intento de alta con una CURP que ya existe previamente en la base de datos (`GARC810514HDFRRL09`) &rarr; Rechazado por `ERR-01` (duplicidad).<br/>3. **Negativo 3:** Intento de asignar un código de parentesco `8` (Primo) o `0` fuera del catálogo oficial `[1..5]` &rarr; Rechazado por `ERR-02`. |

---

#### `RN-02`: Clasificación y Actualización Automática de Cartilla Médica por Edad
| Atributo | Especificación |
| :--- | :--- |
| **ID** | `RN-02` |
| **Nombre** | Transición Automática de Categoría de Cartilla Médica según Grupo Etario |
| **Descripción** | El sistema debe asignar y actualizar automáticamente la categoría de la Cartilla Médica del paciente con base en su edad cumplida: `<12` años (Menores de edad / Infantes), `12 a 17` años (Adolescentes), `18 a 39` años (Adultos jóvenes), `40 a 64` años (Adultos de mediana edad) y `>=65` años (Adultos mayores). |
| **Condición** | `SI` se registra un paciente `O` se consulta/actualiza su Cartilla Médica `Y` se calcula su edad exacta a partir de su fecha de nacimiento. |
| **Acción** | `ENTONCES` el sistema asigna automáticamente la categoría correspondiente al rango de edad sin intervención manual y actualiza la insignia de su Cartilla Médica Digital. |
| **Ejemplos Positivos (3)** | 1. **Positivo 1:** Paciente Mateo García nacido en 2018 (8 años de edad) &rarr; El sistema le asigna automáticamente la cartilla **Menores de Edad / Infantes (`CART-INF`)**.<br/>2. **Positivo 2:** Paciente Valeria García nacida en 2011 (15 años de edad) &rarr; El sistema actualiza automáticamente su cartilla a **Adolescentes (`CART-ADO`)**.<br/>3. **Positivo 3:** Paciente Jorge García nacido en 1956 (70 años de edad) &rarr; El sistema actualiza automáticamente su cartilla a **Adultos Mayores (`CART-ADU-MAY`)**. |
| **Ejemplos Negativos (3)** | 1. **Negativo 1:** Pretender mantener con cartilla de "Infante" a un paciente que ya cumplió 14 años &rarr; El sistema impide la inconsistencia y lo migra automáticamente a "Adolescentes".<br/>2. **Negativo 2:** Intentar asignar manualmente cartilla de "Adulto Mayor" a un paciente de 34 años &rarr; El sistema calcula 34 años y fuerza la categoría correcta "Adultos Jóvenes".<br/>3. **Negativo 3:** Registrar un paciente sin fecha de nacimiento impidiendo el cálculo automático de etapa de vida &rarr; Rechazado por `ERR-01`. |

---

#### `RN-03`: Horario y Duración de Consulta de Medicina General
| Atributo | Especificación |
| :--- | :--- |
| **ID** | `RN-03` |
| **Nombre** | Ventana Horaria y Duración Permitida en Consulta de Medicina General |
| **Descripción** | Las consultas de Medicina General cuentan con un solo turno de atención de Lunes a Viernes de **09:00 a 16:00 horas**, y cada cita debe tener una duración de entre **15 y 30 minutos**. |
| **Condición** | `SI` el Recepcionista solicita agendar una cita de tipo `GENERAL` en una fecha $F$, hora de inicio $H_i$ y duración $D$. |
| **Acción** | `ENTONCES` el sistema verifica que $F$ sea de Lunes a Viernes, que $H_i \ge \text{09:00}$, que $H_f = H_i + D \le \text{16:00}$ y que $15 \le D \le 30$; si cumple, registra la cita; `SINO` rechaza la operación con el error `ERR-03`. |
| **Ejemplos Positivos (3)** | 1. **Positivo 1:** Agendar cita general un viernes a las `09:30` con duración de `20 minutos` (termina `09:50`) &rarr; Cita aceptada dentro del horario.<br/>2. **Positivo 2:** Agendar cita general un lunes a las `12:00` con duración de `30 minutos` (termina `12:30`) &rarr; Cita aceptada.<br/>3. **Positivo 3:** Agendar cita general un miércoles a las `15:45` con duración de `15 minutos` (termina `16:00`) &rarr; Cita aceptada exactamente al cierre del turno. |
| **Ejemplos Negativos (3)** | 1. **Negativo 1:** Intentar agendar una cita de Medicina General a las `18:30` hrs &rarr; Rechazada por `ERR-03` (fuera del turno 09:00 a 16:00).<br/>2. **Negativo 2:** Intentar agendar una cita de Medicina General en día sábado o domingo &rarr; Rechazada por `ERR-03` (solo Lunes a Viernes).<br/>3. **Negativo 3:** Intentar agendar una cita con duración de `5 minutos` o de `90 minutos` &rarr; Rechazada por `ERR-03` (rango permitido: 15 a 30 min). |

---

#### `RN-04`: Prohibición de Solapamiento de Citas Médicas
| Atributo | Especificación |
| :--- | :--- |
| **ID** | `RN-04` |
| **Nombre** | No Solapamiento de Horarios por Médico y por Paciente |
| **Descripción** | Ningún médico puede tener dos citas que se empalmen total o parcialmente en la misma fecha y hora, ni un mismo paciente puede tener dos citas simultáneas. |
| **Condición** | `SI` se solicita programar una cita en la fecha $F$ con intervalo $[H_{ini}, H_{fin})$ para el médico $M$ y el paciente $P$. |
| **Acción** | `ENTONCES` el sistema comprueba que no exista ninguna cita activa en la fecha $F$ para $M$ o $P$ cuyo intervalo $[C_{ini}, C_{fin})$ cumpla $H_{ini} < C_{fin} \land H_{fin} > C_{ini}$; si existe intersección, rechaza el registro con `ERR-04`. |
| **Ejemplos Positivos (3)** | 1. **Positivo 1:** El Dr. Alejandro tiene cita de `10:00 a 10:20` y se agenda una nueva cita para él el mismo día de `10:20 a 10:40` &rarr; Aceptada (son contiguas, no se solapan).<br/>2. **Positivo 2:** El Dr. Alejandro tiene cita de `10:00 a 10:20` y se agenda otra cita a las `10:00` del mismo día pero con la Dra. Sofía Castellanos (y distinto paciente) &rarr; Aceptada.<br/>3. **Positivo 3:** Se agenda cita a las `10:00` con el Dr. Alejandro para el día siguiente (`2026-11-24`) &rarr; Aceptada. |
| **Ejemplos Negativos (3)** | 1. **Negativo 1:** El Dr. Alejandro ya tiene la cita `CIT-2026-0002` el `2026-11-20` de `10:00 a 10:20` y se intenta agendar otra con él a las `10:05` del mismo día &rarr; Rechazada por `ERR-04`.<br/>2. **Negativo 2:** Se intenta agendar al mismo Dr. Alejandro exactamente a las `10:00` en la misma fecha &rarr; Rechazada por `ERR-04`.<br/>3. **Negativo 3:** La paciente Laura Méndez ya tiene cita de `10:00 a 10:20` con el Dr. Alejandro y se intenta agendarle otra cita a las `10:10` del mismo día con la Dra. Sofía &rarr; Rechazada por `ERR-04`. |

---

#### `RN-05`: Solicitud de Referencia Obligatoria para Cita de Especialidad
| Atributo | Especificación |
| :--- | :--- |
| **ID** | `RN-05` |
| **Nombre** | Derivación Previa del Médico General para Acceso a Especialidad |
| **Descripción** | Para que Recepción pueda agendar una cita de primera vez con un Médico Especialista (en turno matutino de 09:00 a 14:00 o vespertino de 15:00 a 20:00 L-V), el paciente debe contar obligatoriamente con una Solicitud de Referencia emitida previamente por un Médico General. |
| **Condición** | `SI` el Recepcionista selecciona agendar una cita de tipo `ESPECIALIDAD` para un paciente $P$. |
| **Acción** | `ENTONCES` el sistema exige vincular el identificador de una Solicitud de Referencia activa (`PENDIENTE_CITA`) emitida por un Médico General para el paciente $P$ y valida el horario de especialidad (`09:00-14:00` o `15:00-20:00`); `SINO` bloquea el agendamiento con el error `ERR-05`. |
| **Ejemplos Positivos (3)** | 1. **Positivo 1:** El Dr. Alejandro (Médico General) emite en consulta la referencia `REF-2026-0001` a Cardiología para Carlos García; Recepción selecciona `REF-2026-0001` y agenda cita con el Cardiólogo a las `11:00` hrs &rarr; Cita de especialidad agendada exitosamente.<br/>2. **Positivo 2:** La Dra. Sofía emite referencia a Pediatría para Mateo García; Recepción agenda cita en el segundo turno de especialidad a las `16:00` hrs &rarr; Cita aceptada.<br/>3. **Positivo 3:** El Médico Especialista agenda directamente en su propio módulo una cita subsecuente de seguimiento para su paciente ya referido &rarr; Permitido. |
| **Ejemplos Negativos (3)** | 1. **Negativo 1:** Un paciente llega a Recepción pidiendo cita directa con el Cardiólogo sin haber pasado por Medicina General (sin folio de referencia) &rarr; Rechazado por `ERR-05`.<br/>2. **Negativo 2:** Recepción intenta usar una referencia que pertenece al paciente Carlos García para agendarle cita de especialidad a otro paciente distinto &rarr; Rechazado por `ERR-05`.<br/>3. **Negativo 3:** Recepción cuenta con referencia válida pero intenta agendar la consulta de especialidad a las `14:30` hrs (en la hora de receso entre el turno matutino 09:00-14:00 y el vespertino 15:00-20:00) &rarr; Rechazado por `ERR-03`. |

---

#### `RN-06`: Catálogo Mínimo de 20 Especialidades Médicas
| Atributo | Especificación |
| :--- | :--- |
| **ID** | `RN-06` |
| **Nombre** | Disponibilidad Mínima de 20 Especialidades para Referencia Hospitalaria |
| **Descripción** | El complejo hospitalario debe mantener activo un catálogo de al menos **20 especialidades médicas** hacia las cuales el Médico General pueda referir pacientes, con tarifas de consulta ubicadas entre $1,200.00 y $2,000.00 MXN. |
| **Condición** | `SI` el sistema inicializa o actualiza el catálogo `cat_especialidades` `O` el Médico General despliega las opciones de referencia. |
| **Acción** | `ENTONCES` el sistema garantiza la existencia de al menos 20 especialidades activas (22 precargadas: Cardiología, Pediatría, Ginecología, Traumatología, Neurología, Dermatología, Oftalmología, Otorrinolaringología, Psiquiatría, Oncología, Nefrología, Urología, Gastroenterología, Endocrinología, Neumología, Reumatología, Geriatría, Medicina Interna, Cirugía General, Anestesiología, Angiología e Infectología) con costo validado en `[1200..2000]`. |
| **Ejemplos Positivos (3)** | 1. **Positivo 1:** El Médico General despliega el catálogo de referencias y selecciona `ESP-01 Cardiología` ($1,800 MXN) entre las 22 especialidades activas &rarr; Operación válida.<br/>2. **Positivo 2:** El Médico General selecciona `ESP-17 Geriatría` ($1,400 MXN) para referir a un paciente Adulto Mayor &rarr; Operación válida.<br/>3. **Positivo 3:** El Médico General selecciona `ESP-02 Pediatría` ($1,300 MXN) para referir a un paciente Infante &rarr; Operación válida. |
| **Ejemplos Negativos (3)** | 1. **Negativo 1:** Intentar registrar una especialidad con tarifa de consulta de `$500.00 MXN` (inferior al mínimo de $1,200 para especialidad) &rarr; Rechazado por restricción `CHECK` de base de datos.<br/>2. **Negativo 2:** Intentar registrar una especialidad con tarifa de `$5,000.00 MXN` (superior al tope de $2,000) &rarr; Rechazado por restricción de dominio.<br/>3. **Negativo 3:** Intentar referir un paciente a una especialidad inexistente o desactivada en el catálogo &rarr; Rechazado por llave foránea. |

---

#### `RN-07`: Privacidad del Expediente Clínico por Rol y por Médico Asignado
| Atributo | Especificación |
| :--- | :--- |
| **ID** | `RN-07` |
| **Nombre** | Restricción de Acceso al Expediente Clínico para Pacientes y Médicos Generales |
| **Descripción** | El **Paciente (`ACT-01`)** únicamente puede consultar su Cartilla Médica y su historial de citas, pero **no puede ver su expediente clínico de notas médicas**. A su vez, el **Médico General (`ACT-03`)** solo puede visualizar y modificar el expediente clínico de **sus propios pacientes asignados** (a diferencia del Médico de Urgencias, quien puede ver a todos los de urgencias). |
| **Condición** | `SI` un actor solicita consultar la información clínica de un paciente $P$. |
| **Acción** | `ENTONCES` si el actor es `PACIENTE`, el sistema devuelve la Cartilla Médica, vacunas e historial de citas ocultando el objeto `expediente_clinico` (`null`); si el actor es `MEDICO_GENERAL`, el sistema filtra las citas y notas clínicas donde `id_medico == id_medico_autenticado`. |
| **Ejemplos Positivos (3)** | 1. **Positivo 1:** El paciente Carlos García entra al Portal del Paciente y consulta su Cartilla Médica, sus vacunas y las fechas de sus citas pasadas &rarr; Acceso concedido (sin exponer notas clínicas del expediente).<br/>2. **Positivo 2:** El Dr. Alejandro Ramírez (`id_medico = 1`) consulta el expediente clínico de Carlos García y Laura Méndez, quienes tienen cita asignada con él &rarr; Acceso concedido.<br/>3. **Positivo 3:** La Dra. Sofía Castellanos (`id_medico = 2`) consulta el expediente de Mateo García, quien está asignado a su agenda &rarr; Acceso concedido. |
| **Ejemplos Negativos (3)** | 1. **Negativo 1:** El paciente Carlos García solicita desde el portal de paciente visualizar las notas de exploración física y subjetivas del expediente clínico interno &rarr; Bloqueado por `RN-07` (`expediente_clinico: null`).<br/>2. **Negativo 2:** El Dr. Alejandro Ramírez (`id_medico = 1`) intenta atender o modificar en su agenda una cita asignada exclusivamente a la Dra. Sofía Castellanos (`id_medico = 2`) &rarr; No aparece en su agenda filtrada por `RN-07`.<br/>3. **Negativo 3:** Un estudiante de medicina (`R1-R4`) intenta registrar un diagnóstico o dar de alta un paciente &rarr; Bloqueado (solo tiene permiso de visualización bajo supervisión docente). |

---

#### `RN-08`: Restricción de Prescripción de Medicamentos Controlados
| Atributo | Especificación |
| :--- | :--- |
| **ID** | `RN-08` |
| **Nombre** | Prohibición de Recetar Medicamentos Controlados en Medicina General |
| **Descripción** | Existen medicamentos de distribución libre/general (incluyendo antibióticos convencionales) y medicamentos **controlados** (psicotrópicos, opioides tipo morfina, sedantes psiquiátricos, oncológicos e inmunosupresores). **El Médico General tiene estrictamente prohibido recetar medicamentos controlados**; estos solo pueden ser recetados por Médicos Especialistas con autorización del Director. |
| **Condición** | `SI` un médico con rol `GENERAL` intenta expedir una receta que incluye al menos un medicamento con atributo `es_controlado == 1`. |
| **Acción** | `ENTONCES` el sistema aborta la emisión de la receta y devuelve el error de seguridad sanitaria `ERR-06` (`HTTP 403`). |
| **Ejemplos Positivos (3)** | 1. **Positivo 1:** El Médico General receta `Paracetamol 500 mg` (`es_controlado = 0`) y `Losartán 50 mg` (`es_controlado = 0`) &rarr; Receta autorizada y emitida.<br/>2. **Positivo 2:** El Médico General receta `Amoxicilina con Ácido Clavulánico 500/125 mg` (antibiótico trabajado como general según indicación del cliente, `es_controlado = 0`) &rarr; Receta autorizada y emitida.<br/>3. **Positivo 3:** Un Médico Especialista en Oncología o Psiquiatría prescribe un fármaco controlado con autorización del Director para distribución L-V de 09:00 a 14:00 &rarr; Autorizado en el módulo de Especialidades. |
| **Ejemplos Negativos (3)** | 1. **Negativo 1:** El Médico General intenta recetar `Sulfato de Morfina 10 mg/mL` (`FAR-C01`, psicotrópico/opioide controlado) &rarr; Bloqueado con error `ERR-06`.<br/>2. **Negativo 2:** El Médico General intenta recetar `Clonazepam 2 mg` (`FAR-C02`, sedante psiquiátrico controlado) &rarr; Bloqueado con error `ERR-06`.<br/>3. **Negativo 3:** El Médico General intenta recetar `Cisplatino 50 mg` (`FAR-C04`, oncológico controlado) o `Tacrolimus` (`FAR-C03`, inmunosupresor) &rarr; Bloqueado con error `ERR-06`. |

---

#### `RN-09`: Estructura Normativa NOM-024-SSA3-2012 y Vigencia de 72 Horas en Recetas
| Atributo | Especificación |
| :--- | :--- |
| **ID** | `RN-09` |
| **Nombre** | Cumplimiento de la Norma NOM-024-SSA3-2012 y Ventana de Surtimiento de 72 Horas |
| **Descripción** | Toda receta médica debe contener los datos normativos de la **NOM-024-SSA3-2012** (nombre, cédula, firma e institución de egreso del médico; nombre, domicilio y teléfono del complejo; nombre, edad, sexo, peso, talla y diagnóstico del paciente; sustancia activa, forma farmacéutica, posología, presentación, frecuencia y duración del fármaco), además de **fecha de expedición**, **fecha de surtimiento** y una **leyenda obligatoria de vigencia de 72 horas naturales** (contemplando sábado y domingo para medicina general) a partir de la fecha de surtimiento. |
| **Condición** | `SI` el Médico General genera una receta asociada a una consulta médica atendida indicando la fecha de expedición $F_{exp}$ y la fecha de surtimiento $F_{surt}$. |
| **Acción** | `ENTONCES` el sistema calcula automáticamente la fecha límite de canje $F_{venc} = F_{surt} + \text{72 horas naturales}$, estampa la firma digital, inserta la leyenda normativa de las 72 horas e integra los datos somatométricos del paciente y profesionales del médico. |
| **Ejemplos Positivos (3)** | 1. **Positivo 1:** Receta emitida el viernes `2026-11-20` con fecha de surtimiento `2026-11-20` &rarr; El sistema calcula vencimiento de 72 horas naturales al lunes `2026-11-23` (contemplando sábado y domingo por ser medicina general) e imprime la leyenda NOM-024.<br/>2. **Positivo 2:** Receta post-fechada emitida hoy con fecha efectiva de surtimiento `2026-11-30` &rarr; El sistema establece que podrá canjearse a partir del `2026-11-30` y hasta el `2026-12-03` (72 hrs).<br/>3. **Positivo 3:** Receta para paciente geriátrico (70 años) o pediátrico (8 años) &rarr; El sistema incluye obligatoriamente su peso (`71 kg` / `27.5 kg`) y talla (`168 cm` / `128 cm`) tomados en la consulta. |
| **Ejemplos Negativos (3)** | 1. **Negativo 1:** Intentar canjear en farmacia el día `2026-11-20` una receta cuya fecha efectiva de surtimiento es el `2026-11-30` &rarr; No puede surtirse antes de su fecha de surtimiento.<br/>2. **Negativo 2:** Intentar canjear una receta general 5 días (120 horas) después de su fecha de surtimiento &rarr; Receta vencida (superó las 72 horas).<br/>3. **Negativo 3:** Intentar emitir una receta sin haber registrado previamente la consulta médica (sin diagnóstico, peso ni talla) o sin incluir medicamentos &rarr; Rechazado por `ERR-06`. |

---

#### `RN-10`: Reasignación por Ausencia Médica y Notificación SMS / Bot de Reprogramación
| Atributo | Especificación |
| :--- | :--- |
| **ID** | `RN-10` |
| **Nombre** | Protocolo de Reasignación de Médico Ausente y Autogestión del Paciente por SMS |
| **Descripción** | Si un médico falta, Recepción debe reasignar sus citas programadas a otro médico disponible del área y el sistema debe notificar inmediatamente al paciente vía **SMS / WhatsApp**. La notificación debe incluir un enlace interactivo (como un Bot) o teléfono para que, si el paciente no desea atenderse con el médico reasignado, pueda cambiar la cita a otra fecha. |
| **Condición** | `SI` el Recepcionista ejecuta la reasignación de una cita activa $C$ del médico ausente $M_1$ hacia el médico disponible $M_2$ ($M_1 \ne M_2$). |
| **Acción** | `ENTONCES` el sistema actualiza el médico de la cita a $M_2$, cambia el estado a `REPROGRAMADA` y envía un mensaje SMS/WhatsApp al teléfono del paciente con el enlace `?reprogramar=TOKEN` habilitado en el Bot de Reprogramación. |
| **Ejemplos Positivos (3)** | 1. **Positivo 1:** El Dr. Alejandro falta; Recepción reasigna la cita `CIT-2026-0002` de Laura Méndez a la Dra. Sofía Castellanos &rarr; El sistema actualiza la cita y envía SMS al `55-3011-2234` con el link `http://localhost:3000/?reprogramar=TOK-0002`.<br/>2. **Positivo 2:** La paciente Laura Méndez recibe el SMS, decide que prefiere otro día, abre el Bot de Reprogramación y cambia su cita para el martes `2026-11-24` a las `11:30` &rarr; El sistema actualiza la cita y confirma por SMS.<br/>3. **Positivo 3:** El paciente acepta al nuevo médico asignado sin modificar la fecha &rarr; Conserva su horario original con el médico suplente. |
| **Ejemplos Negativos (3)** | 1. **Negativo 1:** Recepción intenta reasignar la cita seleccionando exactamente al mismo médico ausente ($M_1 == M_2$) &rarr; Rechazado por `ERR-04`.<br/>2. **Negativo 2:** El paciente intenta reprogramar su cita desde el Bot SMS hacia un día domingo &rarr; Rechazado por `ERR-03` (solo Lunes a Viernes).<br/>3. **Negativo 3:** Intentar reasignar una cita cuyo estado ya es `ATENDIDA` &rarr; Operación no permitida. |

---

#### `RN-11`: Tarifas Oficiales, Ciclos de Honorarios cada 3 Días y Margen Farmacéutico
| Atributo | Especificación |
| :--- | :--- |
| **ID** | `RN-11` |
| **Nombre** | Esquema Tarifario por Evento, Estancia, Ciclos de 3 Días y Margen de Medicamentos |
| **Descripción** | Al ser un complejo hospitalario privado, los servicios se cuantifican bajo las siguientes tarifas oficiales: Consulta de Medicina General (o revisión rápida sin estancia): **$500.00 MXN**; Estancia en Urgencias: **$1,000.00 MXN**; Consulta de Especialidad: **$1,200.00 a $2,000.00 MXN**; Hospitalización en cama: **$200.00 MXN por día**; Honorarios médicos de seguimiento hospitalario: **1 salario del médico ($1,200-$2,000 especialista o $1,000 urgencias) por cada ciclo de 3 días**; Medicamentos: **Costo base + 15% a 20% de margen**. |
| **Condición** | `SI` el paciente concluye su consulta o es dado de alta y se genera el desglose de su cuenta en Recepción. |
| **Acción** | `ENTONCES` el sistema calcula los importes netos aplicando las tarifas oficiales, contabilizando los ciclos de 3 días en caso de hospitalización y sumando el margen farmacéutico en medicamentos. |
| **Ejemplos Positivos (3)** | 1. **Positivo 1:** Paciente acude a Consulta de Medicina General y adquiere Losartán (costo base $110 + 18% = $129.80) y Paracetamol (costo base $40 + 18% = $47.20) &rarr; Subtotal neto: `$500.00 + $129.80 + $47.20 = $677.00 MXN` (+ IVA).<br/>2. **Positivo 2:** Paciente permanece **5 días hospitalizado** con un especialista cuyos honorarios son de $2,000 &rarr; Se cobran 5 días de cama (`5 x $200 = $1,000`) + 1 ciclo completado de 3 días de honorarios (`$2,000`) = **$3,000.00 MXN** más insumos.<br/>3. **Positivo 3:** Paciente permanece **6 días hospitalizado** con especialista de $2,000 &rarr; Se cobran 6 días de cama (`6 x $200 = $1,200`) + 2 ciclos de 3 días (`2 x $2,000 = $4,000`) = **$5,200.00 MXN** (o $5,000 con 5 días de cama). |
| **Ejemplos Negativos (3)** | 1. **Negativo 1:** Cobrar $1,000 de estancia de urgencias a un paciente que solo tuvo una revisión rápida de rutina y salió inmediatamente &rarr; Incorrecto; si solo fue revisión rápida sin estancia se cobra como consulta general ($500.00).<br/>2. **Negativo 2:** Vender medicamentos en la factura al costo base de proveedor sin aplicar el margen del 15% al 20% del hospital &rarr; Incumple la regla financiera del complejo privado.<br/>3. **Negativo 3:** Omitir el cargo de honorarios médicos por ciclo de 3 días en un paciente hospitalizado por 6 días &rarr; Cálculo contable inválido. |

---

#### `RN-12`: Pago Posterior al Servicio (Al Egreso) y Requisitos de Facturación CFDI
| Atributo | Especificación |
| :--- | :--- |
| **ID** | `RN-12` |
| **Nombre** | Liquidación al Egreso Hospitalario y Emisión de Factura con Datos Fiscales |
| **Descripción** | El complejo hospitalario **no exige pago anticipado**; la cuenta se cierra, se liquida y se factura en Recepción **al momento en que el paciente egresa** (tras finalizar su consulta o contar con alta médica). La factura digital debe incluir el RFC del receptor, referencia de Constancia de Situación Fiscal, fecha de cada servicio, cantidad, costo neto unitario, honorarios, estancia e importe total en pesos mexicanos (MXN). |
| **Condición** | `SI` el paciente acude a Recepción al finalizar su atención médica para liquidar su cuenta y proporciona/confirma su RFC y Constancia de Situación Fiscal. |
| **Acción** | `ENTONCES` el sistema genera el folio de factura (`FAC-2026-XXXX`), desglosa cada concepto con su fecha, cantidad e importe neto, calcula el IVA (16%) y registra el pago con estado `PAGADA`. |
| **Ejemplos Positivos (3)** | 1. **Positivo 1:** Carlos García termina su consulta general, pasa a Recepción, confirma su RFC `GARC810514AB1` y su Constancia Fiscal `CSF-SAT-2026-99812` y paga con tarjeta &rarr; Se emite la factura `FAC-2026-0001` desglosada.<br/>2. **Positivo 2:** Paciente dado de alta de urgencias sin interconsulta (autorizado por el Médico de Urgencias) pasa a Recepción y liquida su estancia de $1,000 MXN + IVA &rarr; Factura emitida al egreso.<br/>3. **Positivo 3:** Padre dependiente (Código 4) egresa de consulta y solicita su factura con su propio RFC `GARJ560120KL8` &rarr; Factura emitida correctamente. |
| **Ejemplos Negativos (3)** | 1. **Negativo 1:** Exigir pago anticipado en Recepción como requisito para permitir que un paciente ingrese a Urgencias o a consulta &rarr; Prohibido por `RN-12` (el pago es hasta el egreso).<br/>2. **Negativo 2:** Intentar emitir una factura en Recepción sin incluir ningún concepto de servicio o con importe total en `$0.00` &rarr; Rechazado por `ERR-08`.<br/>3. **Negativo 3:** Intentar facturar el egreso de un paciente de urgencias con interconsulta cuando solo uno de los dos médicos (urgencias o especialista) ha firmado el alta &rarr; No procede el cierre de cuenta hasta que ambos médicos autoricen el alta. |

---

### 3.7 Tabla de Mensajes (`SEC-3.7`)

#### `TAB-08`: Catálogo de Mensajes de Confirmación e Información del Sistema
| ID Mensaje | Mensaje Mostrado por el Sistema |
| :--- | :--- |
| `MSG-01` | `"Paciente registrado exitosamente con folio [FOLIO]. Cartilla asignada automáticamente: [CATEGORIA_CARTILLA] ([EDAD] años)."` |
| `MSG-02` | `"Vacuna registrada exitosamente en la Cartilla Médica del paciente."` |
| `MSG-03` | `"Cita [FOLIO_CITA] agendada exitosamente. Se envió notificación SMS/WhatsApp al teléfono [TELEFONO]."` |
| `MSG-04` | `"Cita [FOLIO_CITA] reasignada a [NUEVO_MEDICO]. Notificación SMS/Bot enviada a [TELEFONO]."` |
| `MSG-05` | `"[Confirmación Bot SMS] Tu cita [FOLIO_CITA] ha sido reprogramada exitosamente para el [FECHA] de [HORA_INI] a [HORA_FIN] hrs."` |
| `MSG-06` | `"Admisión a Urgencias registrada con folio [FOLIO_URG]. El paciente pasa directamente con el Médico de Urgencias."` |
| `MSG-07` | `"Consulta [FOLIO_CONSULTA] registrada y Cartilla Médica actualizada. Se generó la Solicitud de Referencia a Especialidad [FOLIO_REF] para Recepción."` |
| `MSG-08` | `"Receta Médica [FOLIO_RECETA] expedida conforme a la norma NOM-024-SSA3-2012. Vigente para surtimiento del [FECHA_SURT] al [FECHA_VENC_72H] (72 horas)."` |
| `MSG-09` | `"Factura digital [FOLIO_FACTURA] emitida y pagada exitosamente por un total de $[TOTAL] MXN."` |
| `MSG-10` | `"Categorías de Cartilla Médica sincronizadas automáticamente conforme a la edad actual del padrón de pacientes."` |
| `MSG-11` | `"Vista de Paciente activa (RN-07): Se muestra la Cartilla Médica y el Historial de Citas (el expediente clínico es de acceso exclusivo para el personal médico)."` |
| `MSG-12` | `"Documento digital listo para impresión o exportación a PDF."` |

### 3.8 Tabla de Errores (`SEC-3.8`)

#### `TAB-09`: Catálogo de Errores del Sistema
| ID Error | Nombre (`ID + Condición + Reacción del Sistema`) | Tipo | Mensaje Mostrado al Usuario | Consecuencia en el Sistema |
| :--- | :--- | :--- | :--- | :--- |
| `ERR-01` | `ERR-01 + CURP/RFC/Datos obligatorios inválidos o duplicados + Rechazo de registro de paciente` | Validación / Integridad | `"ERR-01: La CURP o el RFC ingresados son inválidos, están incompletos o ya existe un paciente registrado con esa CURP."` | Se cancela la transacción `INSERT` en la tabla `pacientes` y se solicita corregir el campo. |
| `ERR-02` | `ERR-02 + Código de parentesco fuera del rango 1 a 5 + Bloqueo de clasificación familiar` | Regla de Negocio (`RN-01`) | `"ERR-02: El código de parentesco debe estar entre 1 (Titular) y 5 (Hermanos)."` | No se genera el folio de expediente hasta seleccionar un código válido del catálogo `cat_parentesco`. |
| `ERR-03` | `ERR-03 + Fecha u hora fuera del turno laboral o duración fuera de 15-30 min + Rechazo de agendamiento` | Regla de Negocio (`RN-03`) | `"ERR-03: Las consultas de Medicina General se agendan únicamente de Lunes a Viernes de 09:00 a 16:00 hrs con duración de 15 a 30 minutos (Especialidad: 09:00-14:00 y 15:00-20:00)."` | Se rechaza la creación o reprogramación de la cita y se conserva la agenda sin cambios. |
| `ERR-04` | `ERR-04 + Empalme de horario en agenda del médico o del paciente + Bloqueo anti-solapamiento` | Conflicto de Agenda (`RN-04`) | `"ERR-04: Conflicto de horario detectado con otra cita activa en el mismo rango horario. Las citas no pueden solaparse."` | Se devuelve código `HTTP 409 Conflict` y se impide el registro duplicado de horario. |
| `ERR-05` | `ERR-05 + Solicitud de cita de especialidad sin referencia previa del Médico General + Bloqueo de recepción` | Regla de Negocio (`RN-05`) | `"ERR-05: No se puede agendar cita de Especialidad en Recepción sin una Solicitud de Referencia previa emitida por un Médico General."` | Recepción queda impedida de guardar la cita de especialidad hasta asociar un folio `REF-2026-XXXX` válido. |
| `ERR-06` | `ERR-06 + Intento de prescribir medicamento controlado por un Médico General + Bloqueo normativo NOM-024` | Permisos / Normativo (`RN-08`) | `"ERR-06 (RN-08): Permiso denegado. El medicamento seleccionado es CONTROLADO y solo puede ser prescrito por un Médico Especialista con autorización del Director."` | Se devuelve código `HTTP 403 Forbidden`, no se genera la receta y se registra el bloqueo de seguridad sanitaria. |
| `ERR-07` | `ERR-07 + Intento de acceso a notas del expediente clínico por un Paciente o médico no asignado + Restricción de privacidad` | Seguridad / Privacidad (`RN-07`) | `"ERR-07 (RN-07): Acceso restringido. El expediente clínico detallado solo puede ser consultado por el médico tratante asignado al paciente."` | El campo `expediente_clinico` se retorna nulo (`null`) para el paciente y se filtran las consultas ajenas al médico. |
| `ERR-08` | `ERR-08 + Intento de emitir factura al egreso sin conceptos de cobro o sin RFC + Rechazo de facturación` | Validación Fiscal (`RN-12`) | `"ERR-08: Debe incluir el RFC del receptor y al menos un concepto de servicio médico o farmacéutico para emitir la factura."` | No se emite el comprobante fiscal CFDI hasta seleccionar los cargos del paciente. |
| `ERR-09` | `ERR-09 + Cupo máximo de 200 pacientes alcanzado en el turno de Urgencias + Bloqueo de admisión por saturación` | Capacidad Operativa | `"ERR-09: Se alcanzó la capacidad máxima de 200 pacientes admitidos en el turno actual de Urgencias."` | Se alerta a Recepción sobre la saturación del turno conforme al límite operativo del hospital. |
| `ERR-10` | `ERR-10 + Intento de canjear receta fuera de la ventana de 72 horas o antes de su fecha de surtimiento + Rechazo de dispensación` | Regla de Negocio (`RN-09`) | `"ERR-10: La receta médica aún no alcanza su fecha efectiva de surtimiento o ha superado su vigencia máxima de 72 horas."` | El estado de la receta pasa a `VENCIDA` o se bloquea su surtimiento anticipado. |


---

## CAPÍTULO 4: MODELADO DE CASOS DE USO

### 4.1 Diagramas de Caso de Uso por Actor (`SEC-4.1`)

#### `DCU-01`: Diagrama de Casos de Uso del Actor Recepcionista (`ACT-02`)
```mermaid
flowchart LR
    ACT02(["ACT-02 Recepcionista"])
    subgraph Modulo_Admision_Recepcion ["Módulo de Admisión y Recepción Hospitalaria"]
        CU01(["CU-01 Registrar Paciente y Asignar Cartilla Médica"])
        CU02(["CU-02 Agendar Cita de Medicina General"])
        CU03(["CU-03 Agendar Cita de Especialidad con Referencia"])
        CU04(["CU-04 Reasignar Cita por Ausencia Médica y Notificar SMS"])
        CU05(["CU-05 Registrar Admisión Inicial a Urgencias"])
        CU06(["CU-06 Liquidar Cuenta y Emitir Factura al Egreso"])
    end
    ACT02 --> CU01
    ACT02 --> CU02
    ACT02 --> CU03
    ACT02 --> CU04
    ACT02 --> CU05
    ACT02 --> CU06
```

#### `DCU-02`: Diagrama de Casos de Uso del Actor Médico General (`ACT-03`)
```mermaid
flowchart LR
    ACT03(["ACT-03 Médico General"])
    subgraph Modulo_Consulta_General ["Módulo de Consulta Externa de Medicina General"]
        CU07(["CU-07 Atender Consulta General y Actualizar Cartilla Médica"])
        CU08(["CU-08 Generar Solicitud de Referencia a Especialidad"])
        CU09(["CU-09 Expedir Receta Médica NOM-024-SSA3-2012"])
    end
    ACT03 --> CU07
    ACT03 --> CU08
    ACT03 --> CU09
    CU07 -. "<<extend>>" .-> CU08
    CU07 -. "<<include>>" .-> CU09
```

#### `DCU-03`: Diagrama de Casos de Uso del Actor Paciente (`ACT-01`)
```mermaid
flowchart LR
    ACT01(["ACT-01 Paciente"])
    subgraph Portal_Paciente ["Portal del Paciente — Cartilla y Autogestión"]
        CU10(["CU-10 Consultar Cartilla Médica, Historial de Citas y Reprogramar por Bot SMS"])
    end
    ACT01 --> CU10
```

---

### 4.2 Especificación de los Casos de Uso de los Actores Asignados (`SEC-4.2`)

---

#### Ficha de Caso de Uso `CU-01`: Registrar Paciente y Asignar Cartilla Médica
| Elemento | Especificación |
| :--- | :--- |
| **Identificador y Nombre** | `CU-01` — Registrar Paciente y Asignar Cartilla Médica |
| **Actor** | `ACT-02` Recepcionista |
| **Descripción** | El Recepcionista da de alta a un nuevo paciente (titular o beneficiario familiar) capturando sus datos personales, CURP, RFC con homoclave y código numérico de parentesco (`1` a `5`). El sistema calcula automáticamente su edad y le asigna la categoría correspondiente de Cartilla Médica Digital (`<12`, `12-17`, `18-39`, `40-64` o `>=65` años). |
| **Datos de Entrada** | Nombre completo, CURP (18 caracteres), RFC con homoclave (13 caracteres), Código de Parentesco (`1` Titular, `2` Cónyuge, `3` Hijos, `4` Padres, `5` Hermanos), CURP del titular (si aplica), Fecha de nacimiento, Sexo, Tipo de sangre, Peso (kg), Talla (cm), Teléfono celular, Contacto de emergencia, Dirección, Padecimientos crónicos y Alergias. |
| **Datos de Salida** | Folio único de expediente (`EXP-<CURP6>-<PARENTESCO>`), Categoría automática de Cartilla Médica asignada, Edad calculada y mensaje de confirmación `MSG-01`. |
| **Precondición** | El Recepcionista ha ingresado al Panel de Recepción (`ACT-02`) y los catálogos `cat_parentesco` y `cat_categoria_cartilla` están activos en la base de datos. |
| **Postcondición** | El paciente queda almacenado en la tabla `pacientes` con su Cartilla Médica Digital inicializada y disponible para agendar citas o ingresar a urgencias. |
| **Error Asociado (ID y Nombre)** | `ERR-01`: `ERR-01 + CURP/RFC/Datos obligatorios inválidos o duplicados + Rechazo de registro de paciente`<br/>`ERR-02`: `ERR-02 + Código de parentesco fuera del rango 1 a 5 + Bloqueo de clasificación familiar` |
| **Reglas de Negocio y Requerimientos Asociados** | Reglas de Negocio: `RN-01`, `RN-02`<br/>Requerimientos: `RF-02`, `RF-03`, `RNF-04`, `RNF-05` |
| **Criterios de Aceptación** | - **`CA-CU01-01`:** Si se ingresa una CURP válida no duplicada, RFC con homoclave y código de parentesco entre 1 y 5, el sistema debe generar el folio `EXP-XXXXXX-N` y mostrar el mensaje `MSG-01`.<br/>- **`CA-CU01-02`:** El sistema debe clasificar automáticamente la Cartilla Médica según la edad: `<12` Infantes, `12-17` Adolescentes, `18-39` Adultos jóvenes, `40-64` Adultos de mediana edad y `>=65` Adultos mayores.<br/>- **`CA-CU01-03`:** Si la CURP está duplicada o incompleta, el sistema debe rechazar el registro y mostrar `ERR-01`. |
| **Trayectoria Principal** | 1. El Actor `ACT-02` selecciona la pestaña *"1. Registro de Pacientes (CURP/Cartilla)"*.<br/>2. El Actor captura nombre completo, CURP, RFC con homoclave, código de parentesco (`1` a `5`), fecha de nacimiento, peso, talla, dirección y teléfono.<br/>3. El Actor presiona el botón *"Registrar Paciente y Generar Cartilla"*.<br/>4. El Sistema valida el formato y unicidad de la CURP, la presencia del RFC y que el código de parentesco pertenezca a `[1..5]` (`RN-01`).<br/>5. El Sistema calcula la edad exacta del paciente y determina automáticamente el identificador de categoría de Cartilla Médica (`RN-02`).<br/>6. El Sistema genera el folio `EXP-<CURP6>-<COD>`, inserta el registro en la tabla `pacientes` y despliega el mensaje `MSG-01`. |
| **Trayectorias Alternativas** | - **Alternativa 4a (CURP duplicada o inválida):** En el paso 4, si la CURP ya existe en la base de datos o tiene menos de 10 caracteres, el Sistema aborta el guardado y muestra `ERR-01`.<br/>- **Alternativa 4b (Parentesco inválido):** Si el código de parentesco no está entre 1 y 5, el Sistema muestra `ERR-02`. |

##### Mock Up `MOCK-01` (`CU-01`)
```text
+-----------------------------------------------------------------------------------+
| COMPLEJO HOSPITALARIO ESCOM | Panel de Recepción (ACT-02)                         |
+-----------------------------------------------------------------------------------+
| [1. Registro de Pacientes] [2. Agendar Citas] [3. Urgencias] [4. Facturación]     |
+-----------------------------------------------------------------------------------+
| ALTA DE PACIENTE Y ASIGNACIÓN AUTOMÁTICA DE CARTILLA MÉDICA (RN-01 / RN-02)       |
|                                                                                   |
| Nombre Completo: [ Ana Sofía López Díaz          ]  CURP: [ LODA950412MDFRRL08 ]  |
| RFC Homoclave:   [ LODA950412AB3                 ]  Parentesco: [ 1 - Titular v]  |
| Fecha Nac.:      [ 1995-04-12 ] (Calcula Cartilla)  Sexo: [ Femenino (F)      v]  |
| Tipo Sangre:     [ O+ v]   Peso (kg): [ 64.5 ]      Talla (cm): [ 165.0 ]         |
| Teléfono SMS:    [ 55-1234-5678 ]                   Domicilio:  [ Av. Reforma  ]  |
| Padecimientos:   [ Ninguno                       ]  Alergias:   [ Ninguna      ]  |
|                                                                                   |
| [ + Registrar Paciente y Generar Cartilla ]                                       |
+-----------------------------------------------------------------------------------+
| [MSG-01] Paciente registrado con folio EXP-LODA95-1. Cartilla: Adultos Jóvenes.   |
+-----------------------------------------------------------------------------------+
```

---

#### Ficha de Caso de Uso `CU-02`: Agendar Cita de Medicina General
| Elemento | Especificación |
| :--- | :--- |
| **Identificador y Nombre** | `CU-02` — Agendar Cita de Medicina General |
| **Actor** | `ACT-02` Recepcionista |
| **Descripción** | El Recepcionista agenda una cita de Consulta de Medicina General para un paciente registrado, asignando un Médico General dentro del horario de Lunes a Viernes de 09:00 a 16:00 horas, con duración de 15 a 30 minutos y sin solapamiento de horario. El sistema envía notificación SMS/WhatsApp al paciente. |
| **Datos de Entrada** | Tipo de cita (`GENERAL`), ID del Paciente, ID del Médico General, Fecha de la cita, Hora de inicio, Duración en minutos (`15`, `20` o `30`) y Motivo de la consulta. |
| **Datos de Salida** | Folio de cita (`CIT-2026-XXXX`), Hora de finalización calculada, Notificación SMS registrada con link de Bot y mensaje `MSG-03`. |
| **Precondición** | El paciente y el médico general existen y se encuentran activos en la base de datos. |
| **Postcondición** | Se crea un registro en la tabla `citas` con estado `PROGRAMADA` y se inserta la notificación enviada al celular del paciente en `notificaciones_sms`. |
| **Error Asociado (ID y Nombre)** | `ERR-03`: `ERR-03 + Fecha u hora fuera del turno laboral o duración fuera de 15-30 min + Rechazo de agendamiento`<br/>`ERR-04`: `ERR-04 + Empalme de horario en agenda del médico o del paciente + Bloqueo anti-solapamiento` |
| **Reglas de Negocio y Requerimientos Asociados** | Reglas de Negocio: `RN-03`, `RN-04`, `RN-10`<br/>Requerimientos: `RF-05`, `RF-06`, `RF-09` |
| **Criterios de Aceptación** | - **`CA-CU02-01`:** El sistema debe permitir agendar citas generales únicamente de Lunes a Viernes entre las 09:00 y las 16:00 hrs con duración de 15 a 30 minutos.<br/>- **`CA-CU02-02`:** Si el médico o el paciente ya tienen una cita que se empalma con el horario solicitado en la misma fecha, el sistema debe rechazar la cita con `ERR-04`.<br/>- **`CA-CU02-03`:** Al agendar la cita exitosamente, el sistema debe registrar y despachar una notificación SMS/WhatsApp al teléfono del paciente (`MSG-03`). |
| **Trayectoria Principal** | 1. El Actor `ACT-02` abre la pestaña *"2. Agendar y Reasignar Citas"* y selecciona tipo *"Consulta de Medicina General"*.<br/>2. El Actor selecciona al paciente, al médico general, la fecha (Lunes a Viernes), hora de inicio, duración (15 a 30 min) y motivo de consulta.<br/>3. El Actor presiona *"Programar Cita y Enviar SMS al Paciente"*.<br/>4. El Sistema valida que la fecha sea de Lunes a Viernes, que el rango `[hora_inicio, hora_fin]` esté dentro de `09:00 a 16:00` y que la duración esté entre 15 y 30 minutos (`RN-03`).<br/>5. El Sistema verifica en la tabla `citas` que no exista solapamiento horario para ese médico ni para ese paciente en la fecha indicada (`RN-04`).<br/>6. El Sistema guarda la cita con folio `CIT-2026-XXXX`, genera la notificación SMS en `notificaciones_sms` y muestra `MSG-03`. |
| **Trayectorias Alternativas** | - **Alternativa 4a (Horario o día inválido):** Si la fecha cae en fin de semana o el horario excede el turno `09:00-16:00`, el Sistema devuelve `ERR-03`.<br/>- **Alternativa 5a (Cita solapada):** Si existe intersección de horario con otra cita activa, el Sistema devuelve `ERR-04` (`HTTP 409`). |

##### Mock Up `MOCK-02` (`CU-02`)
```text
+-----------------------------------------------------------------------------------+
| AGENDAR CITA MÉDICA (CU-02)                                   [RN-03 | RN-04]     |
+-----------------------------------------------------------------------------------+
| Tipo de Cita:  [ Consulta de Medicina General (09:00 a 16:00 L-V)              v] |
| Paciente:      [ EXP-MEPL92-2 — Laura Méndez Pérez (34 años)                   v] |
| Médico Gral.:  [ Dr. Alejandro Ramírez Mendoza (09:00-16:00)                   v] |
| Fecha (L-V):   [ 2026-11-23 ]   Hora Inicio: [ 10:30 ]   Duración: [ 20 min    v] |
| Motivo:        [ Revisión general y control faríngeo                            ] |
|                                                                                   |
| [ Programar Cita y Enviar SMS al Paciente ]                                       |
+-----------------------------------------------------------------------------------+
| [MSG-03] Cita CIT-2026-0005 agendada. Notificación SMS enviada al 55-3011-2234.   |
+-----------------------------------------------------------------------------------+
```

---

#### Ficha de Caso de Uso `CU-03`: Agendar Cita de Especialidad con Referencia
| Elemento | Especificación |
| :--- | :--- |
| **Identificador y Nombre** | `CU-03` — Agendar Cita de Especialidad con Referencia |
| **Actor** | `ACT-02` Recepcionista |
| **Descripción** | El Recepcionista agenda una cita de primera vez con un Médico Especialista seleccionando obligatoriamente una Solicitud de Referencia emitida previamente por un Médico General y asignando horario dentro de los dos turnos de especialidad (09:00 a 14:00 o 15:00 a 20:00 L-V). |
| **Datos de Entrada** | Tipo de cita (`ESPECIALIDAD`), Folio/ID de Solicitud de Referencia (`id_referencia_origen`), ID del Paciente referido, ID del Médico Especialista, Fecha (L-V), Hora de inicio, Duración (15-30 min) y Motivo. |
| **Datos de Salida** | Folio de cita de especialidad (`CIT-2026-XXXX`), actualización del estado de la referencia a `CITA_AGENDADA`, notificación SMS y mensaje `MSG-03`. |
| **Precondición** | Debe existir una Solicitud de Referencia en estado `PENDIENTE_CITA` emitida previamente por un Médico General en la tabla `referencias_especialidad`. |
| **Postcondición** | La cita de especialidad queda programada sin solapamientos y la orden de referencia queda marcada como `CITA_AGENDADA`. |
| **Error Asociado (ID y Nombre)** | `ERR-05`: `ERR-05 + Solicitud de cita de especialidad sin referencia previa del Médico General + Bloqueo de recepción`<br/>`ERR-03`: `ERR-03 + Fecha u hora fuera del turno laboral o duración fuera de 15-30 min + Rechazo de agendamiento`<br/>`ERR-04`: `ERR-04 + Empalme de horario en agenda del médico o del paciente + Bloqueo anti-solapamiento` |
| **Reglas de Negocio y Requerimientos Asociados** | Reglas de Negocio: `RN-04`, `RN-05`, `RN-06`<br/>Requerimientos: `RF-06`, `RF-07`, `RF-09` |
| **Criterios de Aceptación** | - **`CA-CU03-01`:** Si el Recepcionista intenta agendar una cita de Especialidad sin asociar una Solicitud de Referencia previa del Médico General, el sistema debe bloquear la operación y mostrar `ERR-05`.<br/>- **`CA-CU03-02`:** El horario de la cita de especialidad debe ubicarse dentro del turno matutino (`09:00-14:00`) o vespertino (`15:00-20:00`) de Lunes a Viernes.<br/>- **`CA-CU03-03`:** Al confirmarse la cita, el estado de la referencia asociada debe actualizarse a `CITA_AGENDADA`. |
| **Trayectoria Principal** | 1. El Actor `ACT-02` selecciona tipo de cita *"Consulta de Especialidad"* en el formulario de agenda.<br/>2. El Sistema habilita el selector obligatorio *"Solicitud de Referencia del Médico General (RN-05)"*.<br/>3. El Actor selecciona la referencia pendiente (ej. `REF-2026-0001 · Carlos García -> Cardiología`), elige al Médico Especialista, la fecha y hora dentro de `09:00-14:00` o `15:00-20:00`.<br/>4. El Actor presiona *"Programar Cita y Enviar SMS al Paciente"*.<br/>5. El Sistema valida la existencia y correspondencia de la referencia (`RN-05`), el horario de especialidad y la ausencia de traslapes (`RN-04`).<br/>6. El Sistema registra la cita, cambia la referencia a `CITA_AGENDADA`, envía el SMS al paciente y muestra `MSG-03`. |
| **Trayectorias Alternativas** | - **Alternativa 5a (Sin referencia previa):** Si no se envía `id_referencia_origen` o la referencia no pertenece al paciente, el Sistema bloquea el registro con `ERR-05`.<br/>- **Alternativa 5b (Fuera de turno de especialidad):** Si se elige las `14:30` hrs o después de las `20:00` hrs, el Sistema devuelve `ERR-03`. |

##### Mock Up `MOCK-03` (`CU-03`)
```text
+-----------------------------------------------------------------------------------+
| AGENDAR CITA DE ESPECIALIDAD CON REFERENCIA PREVIA (CU-03)            [RN-05]     |
+-----------------------------------------------------------------------------------+
| Tipo de Cita:  [ Consulta de Especialidad (Requiere Solicitud de Referencia)   v] |
| +-------------------------------------------------------------------------------+ |
| | Solicitud de Referencia del Médico General (Obligatoria por RN-05):           | |
| | [ REF-2026-0001 · Carlos García Rodríguez -> Cardiología (Dr. Alejandro)   v] | |
| +-------------------------------------------------------------------------------+ |
| Paciente:      [ EXP-GARC81-1 — Carlos García Rodríguez                        v] |
| Especialista:  [ Dr. Roberto Villanueva Silva (Especialista en Cardiología)    v] |
| Fecha (L-V):   [ 2026-11-24 ]   Hora Inicio: [ 11:00 ]   Duración: [ 30 min    v] |
| Motivo:        [ Valoración cardiológica por referencia REF-2026-0001           ] |
|                                                                                   |
| [ Programar Cita y Enviar SMS al Paciente ]                                       |
+-----------------------------------------------------------------------------------+
```

---

#### Ficha de Caso de Uso `CU-04`: Reasignar Cita por Ausencia Médica y Notificar SMS
| Elemento | Especificación |
| :--- | :--- |
| **Identificador y Nombre** | `CU-04` — Reasignar Cita por Ausencia Médica y Notificar SMS |
| **Actor** | `ACT-02` Recepcionista |
| **Descripción** | Ante la inasistencia o falta de un médico, el Recepcionista reasigna la cita del paciente a otro médico disponible del área. El sistema actualiza la cita y envía automáticamente un mensaje SMS/WhatsApp al paciente con un enlace (Bot) para que pueda cambiar la fecha si no desea atenderse con el médico reasignado. |
| **Datos de Entrada** | ID de la Cita activa (`id_cita`) e ID del Nuevo Médico disponible (`id_nuevo_medico`). |
| **Datos de Salida** | Cita actualizada con el nuevo médico y estado `REPROGRAMADA`, mensaje SMS con enlace de autogestión `http://localhost:3000/?reprogramar=TOKEN` y mensaje `MSG-04`. |
| **Precondición** | Existe una cita en estado `PROGRAMADA` o `REPROGRAMADA` y al menos otro médico activo en el área. |
| **Postcondición** | La cita queda vinculada al médico suplente y el paciente recibe en su bandeja SMS el enlace del Bot para confirmar o reprogramar. |
| **Error Asociado (ID y Nombre)** | `ERR-04`: `ERR-04 + Empalme de horario en agenda del médico o del paciente + Bloqueo anti-solapamiento` |
| **Reglas de Negocio y Requerimientos Asociados** | Reglas de Negocio: `RN-10`<br/>Requerimientos: `RF-08`, `RF-09` |
| **Criterios de Aceptación** | - **`CA-CU04-01`:** El sistema debe exigir que el nuevo médico seleccionado sea distinto al médico ausente titular de la cita.<br/>- **`CA-CU04-02`:** Al confirmar la reasignación, el sistema debe generar automáticamente una notificación SMS/WhatsApp que incluya el nombre del nuevo médico y el enlace único del Bot de reprogramación (`MSG-04`). |
| **Trayectoria Principal** | 1. El Actor `ACT-02` ubica la tarjeta *"Reasignación por Ausencia de Médico (CU-04)"*.<br/>2. El Actor selecciona la cita activa del médico ausente y elige del listado al nuevo médico disponible.<br/>3. El Actor presiona *"Ejecutar Reasignación y Enviar Link SMS"*.<br/>4. El Sistema verifica que el médico destino sea diferente al médico original y actualiza `id_medico` y el estado a `REPROGRAMADA` (`RN-10`).<br/>5. El Sistema genera y envía el mensaje SMS con el link del Bot de autogestión y despliega `MSG-04`. |
| **Trayectorias Alternativas** | - **Alternativa 4a (Mismo médico seleccionado):** Si el Recepcionista selecciona al mismo médico que ya tenía la cita, el Sistema rechaza la operación con `ERR-04`. |

##### Mock Up `MOCK-04` (`CU-04`)
```text
+-----------------------------------------------------------------------------------+
| REASIGNACIÓN POR AUSENCIA DE MÉDICO (CU-04)                    [RN-10 · Bot SMS]  |
+-----------------------------------------------------------------------------------+
| Cita Activa a Reasignar:                                                          |
| [ CIT-2026-0002 · Laura Méndez (2026-11-20 10:00) — Dr. Alejandro Ramírez      v] |
| Nuevo Médico Disponible en el Área:                                               |
| [ Dra. Sofía Castellanos Vega (GENERAL)                                        v] |
|                                                                                   |
| [ Ejecutar Reasignación y Enviar Link SMS ]                                       |
+-----------------------------------------------------------------------------------+
| SMS Enviado: "[ALERTA SMS/BOT Hospital] Hola Laura Méndez, por ausencia médica    |
| tu cita CIT-2026-0002 fue reasignada a Dra. Sofía Castellanos. Para cambiar de    |
| fecha ingresa a: http://localhost:3000/?reprogramar=TOK-0002"                     |
+-----------------------------------------------------------------------------------+
```

---

#### Ficha de Caso de Uso `CU-05`: Registrar Admisión Inicial a Urgencias
| Elemento | Especificación |
| :--- | :--- |
| **Identificador y Nombre** | `CU-05` — Registrar Admisión Inicial a Urgencias |
| **Actor** | `ACT-02` Recepcionista |
| **Descripción** | Cuando un paciente arriba al hospital solicitando atención de Urgencias (sin cita previa), pasa por Recepción/Administración donde se registran sus padecimientos previos, el nombre y teléfono de un familiar responsable, el motivo por el cual llegó a urgencias y su triaje inicial para canalizarlo inmediatamente con el Médico de Urgencias. |
| **Datos de Entrada** | ID del Paciente, Padecimientos crónicos/antecedentes reportados, Motivo de ingreso a urgencias, Nombre del responsable, Teléfono del responsable y Triaje inicial (`VERDE`, `NARANJA` o `ROJO`). |
| **Datos de Salida** | Folio de admisión a urgencias (`URG-2026-XXXX`), contador de ocupación del turno actualizado (`N / 200`) y mensaje `MSG-06`. |
| **Precondición** | El turno actual de urgencias tiene menos de 200 pacientes admitidos. |
| **Postcondición** | Se registra el ingreso en `admisiones_urgencias` con estado `EN_VALORACION` para atención inmediata por el Médico de Urgencias. |
| **Error Asociado (ID y Nombre)** | `ERR-09`: `ERR-09 + Cupo máximo de 200 pacientes alcanzado en el turno de Urgencias + Bloqueo de admisión por saturación`<br/>`ERR-01`: `ERR-01 + CURP/RFC/Datos obligatorios inválidos o duplicados + Rechazo de registro de paciente` |
| **Reglas de Negocio y Requerimientos Asociados** | Reglas de Negocio: `RN-11`, `RN-12`<br/>Requerimientos: `RF-10`, `RNF-06` |
| **Criterios de Aceptación** | - **`CA-CU05-01`:** El sistema debe permitir registrar el ingreso a urgencias sin requerir cita previa, exigiendo paciente, padecimientos, motivo de urgencia y nombre/teléfono del responsable.<br/>- **`CA-CU05-02`:** El sistema debe verificar que no se supere el límite máximo de 200 pacientes admitidos por turno en urgencias (`ERR-09`). |
| **Trayectoria Principal** | 1. El Actor `ACT-02` abre la pestaña *"3. Admisión a Urgencias (Sin Cita)"*.<br/>2. El Actor selecciona al paciente, captura sus padecimientos reportados, motivo de llegada a urgencias, nombre y teléfono del responsable y clasificación de triaje.<br/>3. El Actor presiona *"Registrar Ingreso a Urgencias y Canalizar a Médico"*.<br/>4. El Sistema verifica que el número de admisiones del turno sea menor a 200.<br/>5. El Sistema genera el folio `URG-2026-XXXX`, guarda el registro y muestra `MSG-06`. |
| **Trayectorias Alternativas** | - **Alternativa 4a (Turno de urgencias saturado):** Si ya existen 200 pacientes registrados en el turno, el Sistema muestra `ERR-09`. |

##### Mock Up `MOCK-05` (`CU-05`)
```text
+-----------------------------------------------------------------------------------+
| REGISTRO DE ADMISIÓN A URGENCIAS SIN CITA PREVIA (CU-05)     [Ocupación: 1 / 200] |
+-----------------------------------------------------------------------------------+
| Paciente:               [ EXP-GARJ56-4 — Jorge García Hernández (70 años)      v] |
| Padecimientos Crónicos: [ Diabetes Mellitus Tipo 2                              ] |
| Motivo de Urgencia:     [ Descompensación glucémica aguda y mareo intenso       ] |
| Nombre Responsable:     [ Carlos García Rodríguez (Hijo)                        ] |
| Teléfono Responsable:   [ 55-3011-2233 ]                                          |
| Triaje Inicial:         [ Naranja — En observación / Riesgo de recaída         v] |
|                                                                                   |
| [ ! Registrar Ingreso a Urgencias y Canalizar a Médico ]                          |
+-----------------------------------------------------------------------------------+
```

---

#### Ficha de Caso de Uso `CU-06`: Liquidar Cuenta y Emitir Factura al Egreso
| Elemento | Especificación |
| :--- | :--- |
| **Identificador y Nombre** | `CU-06` — Liquidar Cuenta y Emitir Factura al Egreso |
| **Actor** | `ACT-02` Recepcionista |
| **Descripción** | Al egresar el paciente (tras finalizar su consulta o contar con alta médica), acude a Recepción donde se calcula el desglose de servicios recibidos (Consulta General $500, Urgencias $1,000, Especialidad $1,200-$2,000, Hospitalización $200/día + ciclos de 3 días de honorarios médicos, y medicamentos con margen del 15%-20%), se procesa el pago y se emite la Factura Digital CFDI con RFC y Constancia de Situación Fiscal. |
| **Datos de Entrada** | ID del Paciente, RFC de facturación, Referencia de Constancia de Situación Fiscal, Método de pago y lista de conceptos devengados (tipo de servicio, días de estancia, cantidad y costo unitario). |
| **Datos de Salida** | Folio de factura (`FAC-2026-XXXX`), desglose fiscal de conceptos (`factura_conceptos`), Subtotal, IVA (16%), Total en MXN, vista imprimible CFDI y mensaje `MSG-09`. |
| **Precondición** | El paciente ha concluido su atención médica (no se cobra por anticipado conforme a `RN-12`). |
| **Postcondición** | La factura y sus conceptos quedan almacenados en `facturas` y `factura_conceptos` con estado `PAGADA`. |
| **Error Asociado (ID y Nombre)** | `ERR-08`: `ERR-08 + Intento de emitir factura al egreso sin conceptos de cobro o sin RFC + Rechazo de facturación` |
| **Reglas de Negocio y Requerimientos Asociados** | Reglas de Negocio: `RN-11`, `RN-12`<br/>Requerimientos: `RF-16`, `RNF-07` |
| **Criterios de Aceptación** | - **`CA-CU06-01`:** El sistema debe aplicar las tarifas oficiales: $500 Medicina General, $1,000 Urgencias, $1,200-$2,000 Especialidad y $200/día de hospitalización más un ciclo de honorarios médicos por cada 3 días de estancia (`RN-11`).<br/>- **`CA-CU06-02`:** La factura emitida debe incluir RFC, referencia de Constancia de Situación Fiscal, fecha de cada servicio, cantidad, costo neto unitario, subtotal, IVA y total (`RN-12`).<br/>- **`CA-CU06-03`:** Si no se selecciona ningún concepto de cobro, el sistema debe mostrar `ERR-08`. |
| **Trayectoria Principal** | 1. El Actor `ACT-02` abre la pestaña *"4. Pagos y Facturación al Egreso"*.<br/>2. El Actor selecciona al paciente que egresa; el Sistema autocompleta su RFC con homoclave.<br/>3. El Actor verifica la Constancia de Situación Fiscal, selecciona el método de pago y marca los servicios devengados (consulta general, urgencias, especialidad o días de hospitalización).<br/>4. El Actor presiona *"Liquidar Cuenta y Generar Factura CFDI"*.<br/>5. El Sistema calcula automáticamente los ciclos de 3 días de honorarios médicos (si hubo hospitalización), suma los importes netos, calcula el IVA (16%) y el total (`RN-11`, `RN-12`).<br/>6. El Sistema guarda la factura en `facturas` y `factura_conceptos`, muestra `MSG-09` y habilita el comprobante CFDI para impresión/PDF. |
| **Trayectorias Alternativas** | - **Alternativa 5a (Sin conceptos de cobro):** Si la lista de conceptos está vacía, el Sistema rechaza la emisión y muestra `ERR-08`. |

##### Mock Up `MOCK-06` (`CU-06`)
```text
+-----------------------------------------------------------------------------------+
| EMISIÓN DE CUENTA Y FACTURA DIGITAL AL EGRESO (CU-06)         [RN-11 | RN-12]     |
+-----------------------------------------------------------------------------------+
| Paciente que Egresa: [ EXP-GARC81-1 — Carlos García Rodríguez                  v] |
| RFC Facturación:     [ GARC810514AB1 ]   Constancia Fiscal: [ CSF-SAT-2026-99812] |
| Método de Pago:      [ Tarjeta de Crédito / Débito                             v] |
|-----------------------------------------------------------------------------------|
| Conceptos Devengados al Egreso:                                                   |
| [x] Consulta de Medicina General .................................... $500.00 MXN |
| [ ] Estancia en Urgencias ......................................... $1,000.00 MXN |
| [x] Días de Hospitalización ($200/día + Honorarios cada 3 días): [ 5 ] días       |
|     -> 5 días cama ($1,000.00) + 1 ciclo de 3 días honorarios ($1,800.00)         |
|                                                                                   |
| [ Liquidar Cuenta y Generar Factura CFDI ]                                        |
+-----------------------------------------------------------------------------------+
```

---

#### Ficha de Caso de Uso `CU-07`: Atender Consulta General y Actualizar Cartilla Médica
| Elemento | Especificación |
| :--- | :--- |
| **Identificador y Nombre** | `CU-07` — Atender Consulta General y Actualizar Cartilla Médica |
| **Actor** | `ACT-03` Médico General |
| **Descripción** | El Médico General revisa su agenda de citas del día (viendo únicamente a sus propios pacientes asignados por `RN-07`), atiende al paciente capturando signos vitales, peso, talla, síntomas subjetivos, exploración física, diagnóstico y plan de tratamiento. El sistema guarda la nota clínica en el expediente, marca la cita como `ATENDIDA` y actualiza automáticamente el peso, talla e historial en la Cartilla Médica del paciente. |
| **Datos de Entrada** | ID de la Cita asignada, Peso actual (kg), Talla actual (cm), Presión arterial (mmHg), Temperatura (°C), Frecuencia cardíaca (lpm), Síntomas subjetivos, Exploración física, Diagnóstico clínico (CIE-10) y Plan de tratamiento. |
| **Datos de Salida** | Folio de consulta (`CON-2026-XXXX`), actualización de estado de la cita a `ATENDIDA`, sincronización de peso y talla en `pacientes` (Cartilla Médica) y mensaje `MSG-07`. |
| **Precondición** | El Médico General ha seleccionado su perfil en turno y cuenta con al menos una cita en estado `PROGRAMADA` o `REPROGRAMADA`. |
| **Postcondición** | La nota médica queda registrada en `consultas_medicas`, la Cartilla Médica del paciente refleja su nuevo peso y talla y la consulta queda lista para expedir receta o referencia. |
| **Error Asociado (ID y Nombre)** | `ERR-01`: `ERR-01 + CURP/RFC/Datos obligatorios inválidos o duplicados + Rechazo de registro de paciente`<br/>`ERR-07`: `ERR-07 + Intento de acceso a notas del expediente clínico por un Paciente o médico no asignado + Restricción de privacidad` |
| **Reglas de Negocio y Requerimientos Asociados** | Reglas de Negocio: `RN-02`, `RN-07`<br/>Requerimientos: `RF-04`, `RF-11`, `RF-12`, `RNF-01` |
| **Criterios de Aceptación** | - **`CA-CU07-01`:** El Médico General solo debe visualizar en su agenda y listado de expedientes a los pacientes que tiene asignados a su cargo (`RN-07`).<br/>- **`CA-CU07-02`:** Al guardar la consulta con diagnóstico y signos vitales, el sistema debe cambiar el estado de la cita a `ATENDIDA` y actualizar el peso y la talla en la Cartilla Médica del paciente. |
| **Trayectoria Principal** | 1. El Actor `ACT-03` ingresa al *"Consultorio de Medicina General"* y selecciona su perfil de Médico en Turno.<br/>2. El Sistema filtra y muestra exclusivamente las citas asignadas a dicho médico (`RN-07`).<br/>3. El Actor hace clic en *"Atender"* sobre la cita programada.<br/>4. El Actor registra peso, talla, presión arterial, temperatura, síntomas, exploración física, diagnóstico clínico y plan de tratamiento.<br/>5. El Actor presiona *"Guardar Consulta en Expediente y Actualizar Cartilla"*.<br/>6. El Sistema inserta la nota en `consultas_medicas`, cambia la cita a `ATENDIDA`, actualiza peso y talla en la Cartilla Médica del paciente y muestra `MSG-07`. |
| **Trayectorias Alternativas** | - **Alternativa 5a (Campos clínicos incompletos):** Si el médico omite el diagnóstico, síntomas o plan de tratamiento, el Sistema solicita completarlos con `ERR-01`. |

##### Mock Up `MOCK-07` (`CU-07`)
```text
+-----------------------------------------------------------------------------------+
| CONSULTORIO DE MEDICINA GENERAL (ACT-03) | Médico: [ Dr. Alejandro Ramírez     v] |
+-----------------------------------------------------------------------------------+
| NOTA DE CONSULTA MÉDICA Y ACTUALIZACIÓN DE CARTILLA (CU-07)           [RN-07]     |
| Cita a Atender: [ CIT-2026-0002 — Laura Méndez Pérez (2026-11-20 10:00)        v] |
| Peso (kg): [ 62.0 ]  Talla (cm): [ 163.0 ]  TA (mmHg): [ 118/76 ]  Temp: [ 37.8 ] |
| Síntomas:     [ Odinofagia intensa, fiebre de 37.8°C y malestar general         ] |
| Exploración:  [ Orofaringe hiperémica con exudado amigdalino bilateral          ] |
| Diagnóstico:  [ Faringoamigdalitis aguda bacteriana (CIE-10: J02.9)             ] |
| Tratamiento:  [ Antibioticoterapia por 7 días, hidratación y antipirético       ] |
|                                                                                   |
| [ Guardar Consulta en Expediente y Actualizar Cartilla ]                          |
+-----------------------------------------------------------------------------------+
```

---

#### Ficha de Caso de Uso `CU-08`: Generar Solicitud de Referencia a Especialidad
| Elemento | Especificación |
| :--- | :--- |
| **Identificador y Nombre** | `CU-08` — Generar Solicitud de Referencia a Especialidad |
| **Actor** | `ACT-03` Médico General |
| **Descripción** | Durante la atención de una consulta general, si el Médico General determina que el paciente requiere valoración por un especialista, marca la opción de referencia y selecciona una de las 22 especialidades médicas del catálogo hospitalario, indicando prioridad y justificación clínica para que Recepción pueda agendarle la cita de especialidad. |
| **Datos de Entrada** | ID de la Consulta General, ID de la Especialidad Destino (catálogo de 22 especialidades), Prioridad (`NORMAL`, `ALTA`, `URGENTE`) y Motivo/Resumen clínico de referencia. |
| **Datos de Salida** | Folio de referencia (`REF-2026-XXXX`) con estado `PENDIENTE_CITA` visible inmediatamente en el panel de Recepción y mensaje `MSG-07`. |
| **Precondición** | El Médico General se encuentra registrando la consulta médica del paciente (`CU-07`). |
| **Postcondición** | Se crea un registro en `referencias_especialidad` que habilita a Recepción para ejecutar el caso de uso `CU-03`. |
| **Error Asociado (ID y Nombre)** | `ERR-05`: `ERR-05 + Solicitud de cita de especialidad sin referencia previa del Médico General + Bloqueo de recepción` |
| **Reglas de Negocio y Requerimientos Asociados** | Reglas de Negocio: `RN-05`, `RN-06`<br/>Requerimientos: `RF-07`, `RF-13` |
| **Criterios de Aceptación** | - **`CA-CU08-01`:** El selector de especialidades debe ofrecer al menos 20 especialidades médicas activas (22 configuradas en el sistema conforme a `RN-06`).<br/>- **`CA-CU08-02`:** Al guardar la consulta con referencia activa, el sistema debe generar un folio `REF-2026-XXXX` en estado `PENDIENTE_CITA` disponible para Recepción (`RN-05`). |
| **Trayectoria Principal** | 1. Durante el registro de la consulta (`CU-07`), el Actor `ACT-03` activa la casilla *"¿Referir paciente a Consulta de Especialidad? (CU-08)"*.<br/>2. El Sistema despliega el catálogo de las 22 Especialidades Médicas del hospital (`RN-06`).<br/>3. El Actor selecciona la especialidad destino (ej. `ESP-01 Cardiología`), la prioridad (`ALTA`) y escribe el motivo clínico de envío.<br/>4. El Actor guarda la consulta.<br/>5. El Sistema registra la consulta y genera automáticamente la orden `REF-2026-XXXX` en `referencias_especialidad` con estado `PENDIENTE_CITA`, mostrando `MSG-07`. |
| **Trayectorias Alternativas** | - **Alternativa 1a (No requiere especialidad):** Si el padecimiento se resuelve en medicina general, el médico deja desmarcada la casilla y solo se guarda la consulta general. |

##### Mock Up `MOCK-08` (`CU-08`)
```text
+-----------------------------------------------------------------------------------+
| ORDEN DE REFERENCIA A ESPECIALIDAD MÉDICA (CU-08)             [RN-05 | RN-06]     |
+-----------------------------------------------------------------------------------+
| [x] ¿Referir paciente a Consulta de Especialidad? (Genera orden para Recepción)   |
|                                                                                   |
| Especialidad Destino (22 disponibles): [ ESP-01 — Cardiología ($1,800 MXN)     v] |
| Prioridad Clínica:                     [ Alta / Preferente                     v] |
| Motivo de Envío a Especialidad:        [ HAS persistente 145/92 mmHg           ]  |
+-----------------------------------------------------------------------------------+
| [MSG-07] Se generó la Solicitud de Referencia REF-2026-0001 para Recepción.       |
+-----------------------------------------------------------------------------------+
```

---

#### Ficha de Caso de Uso `CU-09`: Expedir Receta Médica NOM-024-SSA3-2012
| Elemento | Especificación |
| :--- | :--- |
| **Identificador y Nombre** | `CU-09` — Expedir Receta Médica NOM-024-SSA3-2012 |
| **Actor** | `ACT-03` Médico General |
| **Descripción** | El Médico General expide una receta médica electrónica asociada a una consulta atendida, cumpliendo con todos los rubros obligatorios de la norma **NOM-024-SSA3-2012**. El sistema verifica que el médico general no prescriba ningún medicamento controlado (`RN-08`), registra la fecha de expedición y la fecha efectiva de surtimiento, calcula la vigencia de 72 horas naturales (`RN-09`) y genera el formato oficial imprimible con firma digital. |
| **Datos de Entrada** | ID de la Consulta atendida, Fecha de expedición, Fecha efectiva de surtimiento en farmacia y lista de medicamentos prescritos (ID del medicamento, dosis/posología, frecuencia, duración del tratamiento e instrucciones). |
| **Datos de Salida** | Folio de receta (`REC-2026-XXXX`), Fecha de vencimiento a las 72 horas naturales calculada, Firma digital generada, Formato oficial NOM-024-SSA3-2012 imprimible y mensaje `MSG-08`. |
| **Precondición** | Existe una consulta médica registrada en `consultas_medicas` con peso, talla y diagnóstico del paciente. |
| **Postcondición** | La receta y su detalle quedan almacenados en `recetas_medicas` y `receta_detalles` con estado `VIGENTE`. |
| **Error Asociado (ID y Nombre)** | `ERR-06`: `ERR-06 + Intento de prescribir medicamento controlado por un Médico General + Bloqueo normativo NOM-024`<br/>`ERR-10`: `ERR-10 + Intento de canjear receta fuera de la ventana de 72 horas o antes de su fecha de surtimiento + Rechazo de dispensación` |
| **Reglas de Negocio y Requerimientos Asociados** | Reglas de Negocio: `RN-08`, `RN-09`<br/>Requerimientos: `RF-14`, `RF-15`, `RNF-02`, `RNF-07` |
| **Criterios de Aceptación** | - **`CA-CU09-01`:** Si el Médico General selecciona un medicamento controlado (`es_controlado = 1`, ej. Morfina, Clonazepam, Cisplatino o Tacrolimus), el sistema debe bloquear la emisión de la receta y mostrar el error `ERR-06` (`RN-08`).<br/>- **`CA-CU09-02`:** Si el Médico General selecciona medicamentos de distribución libre o antibióticos generales (`es_controlado = 0`), el sistema debe generar la receta calculando exactamente 72 horas naturales de vigencia a partir de la fecha de surtimiento (`RN-09`).<br/>- **`CA-CU09-03`:** El formato visual/impreso de la receta debe mostrar todos los campos de la **NOM-024-SSA3-2012**: nombre, cédula, firma e institución de egreso del médico; domicilio y teléfono del complejo; nombre, edad, sexo, peso, talla y diagnóstico del paciente; nombre genérico, forma farmacéutica, posología, presentación, frecuencia, duración, fecha de expedición, fecha de surtimiento y la leyenda normativa de 72 horas. |
| **Trayectoria Principal** | 1. El Actor `ACT-03` selecciona la pestaña *"2. Emitir Receta Médica NOM-024-SSA3-2012 (CU-09)"*.<br/>2. El Actor elige la consulta médica atendida, define la fecha de expedición y la fecha efectiva de surtimiento.<br/>3. El Actor selecciona un medicamento de distribución general del catálogo de farmacia (ej. `FAR-003 Amoxicilina` o `FAR-001 Paracetamol`), indica dosis, frecuencia, duración e instrucciones.<br/>4. El Actor presiona *"Firmar y Expedir Receta NOM-024-SSA3-2012"*.<br/>5. El Sistema verifica que el medicamento seleccionado tenga `es_controlado == 0` para el rol `GENERAL` (`RN-08`).<br/>6. El Sistema calcula la fecha de vencimiento sumando 72 horas naturales a la fecha de surtimiento (`RN-09`), genera el sello de firma digital, inserta la receta con todos los datos somatométricos y profesionales requeridos por la NOM-024 y muestra `MSG-08`.<br/>7. El Actor hace clic en *"Ver Receta NOM-024"* para visualizar o imprimir el documento oficial. |
| **Trayectorias Alternativas** | - **Alternativa 5a (Intento de recetar medicamento controlado):** Si el Médico General selecciona un fármaco controlado (ej. `FAR-C01 Sulfato de Morfina`), el Sistema aborta la operación, devuelve código `HTTP 403` y despliega el error `ERR-06`. |

##### Mock Up `MOCK-09` (`CU-09`)
```text
+-----------------------------------------------------------------------------------+
| NORMA OFICIAL MEXICANA NOM-024-SSA3-2012              RECETA: REC-2026-0001       |
| COMPLEJO HOSPITALARIO PRIVADO ESCOM                   Expedición:  2026-11-20     |
| Av. Paseo de la Reforma 850, CDMX | Tel: 55-8000-2400 Surtimiento: 2026-11-20     |
|                                                       Vence (72h): 2026-11-23     |
+-----------------------------------------------------------------------------------+
| DATOS DEL MÉDICO PRESCRIPTOR             | DATOS DEL PACIENTE                     |
| Dr. Alejandro Ramírez Mendoza            | Carlos García Rodríguez (EXP-GARC81-1) |
| Cédula Profesional: 7845123              | Edad: 45 años | Sexo: M                |
| Egresado de: UNAM                        | Peso: 78.5 kg | Talla: 174.0 cm        |
| Tel. Contacto: 55-4123-8901              | Diagnóstico: HAS (CIE-10: I10)         |
+-----------------------------------------------------------------------------------+
| Sustancia Activa  | Forma   | Gramaje | Presentación    | Dosis / Frec. | Duración|
| 1. Losartán       | Tableta | 50 mg   | Caja c/30 tab   | 1 tab c/24h   | 30 días |
| 2. Paracetamol    | Tableta | 500 mg  | Caja c/20 tab   | 1 tab c/8h    | 5 días  |
+-----------------------------------------------------------------------------------+
| LEYENDA OBLIGATORIA: Esta receta de medicina general tiene una vigencia máxima de |
| 72 horas naturales (contemplando sábado y domingo) a partir de su surtimiento.    |
| Firma Digital: FIRMA-NOM024-MEDGEN01-7845123-SHA256                               |
+-----------------------------------------------------------------------------------+
```

---

#### Ficha de Caso de Uso `CU-10`: Consultar Cartilla Médica, Historial de Citas y Reprogramar por Bot SMS
| Elemento | Especificación |
| :--- | :--- |
| **Identificador y Nombre** | `CU-10` — Consultar Cartilla Médica, Historial de Citas y Reprogramar por Bot SMS |
| **Actor** | `ACT-01` Paciente |
| **Descripción** | El Paciente ingresa al Portal del Paciente para consultar su Cartilla Médica Digital (visualizando su categoría automática por edad, código de parentesco, peso, talla, padecimientos y vacunas aplicadas), su historial de citas programadas y atendidas (sin tener acceso a las notas del expediente clínico interno conforme a `RN-07`) y su bandeja de notificaciones SMS/WhatsApp, desde donde puede reprogramar su cita mediante el Bot si su médico fue reasignado. |
| **Datos de Entrada** | ID del Paciente autenticado/seleccionado; y, en caso de reprogramación por Bot SMS: ID de la cita activa, Nueva fecha (Lunes a Viernes) y Nueva hora (09:00 a 16:00). |
| **Datos de Salida** | Vista de Cartilla Médica Digital con categoría etaria actualizada, tabla de vacunas, tabla de historial de citas (con `expediente_clinico = null`), lista de mensajes SMS y confirmación de reprogramación `MSG-05`. |
| **Precondición** | El paciente se encuentra registrado en el padrón hospitalario (`CU-01`). |
| **Postcondición** | El paciente visualiza su información permitida por `RN-07` y, si utilizó el Bot de reprogramación, su cita queda actualizada con la nueva fecha y hora. |
| **Error Asociado (ID y Nombre)** | `ERR-07`: `ERR-07 + Intento de acceso a notas del expediente clínico por un Paciente o médico no asignado + Restricción de privacidad`<br/>`ERR-03`: `ERR-03 + Fecha u hora fuera del turno laboral o duración fuera de 15-30 min + Rechazo de agendamiento` |
| **Reglas de Negocio y Requerimientos Asociados** | Reglas de Negocio: `RN-02`, `RN-03`, `RN-07`, `RN-10`<br/>Requerimientos: `RF-03`, `RF-04`, `RF-09`, `RNF-01` |
| **Criterios de Aceptación** | - **`CA-CU10-01`:** La Cartilla Médica Digital debe mostrar automáticamente la categoría acorde a la edad actual del paciente, sus vacunas, peso, talla, padecimientos y código de parentesco (`RN-02`).<br/>- **`CA-CU10-02`:** El Paciente debe poder ver su historial de citas, pero la respuesta del sistema no debe exponer jamás las notas clínicas internas del expediente (`expediente_clinico: null` por `RN-07`).<br/>- **`CA-CU10-03`:** El Paciente debe poder reprogramar una cita activa desde el módulo del Bot SMS seleccionando una nueva fecha hábil (Lunes a Viernes), recibiendo el mensaje de confirmación `MSG-05`. |
| **Trayectoria Principal** | 1. El Actor `ACT-01` ingresa al *"Portal Paciente (ACT-01)"*.<br/>2. El Sistema sincroniza la edad del paciente (`RN-02`), aplica el filtro de privacidad `rol=PACIENTE` (`RN-07`) y despliega la Cartilla Médica Digital, el esquema de vacunación, el historial de citas y la bandeja de notificaciones SMS.<br/>3. Si el Paciente recibió un SMS de reasignación médica y desea cambiar la fecha, selecciona su cita en la tarjeta *"Autogestión de Cita vía Link Bot SMS"*, elige la nueva fecha (Lunes a Viernes) y nueva hora.<br/>4. El Actor presiona *"Confirmar Cambio de Fecha vía Bot SMS"*.<br/>5. El Sistema valida que la nueva fecha sea día laboral (L-V), actualiza la cita a `REPROGRAMADA`, envía un SMS de confirmación y muestra `MSG-05`. |
| **Trayectorias Alternativas** | - **Alternativa 5a (Reprogramación en fin de semana):** Si el paciente elige sábado o domingo en el Bot SMS, el Sistema rechaza el cambio y muestra `ERR-03`. |

##### Mock Up `MOCK-10` (`CU-10`)
```text
+-----------------------------------------------------------------------------------+
| PORTAL DEL PACIENTE — CARTILLA MÉDICA DIGITAL (ACT-01)                [RN-02/07]  |
+-----------------------------------------------------------------------------------+
| [CG] Carlos García Rodríguez                 Folio: EXP-GARC81-1                  |
|      Cartilla Automática: ADULTOS DE MEDIANA EDAD (45 años)                       |
|      CURP: GARC810514HDFRRL09 | Parentesco Cód. 1: Titular                        |
|-----------------------------------------------------------------------------------|
| Peso: 78.5 kg | Talla: 174 cm | Sangre: O+ | Crónicos: Hipertensión controlada    |
|-----------------------------------------------------------------------------------|
| ESQUEMA DE VACUNACIÓN                  | HISTORIAL DE CITAS (Sin Notas Clínicas)  |
| - Influenza Tetravalente (2026-10-15)  | - CIT-2026-0001 | GENERAL | ATENDIDA     |
| - Toxoide Tetánico Td    (2025-04-10)  |                                          |
+-----------------------------------------------------------------------------------+
| AUTOGESTIÓN VÍA LINK BOT SMS: Cita [ CIT-2026-0002 v] Nueva Fecha [ 2026-11-24 ]  |
| Nueva Hora [ 11:30 ]  --> [ Confirmar Cambio de Fecha vía Bot SMS ]               |
+-----------------------------------------------------------------------------------+
```


---

## CAPÍTULO 5: MODELADO UML

### 5.1 Diagramas de Secuencia (1 por cada Caso de Uso: `DS-01` a `DS-10`) (`SEC-5.1`)

#### `DS-01`: Diagrama de Secuencia — `CU-01` Registrar Paciente y Asignar Cartilla Médica
```mermaid
sequenceDiagram
    actor ACT02 as ACT-02 Recepcionista
    participant UI as Interfaz Recepción
    participant API as Servidor Node.js (API)
    participant DB as SQLite (3FN)

    ACT02->>UI: Captura CURP, RFC, Parentesco (1..5), Fecha Nac., Peso y Talla
    UI->>API: POST /api/pacientes
    API->>DB: SELECT id_paciente FROM pacientes WHERE curp = ?
    alt CURP duplicada o inválida o Parentesco fuera de 1..5
        DB-->>API: Registro existente / Dato inválido
        API-->>UI: HTTP 400/409 (ERR-01 / ERR-02)
        UI-->>ACT02: Muestra alerta ERR-01 / ERR-02
    else Datos válidos (RN-01 y RN-02)
        API->>API: calcularEdad(fecha_nacimiento)
        API->>API: obtenerIdCategoriaCartilla(edad) [<12, 12-17, 18-39, 40-64, >=65]
        API->>DB: INSERT INTO pacientes (folio_expediente, curp, rfc, id_parentesco, id_categoria_cartilla...)
        DB-->>API: Paciente y Cartilla creados
        API-->>UI: HTTP 201 (MSG-01 + Datos de Cartilla)
        UI-->>ACT02: Despliega MSG-01 y actualiza padrón
    end
```

#### `DS-02`: Diagrama de Secuencia — `CU-02` Agendar Cita de Medicina General
```mermaid
sequenceDiagram
    actor ACT02 as ACT-02 Recepcionista
    participant UI as Interfaz Recepción
    participant API as Servidor Node.js (API)
    participant DB as SQLite (3FN)

    ACT02->>UI: Selecciona Paciente, Médico General, Fecha (L-V), Hora (09:00-16:00) y Duración (15-30m)
    UI->>API: POST /api/citas (tipo_cita = 'GENERAL')
    API->>API: Validar L-V, horario 09:00-16:00 y duración 15-30 min (RN-03)
    alt Fuera de horario o fin de semana
        API-->>UI: HTTP 400 (ERR-03)
        UI-->>ACT02: Muestra alerta ERR-03
    else Horario válido
        API->>DB: SELECT * FROM citas WHERE fecha_cita = ? AND (id_medico = ? OR id_paciente = ?)
        alt Existe traslape de horario (RN-04)
            DB-->>API: Cita en conflicto
            API-->>UI: HTTP 409 (ERR-04)
            UI-->>ACT02: Muestra alerta ERR-04
        else Sin solapamiento
            API->>DB: INSERT INTO citas (...)
            API->>DB: INSERT INTO notificaciones_sms (CITA_AGENDADA)
            DB-->>API: Cita y SMS guardados
            API-->>UI: HTTP 201 (MSG-03)
            UI-->>ACT02: Confirma cita y envío de SMS
        end
    end
```

#### `DS-03`: Diagrama de Secuencia — `CU-03` Agendar Cita de Especialidad con Referencia
```mermaid
sequenceDiagram
    actor ACT02 as ACT-02 Recepcionista
    participant UI as Interfaz Recepción
    participant API as Servidor Node.js (API)
    participant DB as SQLite (3FN)

    ACT02->>UI: Selecciona Tipo ESPECIALIDAD, Folio Referencia, Especialista y Horario (09-14 / 15-20)
    UI->>API: POST /api/citas (tipo_cita = 'ESPECIALIDAD', id_referencia_origen)
    API->>DB: SELECT * FROM referencias_especialidad WHERE id_referencia = ? AND id_paciente = ?
    alt Sin Solicitud de Referencia previa del Médico General (RN-05)
        DB-->>API: Referencia inexistente
        API-->>UI: HTTP 400 (ERR-05)
        UI-->>ACT02: Muestra bloqueo ERR-05
    else Referencia válida
        API->>API: Validar turnos especialidad (09:00-14:00 o 15:00-20:00) y no solapamiento (RN-04)
        API->>DB: INSERT INTO citas (...)
        API->>DB: UPDATE referencias_especialidad SET estado = 'CITA_AGENDADA'
        API->>DB: INSERT INTO notificaciones_sms (...)
        DB-->>API: Confirmado
        API-->>UI: HTTP 201 (MSG-03)
        UI-->>ACT02: Muestra MSG-03
    end
```

#### `DS-04`: Diagrama de Secuencia — `CU-04` Reasignar Cita por Ausencia Médica y Notificar SMS
```mermaid
sequenceDiagram
    actor ACT02 as ACT-02 Recepcionista
    participant UI as Interfaz Recepción
    participant API as Servidor Node.js (API)
    participant DB as SQLite (3FN)

    ACT02->>UI: Selecciona cita del médico ausente y elige nuevo médico disponible
    UI->>API: POST /api/citas/reasignar (id_cita, id_nuevo_medico)
    API->>DB: SELECT * FROM citas WHERE id_cita = ?
    alt Mismo médico seleccionado
        API-->>UI: HTTP 400 (ERR-04)
        UI-->>ACT02: Muestra error ERR-04
    else Médico suplente válido (RN-10)
        API->>DB: UPDATE citas SET id_medico = ?, estado = 'REPROGRAMADA'
        API->>DB: INSERT INTO notificaciones_sms (REASIGNACION_MEDICO, link_bot_reprogramacion)
        DB-->>API: Actualizado
        API-->>UI: HTTP 200 (MSG-04 + Link Bot SMS)
        UI-->>ACT02: Muestra confirmación MSG-04
    end
```

#### `DS-05`: Diagrama de Secuencia — `CU-05` Registrar Admisión Inicial a Urgencias
```mermaid
sequenceDiagram
    actor ACT02 as ACT-02 Recepcionista
    participant UI as Interfaz Recepción
    participant API as Servidor Node.js (API)
    participant DB as SQLite (3FN)

    ACT02->>UI: Captura Paciente, Padecimientos, Motivo Urgencia, Responsable, Teléfono y Triaje
    UI->>API: POST /api/urgencias
    API->>DB: SELECT COUNT(*) FROM admisiones_urgencias
    alt Turno alcanzó límite de 200 pacientes
        API-->>UI: HTTP 400 (ERR-09)
        UI-->>ACT02: Muestra alerta ERR-09
    else Cupo disponible (< 200)
        API->>DB: INSERT INTO admisiones_urgencias (folio_urgencia, id_paciente, motivo_urgencia...)
        DB-->>API: Folio URG-2026-XXXX generado
        API-->>UI: HTTP 201 (MSG-06)
        UI-->>ACT02: Muestra MSG-06 y canaliza con Médico de Urgencias
    end
```

#### `DS-06`: Diagrama de Secuencia — `CU-06` Liquidar Cuenta y Emitir Factura al Egreso
```mermaid
sequenceDiagram
    actor ACT02 as ACT-02 Recepcionista
    participant UI as Interfaz Recepción
    participant API as Servidor Node.js (API)
    participant DB as SQLite (3FN)

    ACT02->>UI: Selecciona Paciente al egreso, verifica RFC/Constancia Fiscal y marca servicios devengados
    UI->>API: POST /api/facturas (id_paciente, rfc, constancia, conceptos)
    alt Sin conceptos de cobro o sin RFC
        API-->>UI: HTTP 400 (ERR-08)
        UI-->>ACT02: Muestra error ERR-08
    else Conceptos válidos (RN-11 y RN-12)
        API->>API: Calcular tarifas ($500 Gral, $1000 Urg, $200/día Cama + Ciclos 3 días Honorarios)
        API->>API: Calcular Subtotal, IVA (16%) y Total MXN
        API->>DB: INSERT INTO facturas (...)
        API->>DB: INSERT INTO factura_conceptos (...)
        DB-->>API: Factura FAC-2026-XXXX creada
        API-->>UI: HTTP 201 (MSG-09)
        UI-->>ACT02: Muestra MSG-09 y comprobante CFDI imprimible
    end
```

#### `DS-07`: Diagrama de Secuencia — `CU-07` Atender Consulta General y Actualizar Cartilla
```mermaid
sequenceDiagram
    actor ACT03 as ACT-03 Médico General
    participant UI as Consultorio Médico General
    participant API as Servidor Node.js (API)
    participant DB as SQLite (3FN)

    ACT03->>UI: Selecciona su perfil de médico en turno
    UI->>API: GET /api/citas?id_medico=M (RN-07: Solo sus pacientes asignados)
    API->>DB: SELECT * FROM citas WHERE id_medico = ?
    DB-->>UI: Lista filtrada de citas propias
    ACT03->>UI: Captura Peso, Talla, Signos Vitales, Exploración, Diagnóstico y Plan
    UI->>API: POST /api/consultas
    API->>DB: INSERT INTO consultas_medicas (...)
    API->>DB: UPDATE citas SET estado = 'ATENDIDA' WHERE id_cita = ?
    API->>DB: UPDATE pacientes SET peso_kg = ?, talla_cm = ? WHERE id_paciente = ?
    DB-->>API: Expediente y Cartilla actualizados
    API-->>UI: HTTP 201 (MSG-07)
    UI-->>ACT03: Confirma registro clínico y actualización de Cartilla
```

#### `DS-08`: Diagrama de Secuencia — `CU-08` Generar Solicitud de Referencia a Especialidad
```mermaid
sequenceDiagram
    actor ACT03 as ACT-03 Médico General
    participant UI as Consultorio Médico General
    participant API as Servidor Node.js (API)
    participant DB as SQLite (3FN)

    ACT03->>UI: Marca casilla "Referir a Especialidad" y elige entre las 22 especialidades (RN-06)
    ACT03->>UI: Indica prioridad y motivo clínico de derivación
    UI->>API: POST /api/consultas (requiere_especialidad = true, id_especialidad_destino)
    API->>DB: INSERT INTO consultas_medicas (...)
    API->>DB: INSERT INTO referencias_especialidad (folio_referencia, estado = 'PENDIENTE_CITA'...)
    DB-->>API: Folio REF-2026-XXXX creado
    API-->>UI: HTTP 201 (MSG-07 con folio_referencia)
    UI-->>ACT03: Confirma envío de orden de referencia a Recepción (RN-05)
```

#### `DS-09`: Diagrama de Secuencia — `CU-09` Expedir Receta Médica NOM-024-SSA3-2012
```mermaid
sequenceDiagram
    actor ACT03 as ACT-03 Médico General
    participant UI as Consultorio Médico General
    participant API as Servidor Node.js (API)
    participant DB as SQLite (3FN)

    ACT03->>UI: Selecciona Consulta atendida, Fechas (Expedición/Surtimiento) y Medicamento
    UI->>API: POST /api/recetas
    API->>DB: SELECT es_controlado FROM cat_medicamentos WHERE id_medicamento = ?
    alt Medicamento es CONTROLADO y médico es GENERAL (RN-08)
        DB-->>API: es_controlado = 1
        API-->>UI: HTTP 403 (ERR-06: Exclusivo de Médico Especialista)
        UI-->>ACT03: Bloquea prescripción y muestra ERR-06
    else Medicamento de Distribución Libre / General (es_controlado = 0)
        API->>API: Calcular fecha_vencimiento_72h = fecha_surtimiento + 72 hrs naturales (RN-09)
        API->>API: Generar firma_digital y leyenda normativa NOM-024-SSA3-2012
        API->>DB: INSERT INTO recetas_medicas (...)
        API->>DB: INSERT INTO receta_detalles (...)
        DB-->>API: Receta REC-2026-XXXX creada
        API-->>UI: HTTP 201 (MSG-08)
        UI-->>ACT03: Muestra MSG-08 y formato oficial NOM-024 imprimible
    end
```

#### `DS-10`: Diagrama de Secuencia — `CU-10` Consultar Cartilla, Historial y Reprogramar por Bot SMS
```mermaid
sequenceDiagram
    actor ACT01 as ACT-01 Paciente
    participant UI as Portal del Paciente
    participant API as Servidor Node.js (API)
    participant DB as SQLite (3FN)

    ACT01->>UI: Ingresa al Portal del Paciente
    UI->>API: GET /api/pacientes/:id/cartilla?rol=PACIENTE
    API->>API: sincronizarCategoriasCartilla() por edad actual (RN-02)
    API->>DB: SELECT cartilla, vacunas, historial_citas, notificaciones_sms
    API->>API: Aplicar RN-07: expediente_clinico = null (ocultar notas médicas)
    API-->>UI: JSON Cartilla + Historial Citas + SMS (sin expediente clínico)
    UI-->>ACT01: Renderiza Cartilla Digital y Bandeja SMS
    opt Reprogramar cita reasignada vía Bot SMS (RN-10)
        ACT01->>UI: Elige nueva fecha (L-V) y hora en el Bot de Reprogramación
        UI->>API: POST /api/citas/reprogramar-bot
        API->>DB: UPDATE citas SET fecha_cita = ?, hora_inicio = ?, estado = 'REPROGRAMADA'
        API->>DB: INSERT INTO notificaciones_sms (REPROGRAMACION_PACIENTE)
        API-->>UI: HTTP 200 (MSG-05)
        UI-->>ACT01: Muestra confirmación MSG-05
    end
```

---

### 5.2 Diagramas de Actividades (1 por cada Caso de Uso: `DA-01` a `DA-10`) (`SEC-5.2`)

#### `DA-01`: Diagrama de Actividades — `CU-01` Registrar Paciente y Asignar Cartilla
```mermaid
flowchart TD
    A(["Inicio CU-01"]) --> B["Recepcionista captura CURP, RFC, Parentesco (1..5), Fecha Nac., Peso y Talla"]
    B --> C{"¿CURP única, RFC válido y Parentesco en 1..5? (RN-01)"}
    C -- "No" --> D["Mostrar error ERR-01 o ERR-02"]
    D --> Z(["Fin"])
    C -- "Sí" --> E["Calcular edad exacta a partir de Fecha de Nacimiento"]
    E --> F["Clasificar automáticamente Categoría de Cartilla Médica (RN-02): <12, 12-17, 18-39, 40-64, >=65"]
    F --> G["Generar Folio EXP-CURP6-COD y guardar en tabla pacientes"]
    G --> H["Mostrar confirmación MSG-01"]
    H --> Z
```

#### `DA-02`: Diagrama de Actividades — `CU-02` Agendar Cita de Medicina General
```mermaid
flowchart TD
    A(["Inicio CU-02"]) --> B["Recepcionista selecciona Paciente, Médico General, Fecha, Hora y Duración"]
    B --> C{"¿Es Lunes-Viernes de 09:00 a 16:00 y duración 15-30 min? (RN-03)"}
    C -- "No" --> D["Mostrar error ERR-03"]
    D --> Z(["Fin"])
    C -- "Sí" --> E{"¿Existe solapamiento con otra cita del médico o paciente? (RN-04)"}
    E -- "Sí" --> F["Mostrar error de conflicto ERR-04"]
    F --> Z
    E -- "No" --> G["Guardar cita con estado PROGRAMADA"]
    G --> H["Enviar notificación SMS/WhatsApp al paciente y mostrar MSG-03"]
    H --> Z
```

#### `DA-03`: Diagrama de Actividades — `CU-03` Agendar Cita de Especialidad con Referencia
```mermaid
flowchart TD
    A(["Inicio CU-03"]) --> B["Recepcionista selecciona Tipo Cita = ESPECIALIDAD"]
    B --> C{"¿Cuenta con Solicitud de Referencia previa del Médico General? (RN-05)"}
    C -- "No" --> D["Bloquear agendamiento y mostrar ERR-05"]
    D --> Z(["Fin"])
    C -- "Sí" --> E{"¿Horario dentro de 09:00-14:00 o 15:00-20:00 L-V y sin traslape?"}
    E -- "No" --> F["Mostrar error ERR-03 o ERR-04"]
    F --> Z
    E -- "Sí" --> G["Guardar cita de especialidad y cambiar referencia a CITA_AGENDADA"]
    G --> H["Enviar SMS al paciente y mostrar MSG-03"]
    H --> Z
```

#### `DA-04`: Diagrama de Actividades — `CU-04` Reasignar Cita por Ausencia Médica
```mermaid
flowchart TD
    A(["Inicio CU-04"]) --> B["Recepcionista selecciona cita de médico ausente y elige médico suplente"]
    B --> C{"¿El nuevo médico es distinto al médico ausente?"}
    C -- "No" --> D["Mostrar error ERR-04"]
    D --> Z(["Fin"])
    C -- "Sí" --> E["Actualizar médico de la cita y cambiar estado a REPROGRAMADA"]
    E --> F["Enviar SMS/WhatsApp al paciente con Link del Bot de Reprogramación (RN-10)"]
    F --> G["Mostrar confirmación MSG-04"]
    G --> Z
```

#### `DA-05`: Diagrama de Actividades — `CU-05` Registrar Admisión Inicial a Urgencias
```mermaid
flowchart TD
    A(["Inicio CU-05"]) --> B["Paciente llega a Urgencias sin cita y pasa a Recepción"]
    B --> C{"¿Ocupación del turno actual de Urgencias < 200 pacientes?"}
    C -- "No (>=200)" --> D["Mostrar alerta de saturación ERR-09"]
    D --> Z(["Fin"])
    C -- "Sí" --> E["Capturar padecimientos, motivo de urgencia, nombre/teléfono de responsable y triaje"]
    E --> F["Generar folio URG-2026-XXXX y canalizar al Médico de Urgencias"]
    F --> G["Mostrar confirmación MSG-06"]
    G --> Z
```

#### `DA-06`: Diagrama de Actividades — `CU-06` Liquidar Cuenta y Emitir Factura al Egreso
```mermaid
flowchart TD
    A(["Inicio CU-06"]) --> B["Paciente egresa y acude a Recepción para cerrar cuenta (RN-12)"]
    B --> C["Recepcionista selecciona paciente, verifica RFC, Constancia Fiscal y cargos"]
    C --> D{"¿Existen conceptos de cobro seleccionados?"}
    D -- "No" --> E["Mostrar error ERR-08"]
    E --> Z(["Fin"])
    D -- "Sí" --> F["Calcular tarifas ($500 Gral, $1000 Urg, $200/día Cama + Ciclos de 3 días Honorarios)"]
    F --> G["Calcular Subtotal, IVA 16% y Total en MXN (RN-11)"]
    G --> H["Registrar pago, emitir Factura CFDI imprimible y mostrar MSG-09"]
    H --> Z
```

#### `DA-07`: Diagrama de Actividades — `CU-07` Atender Consulta General y Actualizar Cartilla
```mermaid
flowchart TD
    A(["Inicio CU-07"]) --> B["Médico General abre su agenda filtrada por sus pacientes asignados (RN-07)"]
    B --> C["Selecciona cita programada y captura signos vitales, peso y talla"]
    C --> D["Captura síntomas, exploración física, diagnóstico y plan de tratamiento"]
    D --> E{"¿Datos clínicos completos?"}
    E -- "No" --> F["Mostrar error ERR-01"]
    F --> Z(["Fin"])
    E -- "Sí" --> G["Guardar nota en consultas_medicas y cambiar cita a ATENDIDA"]
    G --> H["Actualizar automáticamente peso y talla en la Cartilla Médica del paciente"]
    H --> I["Mostrar confirmación MSG-07"]
    I --> Z
```

#### `DA-08`: Diagrama de Actividades — `CU-08` Generar Solicitud de Referencia a Especialidad
```mermaid
flowchart TD
    A(["Inicio CU-08"]) --> B["Durante la consulta general, el Médico evalúa si requiere Especialidad"]
    B --> C{"¿Requiere derivación a Médico Especialista?"}
    C -- "No" --> D["Concluir consulta general sin orden de referencia"]
    D --> Z(["Fin"])
    C -- "Sí" --> E["Seleccionar 1 de las 22 Especialidades del catálogo (RN-06)"]
    E --> F["Capturar prioridad clínica y resumen/motivo de referencia"]
    F --> G["Generar orden REF-2026-XXXX con estado PENDIENTE_CITA para Recepción (RN-05)"]
    G --> Z
```

#### `DA-09`: Diagrama de Actividades — `CU-09` Expedir Receta Médica NOM-024-SSA3-2012
```mermaid
flowchart TD
    A(["Inicio CU-09"]) --> B["Médico General selecciona consulta atendida, fecha expedición y fecha surtimiento"]
    B --> C["Selecciona medicamento del inventario, dosis, frecuencia y duración"]
    C --> D{"¿El medicamento seleccionado es CONTROLADO? (RN-08)"}
    D -- "Sí (Controlado)" --> E["Bloquear prescripción y mostrar error ERR-06 (Exclusivo Especialista)"]
    E --> Z(["Fin"])
    D -- "No (Distribución General)" --> F["Calcular vencimiento sumando 72 horas naturales a la fecha de surtimiento (RN-09)"]
    F --> G["Integrar datos NOM-024 (Médico, Cédula, Egreso, Complejo, Paciente, Peso, Talla, Firma y Leyenda 72h)"]
    G --> H["Guardar receta y generar formato oficial imprimible (MSG-08)"]
    H --> Z
```

#### `DA-10`: Diagrama de Actividades — `CU-10` Consultar Cartilla, Historial y Reprogramar por Bot SMS
```mermaid
flowchart TD
    A(["Inicio CU-10"]) --> B["Paciente ingresa al Portal del Paciente"]
    B --> C["Sistema recalcula edad y actualiza categoría automática de Cartilla (RN-02)"]
    C --> D["Sistema oculta notas del expediente clínico interno por privacidad (RN-07)"]
    D --> E["Mostrar Cartilla Digital, Vacunas, Historial de Citas y Bandeja SMS"]
    E --> F{"¿Desea reprogramar cita reasignada usando el Bot SMS? (RN-10)"}
    F -- "No" --> Z(["Fin"])
    F -- "Sí" --> G{"¿Nueva fecha elegida es Lunes a Viernes?"}
    G -- "No" --> H["Mostrar error ERR-03"]
    H --> Z
    G -- "Sí" --> I["Actualizar fecha/hora de la cita y enviar SMS de confirmación (MSG-05)"]
    I --> Z
```

---

### 5.3 Diagrama de Clases del Sistema (`DC-01`) (`SEC-5.3`)

```mermaid
classDiagram
    class Paciente {
        +int id_paciente
        +String folio_expediente
        +String curp
        +String rfc
        +String nombre_completo
        +String fecha_nacimiento
        +String sexo
        +String tipo_sangre
        +float peso_kg
        +float talla_cm
        +String direccion
        +String telefono
        +int id_parentesco
        +int id_categoria_cartilla
        +calcularEdad() int
        +sincronizarCategoriaCartilla() void
        +consultarCartillaSinExpediente() Object
    }

    class CategoriaCartilla {
        +int id_categoria
        +String clave
        +String nombre
        +int edad_min
        +int edad_max
        +String descripcion
    }

    class Parentesco {
        +int id_parentesco
        +int codigo
        +String descripcion
    }

    class VacunaCartilla {
        +int id_vacuna
        +int id_paciente
        +String nombre_vacuna
        +String dosis
        +String fecha_aplicacion
        +String lote
    }

    class Medico {
        +int id_medico
        +String codigo_medico
        +String nombre_completo
        +String tipo_medico
        +int id_especialidad
        +String cedula_profesional
        +String institucion_egreso
        +String horario_inicio
        +String horario_fin
        +float honorarios_base
        +consultarAgendaPropia() List~Cita~
    }

    class Especialidad {
        +int id_especialidad
        +String codigo
        +String nombre
        +float costo_consulta
        +String horario_matutino
        +String horario_vespertino
    }

    class Cita {
        +int id_cita
        +String folio_cita
        +int id_paciente
        +int id_medico
        +String tipo_cita
        +int id_referencia_origen
        +String fecha_cita
        +String hora_inicio
        +String hora_fin
        +int duracion_min
        +String estado
        +String token_reprogramacion
        +validarNoSolapamiento() boolean
        +reasignarMedico(int idNuevoMedico) void
    }

    class ConsultaMedica {
        +int id_consulta
        +String folio_consulta
        +int id_cita
        +int id_paciente
        +int id_medico
        +float peso_registrado_kg
        +float talla_registrada_cm
        +String presion_arterial
        +float temperatura_c
        +String sintomas_subjetivos
        +String exploracion_fisica
        +String diagnostico
        +String plan_tratamiento
        +boolean requiere_especialidad
        +actualizarCartillaPaciente() void
    }

    class ReferenciaEspecialidad {
        +int id_referencia
        +String folio_referencia
        +int id_consulta
        +int id_paciente
        +int id_medico_general
        +int id_especialidad_destino
        +String motivo_referencia
        +String prioridad
        +String estado
    }

    class RecetaMedicaNOM024 {
        +int id_receta
        +String folio_receta
        +int id_consulta
        +int id_paciente
        +int id_medico
        +String fecha_expedicion
        +String fecha_surtimiento
        +String fecha_vencimiento_72h
        +String firma_digital
        +String leyenda_normativa
        +validarNoControladosParaGeneral() boolean
        +calcularVigencia72Horas() String
    }

    class DetalleReceta {
        +int id_detalle_receta
        +int id_receta
        +int id_medicamento
        +String dosis_indicada
        +String frecuencia
        +String duracion_tratamiento
    }

    class Medicamento {
        +int id_medicamento
        +String codigo_med
        +String nombre_generico
        +String forma_farmaceutica
        +String posologia_gramaje
        +boolean es_controlado
        +float costo_base
        +float precio_publico
    }

    class Factura {
        +int id_factura
        +String folio_factura
        +int id_paciente
        +String rfc_facturacion
        +String constancia_fiscal_ref
        +float subtotal
        +float iva
        +float total
        +calcularCiclosHonorarios3Dias(int dias) float
    }

    class ConceptoFactura {
        +int id_concepto
        +int id_factura
        +String tipo_servicio
        +String descripcion
        +int cantidad
        +float costo_unitario
        +float importe_neto
    }

    class NotificacionSMS {
        +int id_notificacion
        +int id_paciente
        +int id_cita
        +String telefono_destino
        +String tipo_evento
        +String mensaje
        +String link_bot_reprogramacion
    }

    Parentesco "1" --> "0..*" Paciente : clasifica
    CategoriaCartilla "1" --> "0..*" Paciente : categoriza_por_edad
    Paciente "1" --> "0..*" VacunaCartilla : registra_en_cartilla
    Paciente "1" --> "0..*" Cita : agenda
    Medico "1" --> "0..*" Cita : atiende
    Especialidad "0..1" --> "0..*" Medico : agrupa
    Cita "1" --> "0..1" ConsultaMedica : genera
    ConsultaMedica "1" --> "0..1" ReferenciaEspecialidad : deriva_a
    Especialidad "1" --> "0..*" ReferenciaEspecialidad : destino
    ConsultaMedica "1" --> "0..*" RecetaMedicaNOM024 : prescribe
    RecetaMedicaNOM024 "1" *-- "1..*" DetalleReceta : contiene
    Medicamento "1" --> "0..*" DetalleReceta : incluye
    Paciente "1" --> "0..*" Factura : liquida_al_egreso
    Factura "1" *-- "1..*" ConceptoFactura : desglosa
    Cita "1" --> "0..*" NotificacionSMS : dispara
```

---

### 5.4 Diagrama de Base de Datos Normalizado en 3FN (`DBD-01`) (`SEC-5.4`)

#### Justificación de Normalización (1FN, 2FN y 3FN)
1. **Primera Forma Normal (1FN — Atomicidad):** Todos los atributos de las 16 tablas del esquema `database/schema.sql` contienen valores atómicos indivisibles. Las listas repetitivas se separaron en tablas detalle independientes: las vacunas del paciente en `cartilla_vacunas`, los medicamentos prescritos en una receta en `receta_detalles` y los renglones cobrados en una factura en `factura_conceptos`.
2. **Segunda Forma Normal (2FN — Dependencia Funcional Completa):** Todas las tablas poseen llaves primarias simples subrogadas (`INTEGER PRIMARY KEY`) y cada atributo no clave depende íntegramente de la llave primaria de su tabla. Los datos del medicamento (`nombre_generico`, `posologia_gramaje`, `es_controlado`, `precio_publico`) viven en `cat_medicamentos` y no se duplican en `receta_detalles`.
3. **Tercera Forma Normal (3FN — Eliminación de Dependencias Transitivas):** Se eliminó toda dependencia transitiva separando los catálogos maestros:
   - `cat_parentesco` almacena los códigos `1` a `5` y sus descripciones, referenciado vía `id_parentesco` en `pacientes`.
   - `cat_categoria_cartilla` almacena los rangos de edad (`edad_min`, `edad_max`) y nombres de etapa de vida, referenciado vía `id_categoria_cartilla` en `pacientes`.
   - `cat_especialidades` almacena las 22 especialidades médicas, sus horarios y costos de consulta, referenciado por `medicos`, `citas` y `referencias_especialidad`.

```mermaid
erDiagram
    CAT_PARENTESCO ||--o{ PACIENTES : "id_parentesco"
    CAT_CATEGORIA_CARTILLA ||--o{ PACIENTES : "id_categoria_cartilla"
    PACIENTES ||--o{ CARTILLA_VACUNAS : "id_paciente"
    PACIENTES ||--o{ CITAS : "id_paciente"
    PACIENTES ||--o{ ADMISIONES_URGENCIAS : "id_paciente"
    PACIENTES ||--o{ FACTURAS : "id_paciente"
    PACIENTES ||--o{ NOTIFICACIONES_SMS : "id_paciente"
    CAT_ESPECIALIDADES ||--o{ MEDICOS : "id_especialidad"
    CAT_ESPECIALIDADES ||--o{ CITAS : "id_especialidad"
    CAT_ESPECIALIDADES ||--o{ REFERENCIAS_ESPECIALIDAD : "id_especialidad_destino"
    MEDICOS ||--o{ CITAS : "id_medico"
    MEDICOS ||--o{ CONSULTAS_MEDICAS : "id_medico"
    MEDICOS ||--o{ RECETAS_MEDICAS : "id_medico"
    CITAS ||--o| CONSULTAS_MEDICAS : "id_cita"
    CITAS ||--o{ NOTIFICACIONES_SMS : "id_cita"
    CONSULTAS_MEDICAS ||--o{ REFERENCIAS_ESPECIALIDAD : "id_consulta"
    CONSULTAS_MEDICAS ||--o{ RECETAS_MEDICAS : "id_consulta"
    RECETAS_MEDICAS ||--|{ RECETA_DETALLES : "id_receta"
    CAT_MEDICAMENTOS ||--o{ RECETA_DETALLES : "id_medicamento"
    FACTURAS ||--|{ FACTURA_CONCEPTOS : "id_factura"

    CAT_PARENTESCO {
        int id_parentesco PK
        int codigo UK "1..5"
        text descripcion
    }
    CAT_CATEGORIA_CARTILLA {
        int id_categoria PK
        text clave UK
        text nombre
        int edad_min
        int edad_max
    }
    PACIENTES {
        int id_paciente PK
        text folio_expediente UK
        text curp UK
        text rfc
        text nombre_completo
        text fecha_nacimiento
        float peso_kg
        float talla_cm
        int id_parentesco FK
        int id_categoria_cartilla FK
    }
    MEDICOS {
        int id_medico PK
        text codigo_medico UK
        text nombre_completo
        text tipo_medico
        int id_especialidad FK
        text cedula_profesional UK
        text institucion_egreso
    }
    CITAS {
        int id_cita PK
        text folio_cita UK
        int id_paciente FK
        int id_medico FK
        text tipo_cita
        int id_referencia_origen
        text fecha_cita
        text hora_inicio
        text hora_fin
        int duracion_min
        text estado
    }
    CONSULTAS_MEDICAS {
        int id_consulta PK
        text folio_consulta UK
        int id_cita FK
        int id_paciente FK
        int id_medico FK
        float peso_registrado_kg
        float talla_registrada_cm
        text presion_arterial
        text diagnostico
        text plan_tratamiento
    }
    REFERENCIAS_ESPECIALIDAD {
        int id_referencia PK
        text folio_referencia UK
        int id_consulta FK
        int id_paciente FK
        int id_medico_general FK
        int id_especialidad_destino FK
        text estado
    }
    RECETAS_MEDICAS {
        int id_receta PK
        text folio_receta UK
        int id_consulta FK
        text fecha_expedicion
        text fecha_surtimiento
        text fecha_vencimiento_72h
        text firma_digital
    }
    RECETA_DETALLES {
        int id_detalle_receta PK
        int id_receta FK
        int id_medicamento FK
        text dosis_indicada
        text frecuencia
        text duracion_tratamiento
    }
    CAT_MEDICAMENTOS {
        int id_medicamento PK
        text codigo_med UK
        text nombre_generico
        text forma_farmaceutica
        text posologia_gramaje
        int es_controlado
        float precio_publico
    }
    FACTURAS {
        int id_factura PK
        text folio_factura UK
        int id_paciente FK
        text rfc_facturacion
        text constancia_fiscal_ref
        float subtotal
        float iva
        float total
    }
    FACTURA_CONCEPTOS {
        int id_concepto PK
        int id_factura FK
        text tipo_servicio
        text descripcion
        int cantidad
        float costo_unitario
        float importe_neto
    }
```

---

## ANEXOS

### Anexo A: Glosario Técnico (`ANX-A`)
| ID Glosario | Término Técnico | Definición |
| :--- | :--- | :--- |
| `GLO-01` | **3FN (Tercera Forma Normal)** | Nivel de normalización de bases de datos relacionales donde toda tabla está en 2FN y ningún atributo no primario depende transitivamente de la llave primaria. |
| `GLO-02` | **API REST** | Interfaz de programación de aplicaciones basada en principios de transferencia de estado representacional sobre métodos estándar HTTP (`GET`, `POST`, `PUT`, `DELETE`). |
| `GLO-03` | **CFDI** | Comprobante Fiscal Digital por Internet regulado por el SAT en México para respaldar la facturación de servicios médicos y hospitalarios. |
| `GLO-04` | **CIE-10** | Clasificación Internacional de Enfermedades, 10.ª revisión, utilizada para codificar diagnósticos clínicos en el expediente y en la receta médica. |
| `GLO-05` | **CURP** | Clave Única de Registro de Población de 18 caracteres alfanuméricos utilizada en México como identificador oficial de identidad personal. |
| `GLO-06` | **DDL (Data Definition Language)** | Subconjunto del lenguaje SQL empleado para definir las estructuras de datos, tablas, llaves primarias, llaves foráneas y restricciones (`CREATE TABLE`). |
| `GLO-07` | **HIS (Hospital Information System)** | Sistema de información integrado diseñado para gestionar los aspectos administrativos, financieros y clínicos de un hospital. |
| `GLO-08` | **NOM-024-SSA3-2012** | Norma Oficial Mexicana que regula los Sistemas de Registro Electrónico para la Salud, el intercambio de información en salud y las recetas médicas electrónicas. |
| `GLO-09` | **RFC con Homoclave** | Registro Federal de Contribuyentes compuesto por 13 caracteres para personas físicas, indispensable para la identificación fiscal y emisión de facturas. |
| `GLO-10` | **SQLite** | Motor de base de datos relacional transaccional ACID autocontenido y embebido, integrado de forma nativa en Node.js mediante el módulo `node:sqlite`. |
| `GLO-11` | **UML (Unified Modeling Language)** | Lenguaje unificado de modelado gráfico estándar para especificar, visualizar, construir y documentar artefactos de sistemas de software. |

### Anexo B: Referencias Bibliográficas y Normativas (`ANX-B`)
1. **`REF-BIB-01`:** Secretaría de Salud (2012). *Norma Oficial Mexicana NOM-024-SSA3-2012, Sistemas de información de registro electrónico para la salud. Intercambio de información en salud*. Diario Oficial de la Federación, México.
2. **`REF-BIB-02`:** Secretaría de Salud (2012). *Norma Oficial Mexicana NOM-004-SSA3-2012, Del expediente clínico*. Diario Oficial de la Federación, México.
3. **`REF-BIB-03`:** Object Management Group (OMG) (2017). *OMG Unified Modeling Language (OMG UML), Version 2.5.1*. Needham, MA: OMG.
4. **`REF-BIB-04`:** Sommerville, I. (2016). *Ingeniería de Software* (10.ª ed.). Pearson Educación.
5. **`REF-BIB-05`:** Pressman, R. S., & Maxim, B. R. (2020). *Ingeniería del Software: Un enfoque práctico* (9.ª ed.). McGraw-Hill.
6. **`REF-BIB-06`:** Elmasri, R., & Navathe, S. B. (2016). *Fundamentos de Sistemas de Bases de Datos* (7.ª ed.). Pearson.
7. **`REF-BIB-07`:** OpenJS Foundation (2026). *Node.js v26 Documentation — Built-in SQLite Module (`node:sqlite`)*. Recuperado de https://nodejs.org/api/sqlite.html
