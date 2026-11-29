Gestión hospitalaria 
Objetivo. El hospital busca el desarrollo de un sistema donde intervienen los médicos, urgencias, farmacia, administración, laboratorio, así como la asignación de las citas del paciente. 
Busca que se gestione el registro y agrupación de los pacientes, historial clínico, estudios, entre del paciente, así como la farmacia 
Actores: doctores. Generales, urgencias, pasantes. Brindar atención médica, diagnóstico, tratamiento. Consultar y modificar historia médica
Enfermeros. Aplicar mandatos del doctor. Cuidado de pacientes, checar historia clínica, etc
Admin. Cuentas del usuario, asignar roles: Encargados de farmacia (inventario de farmacia, surtir recetas, etc),
personal de recepción (datos de pacientes, programar citas de especialidad)

Lab
Cómo se contacta cuando hay anomalías en los estudios?
Una vez que se dan los resultados, estos se anexan al expediente. Al encontrar una anomalía, se contacta al usuario por medio del contacto dejado al iniciar su historial clínico. Si los laboratorios fueron pedidos por un médico, dado a qué el paciente está hospitalizado, estos se anexan al historial clínico y se dirigen al médico directamente 

Cómo se generan las citas?
Generar citas: tiene una zona de urgencias (sin cita) Medicina general (con cita), especialidad (con previa solicitud por parte del médico gral)
Hospitalizado (no. expediente, no. de cama, causa por ingreso (código de servicio), triaje (verde-salida, naranja-observación, rojo-cuidados intensivos)

Proceso paso a paso desde que llega un paciente. Urgencias 
Llega a urgencias, administración, en urgencias registran datos (nombre, dirección, padecimientos, causa por la cual llegó a urgencias), pasa a médico y evalúa: si es crítico se queda en observación determinado por el medico de urgencia y redirige a medicina especializada; si no es crítico, trata al paciente y dirige su salida.Ambos tienen acceso a historia clínica

Función de la cartilla médica del paciente (actualizando)
Registro de vacunas, citas (urgencias, médico general, entre otras), padecimientos, peso, talla, edad, fecha de nacimiento, dirección, foto, si es derechoambiente principal o parentesco del principal. Los cambios de cartilla se hacen automáticamente en el sistema a los 65 años (adultos mayores), 40 años (adultos de mediana edad), 18 años (adultos jóvenes, 12 años (adolescentes), menos (menores de edad)

Cuáles son los actores y sus permisos 
Divididos por areas
Área de Atención médica 
Paciente. Recibe servicios médicos y consulta de citas
Médico general. Atender citas, revisar citas al día, diagnosticar, llenar expedientes, referir pacientes a especialidad 
Médico especialista. Diagnosticar, ordenar estudios, dar alta en urgencias (en caso de interconsulta), registran una cirugía 
Médico docente. Observación del estudiante de med (cualquier tipo de médico)
Médico urgencia. Atender pacientes, ver historial clínica de todos los pacientes

Área de Servicios hospitalarios
Enfermero. Cuidados, registrar signos vitales, visualizar tratamientos 
Personal de lab. Recibir muestras, gestionarlas, indicar toma de muestras para pacientes, generar estudios, resultados clínicos. Para estudios específicos, por aparte, no incluidos e lon el sistema 
Farmacéutico. Dar de alta medicamentos, surtir recetas 
Cirujano. Registrar procedimiento, qué se hizo, cómo se hizo, cuándo se hizo 
Anestesiólogo. Valorar conforme a los valores del paciente, así como...
Personal de quirófano. Preparación, disponibilidad, programar cirugías, mínimo un estudiante de med

Área Administrativa
Recepcionista. Registros, citas, gestión de cargos, pagos, facturación 
Estudiante de med. Clases o prácticas, clínicas supervisada por médico (cualquier tipo de médico), NO puede realizar registro del paciente, NO da consulta,  solo visualizar información. Con código (R1, R2, R3, R4. Estos últimos dos son los únicos en quirófano)
Coordinador académico 
Administrador del sistema. Roles, reportes, catálogos, todo
Personal administrativo de facturación 

No anoté lo de las medicinas 
Quién autoriza? El director del complejo (administrador)

Protocolo si alguien fallece
Fuera del sistema (no contemplar)

En laboratorio, hay de caracter de urgencia? 
Solo los de cuidados intensivos

Especialidades? 
Mínimo 20

Quirófanos
Antes de empezar, con consulta de especialidad (de 9am a 2pm l-v y de 3 a 9 pm l-v) 
Asigna horario dentro de consulta o en horario de trabajo o fuera de horario. 
Tipo de sangre, cuáles elementos requiere (anestesiólogo, cuántos especialistas, cantidad de enfermeros, permite estudiantes de med?). Al aceptar, el Sistema brinda un sistema de horarios para agendar quirófano, solo si es de emergencia y si viene de urgencia (solo para reprogramar cirugía), el sistema debe de avisar al médico la reprogramación. 
Horarios. Para todos los meds generales 6am a 5pm - 1pm a 10 pm (especialidad), 7am a 2pm - 2pm a 10pm - 10pm a 7am (urgencias con rotación). No entendí lo de las 2hrs antes 

Hay jefes? 
Preferentemente desde el admin 

Después de una cirugía hay que ir a hospitalización obligatorio

No entendí lo de los pagos, complejo privado, encargado de las medicinas 

Máximo de personal por turno?
Urgencias hasta 200 personas, con índice aprox de 1 médico y enfermero por cada 5 pacientes (no siempre se cumple la regla pero es lo ideal)

Información de una receta médica 
Norma NOM-024-SSA3-2012 
Nombre del médico, firma, cédula, institución, institución de egresado, domicilio del complejo, contacto del médico o complejo, norma farmacéutico (inyección, jarabe, tableta), duración del tratamiento, fecha de expedición, nombre del paciente, peso, talla, año de nacimiento, etc 

Max o min de citas? 
Lo que cumpla en su horario, entre 15 y 20 min. 

Ocupabilidad del hospital? 
Dinámico 

Cuántos cuartos y camas por área? 
Por área 2 cuartos, con entre 5 y 10 camas, varía con la disponibilidad, todos los cuartos tienen la misma dimensión 

Cancelar recetas? 
Tienen una fecha de expedición y fecha de surtimiento (cuándo se hacen efectivas en farmacia), con 72 hrs hábiles para cambiar la receta 

El paciente debe de recibir un SMS o wa para gestión de citas (programación o reprogramación) 

Identificador del paciente 
Rfc con homoclave o Curp. Si es con parentesco, generar un código (2 - cónyuge, 3 - hijos, 4 - padres o hermanos)

Alertas de stock en farmacia 
Cada mes o cuando sean menos de 25 o cuando estén a punto de caducar

Farmacia controla medicamento, desde el quirófano hasta urgencias, etc

Cada fin de mes se hace inventariado de medicamentos
La farmacia se abastece a la semana de hacer la solicitud. 

Generar documentos digitales (facturas, reportes etc) dependiendo el área 

Información para inventario del medicamento. 
Nombre del medicamento, posología (peso), tipo de medicamento (jarabe, pastilla, etc), cantidad, entre otras 

Costo por servicio
1200-2000 medicina de especialidad 
500 medicina general 
1000 urgencias 
200 por hospitalización x día 
El pago es cuando egrese 

Datos para la factura 
Costos netos, en qué día, cantidad, total, honorarios y estancia 

Cada 3 días hospitalizado es un salario de médico 1200-2000 (honorarios)

A falta de médico o doctor, que se hace? 
Reasignación de médico disponible a través de link o celular para preguntar por reasignación de médico o reprogramación

Todo por honorarios. 
Costos de medicamentos lo ponemos nosotros 
A los fármacos agregar 15%-20%

Estas son mis notas, me faltaron unas cuantas cosas porque iba rápido. Si pueden complementarlo pues que mejor