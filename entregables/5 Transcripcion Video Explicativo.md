# Transcripción del Video Explicativo (`5 Video Explicativo.mp4`)

- **Archivo fuente:** `entregables/5 Video Explicativo.mp4`
- **Duración total:** 48 min 42 s (`2922.15 s`)
- **Unidad de aprendizaje:** Análisis y Diseño de Sistemas (`5CV4` — Equipo 1)
- **Sistema:** Sistema de Gestión Hospitalaria — Módulo de Admisión y Consulta General (Complejo Hospitalario Privado ESCOM)

---

## Segmento `00:00 – 05:00` | Introducción, Actores, Arquitectura y `CU-01` (Inicio)

Hola, nosotros somos el Equipo 1 del 5CV4, de la materia de Análisis y Diseño de Sistemas. Nuestro proyecto consiste en el desarrollo de un Sistema de Gestión Hospitalaria, específicamente del Módulo de Admisión y Consulta General del Complejo Hospitalario Privado ESCOM.

Para el desarrollo de este sistema partimos de una entrevista con el cliente, mediante la cual identificamos las necesidades del complejo hospitalario, los actores involucrados, los requerimientos funcionales y no funcionales, así como las diferentes reglas de negocio que debían considerarse.

Entre las principales problemáticas identificadas se encuentran la duplicidad en el registro de pacientes, la programación de citas en horarios empalmados, la falta de actualización de las cartillas médicas, el control de las referencias a especialidades y la gestión de servicios proporcionados al paciente.

Nuestro objetivo fue desarrollar una aplicación web que permitiera centralizar estas operaciones, facilitando la comunicación entre las distintas áreas del hospital y automatizando los procesos correspondientes a nuestro módulo. Durante este video mostraremos el funcionamiento de los 10 casos de uso definidos, sus trayectorias principales y alternativas, así como la correspondencia entre los resultados esperados y los resultados obtenidos durante la ejecución del sistema.

Antes de comenzar con los casos de uso, es importante mencionar que el sistema hospitalario completo contempla diferentes actores y áreas de trabajo; sin embargo, el alcance de nuestro equipo está delimitado a tres actores principales:

- El primero es el **Paciente**, identificado como `ACT-01`, quien puede consultar su cartilla médica, vacunas, recetas, historial de citas y notificaciones.
- El segundo es el **Recepcionista**, identificado como `ACT-02`, quien se encarga del registro de pacientes, programación y reasignación de citas, admisión inicial a urgencias y liquidación de cuentas.
- Finalmente tenemos al **Médico General**, identificado como `ACT-03`, quien realiza las consultas médicas, registra la información clínica, genera referencias a especialidades y expide recetas.

Igualmente, respecto a nuestra arquitectura, implementamos un modelo cliente-servidor. La interfaz fue desarrollada mediante HTML, CSS y JavaScript. Para el backend utilizamos Node.js mediante una API REST y para la persistencia de información utilizamos una base de datos relacional SQLite. De esta manera, cuando un actor realiza una operación desde la interfaz, se genera una petición al servidor, la cual procesa la información, aplica las validaciones correspondientes y realiza las operaciones necesarias sobre la base de datos.

En nuestra página principal —aquí donde estamos— podemos observar información general del hospital: indicadores, horarios, tarifas y el catálogo de las especialidades médicas disponibles. Para facilitar la demostración académica, el sistema permite seleccionar directamente los perfiles de los tres actores involucrados, que serían el Recepcionista, el Médico General y, pues bueno, el Paciente, como ya lo habíamos mencionado.

En este caso, comenzaríamos con nuestro primer caso de uso, denominado **"Registrar paciente y asignar cartilla médica"** (`CU-01`). Este caso de uso tiene como objetivo permitir al recepcionista el registro de un paciente que acude por primera vez al complejo hospitalario, generando su identificación dentro del sistema y asignándole automáticamente una cartilla médica. Como precondición, el recepcionista debe encontrarse en su módulo correspondiente y el paciente no debe estar registrado previamente con la misma CURP.

En este caso, llenando los datos, por ejemplo: Ana Sofía López Díaz, con la CURP `LODA950412MDFRRL08` y el RFC que es casi lo mismo, nada más que vamos a quitarle todo lo demás: `LODA950412AB3`. Y bueno, como les mencionaba...

---

## Segmento `05:00 – 10:00` | `CU-01` Registro de Pacientes, Categorías Etarias y CURP Duplicada

...el recepcionista debe proporcionar los datos personales del paciente, incluyendo su nombre, la CURP, el RFC con homoclave y la fecha de nacimiento, que en este caso la vamos a poner el 12 de abril de 1995. Aquí podemos seleccionar todo lo que es el año... es que no tengo mouse. Okay, aquí en el 95, en abril del 12. Vamos a poner que es el Titular; aquí tenemos varias opciones y, como es el Titular, no se tiene que poner ningún otro dato, aquí lo dice mismo en la leyenda. Vamos a ponerle que es femenino, lo vamos a dejar en 64 kg nada más para cambiarle, y que mida 1.75.

Como habíamos mencionado, tiene que llenar estos datos y obviamente la información de contacto: teléfono, contacto responsable de referencia / número de emergencia, y pues también tenemos que poner toda la dirección (*Calle Siempre Viva*) y si tiene algunas alergias conocidas o padecimientos crónicos. También el parentesco se representa mediante un código numérico del 1 al 5; aquí, como les había mencionado, tenemos desde el Titular que es el 1 hasta el 5 que son los hermanos.

De igual forma, una vez ingresada esta información procederíamos a registrar al mismo paciente. Aquí ya nos aparece que el paciente está registrado exitosamente, este es su folio y su cartilla está asignada a **Adultos Jóvenes**, que tiene 31 años. Aquí podemos ver el paciente que registramos ahorita.

Internamente, el frontend envía los datos mediante una petición `POST` a la API de pacientes. El servidor valida la información, comprueba que la CURP no se encuentre registrada —aquí podemos ver que son diferentes CURPs—, calcula la edad del paciente y determina la categoría de la cartilla que le corresponde, que aquí ya lo habíamos visto era **Adultos Jóvenes**.

Por ello se establecieron cinco categorías de acuerdo con la edad:
- De 0 a 11 años son **Infantes**.
- De 12 a 17 años son **Adolescentes**.
- De 18 a 39 años —que está en la categoría en la que registramos a este paciente— serían **Adultos Jóvenes**.
- De 40 a 64 años son **Adultos de Mediana Edad**.
- **Adultos Mayores** sería de 65 años o más.

Como podemos observar, el sistema ha determinado la categoría de Adultos Jóvenes sin que el recepcionista tenga que seleccionarla manualmente; también se ha generado el folio correspondiente al expediente del paciente.

Si volvemos a intentar registrar un paciente con la misma CURP —déjenme la copio—, debe rechazar esta misma operación. Por ejemplo, si la ponemos aquí y ponemos "Juanito López" con otros datos, y si precisamente intentamos registrarlo, nos da el mismo error que ya esperábamos: que ya existe un paciente registrado con la misma CURP que habíamos registrado del paciente anterior. Esto precisamente es correcto, ya que el primero recibió su cartilla correspondiente y los registros duplicados fueron rechazados. Como observamos durante la ejecución, ambos comportamientos coinciden...

---

## Segmento `10:00 – 15:00` | `CU-02` Agendar Cita General, Anti-Traslape (`RN-04`) y Horario (`RN-03`)

...con los criterios de aceptación establecidos para este caso de uso. Adicionalmente contamos con las pruebas `CP-01`, `CP-02` y `CP-03`, relacionadas con el registro, la clasificación por edad y el rechazo de CURPs duplicadas.

Una vez que el paciente se encuentra registrado, podemos continuar con el caso de uso número 2 (`CU-02`), que precisamente corresponde a **"Agendar citas de medicina general"**. Su objetivo es permitir que el recepcionista programe una cita médica respetando la disponibilidad de los médicos, los horarios de atención y las restricciones establecidas por el hospital. Las precondiciones son que el paciente se encuentre registrado, que exista un médico general disponible y que el horario solicitado sea válido.

Seleccionamos el tipo de consulta de medicina general —primero sería aquí en *Agendar y reasignar citas*—: sería consulta de medicina general, porque también tenemos la de especialidad, y posteriormente el paciente y el médico que proporcionaría la atención. En este caso seleccionamos medicina general, escogemos al paciente que acabamos de registrar (Ana Sofía), tendríamos aquí tres médicos —pondríamos a Alejandro Ramírez— y la fecha de cita, por ejemplo el jueves, y podríamos poner la parte del horario a las 10:30.

De acuerdo con las reglas de negocio implementadas, las consultas generales se realizan de lunes a viernes, en un horario de 9 de la mañana a 4 de la tarde, con una duración mínima de 15 minutos y máxima de 30 minutos. Aquí tenemos la duración: 15, 20 o 30 minutos; pondremos 20 minutos. Y el motivo de la consulta, simplemente para prueba pondremos que "le duele la manita", y podríamos generar la cita.

Aquí precisamente ya nos aparece que la cita fue agendada exitosamente y que queda disponible en el portal del paciente. Aquí ya nos aparece que está el paciente, el médico, el horario, la fecha, la duración y el motivo. Al confirmar la operación, el servidor verifica que la fecha no haya pasado, que la duración sea válida dentro del horario laboral y que no exista un conflicto con otra cita activa del médico o del paciente. Si todas las validaciones se cumplen, el sistema registra la cita en SQLite, genera su folio, establece el estado correspondiente a **programada** y genera un aviso para el paciente.

Esto fue el caso en el que todo sale correctamente, ya que precisamente para corroborar que se cumple la regla de negocio `RN-04` intentaremos registrar otra cita que coincida parcialmente con la que acabamos de programar. Internamente el sistema compara la hora de inicio y la hora de término de la nueva cita contra los intervalos de las citas activas existentes: si la nueva cita comienza antes de que termine otra y finaliza después de que esta haya comenzado, existe un traslape.

Por ejemplo, si ponemos ahora a Juanito en este horario, el jueves a la misma hora con el mismo doctor ("le duele la piernita a Juanito"), al agendar la cita precisamente habría un conflicto de horario porque el médico o el paciente ya tiene esa misma cita en ese horario (en este caso sería el doctor). E inclusive también si queremos un horario mayor al que está establecido aquí —que es de 9 de la mañana a 4 de la tarde—, por ejemplo a las 5 de la tarde (o 6:30), igual programamos cita y nos indica que el horario de consulta de medicina general es estrictamente de 9 de la mañana a 4 de la tarde.

Precisamente después de que el recepcionista haya programado una cita, interviene nuestro tercer actor: el **Médico General**. El caso de uso número 7 (`CU-07`) tiene como...

---

## Segmento `15:00 – 20:00` | `CU-07` Atención de Consulta General, Somatometría y Validación

...objetivo registrar la atención médica proporcionada al paciente, actualizar su expediente clínico y sincronizar la información correspondiente a su cartilla médica. Como precondición, debe existir una cita activa asignada al médico que realizará la consulta.

Aquí tenemos lo que son los médicos —teníamos tres— y al ingresar al portal del médico general podemos observar su agenda de citas. En este caso Alejandro tiene el calendario, y el sistema permite seleccionar al médico y la fecha que desea consultar. En este caso por defecto la agenda muestra el día actual, pero es posible seleccionar otra fecha para revisar las citas correspondientes. Al paciente anterior lo habíamos seleccionado para el día jueves; aquí está, y aquí mismo también ya cambia la información.

Esta funcionalidad se logró mediante el filtrado de los registros de citas almacenados en la base de datos, utilizando el identificador del médico y la fecha seleccionada, y además se distinguen los diferentes estados de las citas para que el médico pueda identificar cuáles se encuentran pendientes y cuáles ya fueron atendidas. Por ejemplo, esta fue del paciente que habíamos creado, y un día anterior tiene estas citas donde una ya está atendida y las otras todavía no suceden.

Seleccionando al paciente que creamos, el mismo médico introduciría los datos clínicos: el peso actual, la talla actual, la presión arterial, la temperatura y los síntomas subjetivos y padecimiento actual. Habíamos dicho que le dolía la manita, entonces vamos a ponerle "malestar general". En la exploración física el mismo médico evaluaría la condición; el diagnóstico clínico —como es una prueba— sería "diagnóstico prueba", y el plan de tratamiento "seguimiento médico".

Una vez seleccionada la cita, el médico puede registrar los signos vitales, la somatometría del mismo paciente, sus síntomas, la exploración física, el diagnóstico y el plan terapéutico. La información clínica registrada es diferente de la información que se presenta en la cartilla médica del paciente: mientras que el expediente clínico contiene las notas detalladas de la atención, la cartilla presenta información general como el peso, la talla, las vacunas y el historial de citas.

Una vez completados los datos, guardamos la consulta médica. En este caso el médico podría seleccionar si el paciente necesita alguna consulta con especialidad o no; para propósitos de lo que continuaría, lo seleccionaríamos. Internamente el servidor verifica que la cita corresponda al médico seleccionado y que se encuentre en un estado válido para recibir la atención; posteriormente registra la consulta en la base de datos, cambia el estado de la cita a **atendida** y sincroniza el peso y la talla del paciente con la información de la cartilla médica. De esta manera, una operación realizada desde el portal del médico tiene efectos sobre diferentes entidades relacionadas dentro de la base de datos.

De igual forma, una de las validaciones incorporadas durante las correcciones del sistema fue impedir que se registre una consulta médica para una cita cancelada. Las citas canceladas pueden conservarse como parte del historial, pero no deben estar disponibles para iniciar una nueva atención médica. Estas restricciones también se encuentran en el servidor, por lo que no depende únicamente de ocultar una opción dentro de la interfaz. El resultado esperado era almacenar correctamente la nota clínica, actualizar el estado de la cita, sincronizar los datos somatométricos del paciente y también...

---

## Segmento `20:00 – 25:00` | `CU-08` Referencia a 22 Especialidades y `CU-03` Cita Especialidad (Inicio)

...al consultar nuevamente la información podemos comprobar si estos cambios se han realizado correctamente. Este comportamiento se encuentra relacionado con las pruebas que serían `CP-14` y `CP-15`, correspondientes al filtrado por médico y al registro de la atención clínica.

En esta parte, como le había mencionado, el médico podía referir a una especialidad; todavía no lo he hecho porque precisamente sería el caso de uso número 8 (`CU-08`), que continuaría con **"Generar solicitud de referencia a especialidad"**.

Durante una consulta médica general puede presentarse la necesidad de que el paciente reciba atención por parte de un especialista. Para resolver esta situación se desarrolló el caso de uso número 8, correspondiente a la generación de una solicitud de referencia a especialidad. El médico general es el encargado de determinar durante la consulta si el paciente requiere atención especializada; en este caso simularíamos que sí.

Dentro del formulario de atención médica podemos seleccionar la opción de referencia, elegir la especialidad de destino, indicar el motivo y establecer la prioridad de atención. En este caso tenemos diferentes especialidades; actualmente contamos con un catálogo de 22 especialidades médicas —aquí dice hasta 22—, superando el mínimo de 20 establecido en los requerimientos. Además, durante las últimas modificaciones se amplió el catálogo de médicos disponibles y contamos con dos especialistas por cada especialidad, dando un total de 44 médicos especialistas, además de los tres médicos generales.

Cuando se registra la referencia, el servidor genera un folio único y la almacena relacionada con el paciente, el médico general, la consulta de origen y la especialidad solicitada. Inicialmente la referencia permanece en estado pendiente de cita; esta referencia no representa todavía una cita programada, sino la autorización necesaria para que el recepcionista pueda realizar posteriormente el agendamiento correspondiente.

Entonces, por ejemplo, si le duele la manita lo podríamos pasar directamente con **Traumatología y Ortopedia**. Podemos poner la prioridad clínica normal y el motivo es que "se le rompió la manita". Guardamos y se actualiza. Como lo habíamos mencionado en el caso de uso anterior, se generó la solicitud de referencia a la especialidad que es esta, para la misma recepción, como les había mencionado ahorita.

El resultado esperado consiste en generar esta misma solicitud de referencia válida y dejarla disponible en recepción, como les mencionaba está aquí. La prueba asociada es la `CP-16`, la cual comprueba el catálogo de especialidades y el flujo de referencia. En la versión actual también se verificó la disponibilidad de médicos para las 22 especialidades.

Una vez que el médico general ha generado una solicitud de referencia, regresamos al módulo del recepcionista para ejecutar nuestro tercer caso de uso (`CU-03`), correspondiente al **"Agendamiento de citas de especialidad"**. La principal diferencia respecto a una cita de medicina general es que, para programar una consulta de especialidad de primera vez, es obligatorio contar con una referencia emitida previamente por un médico general. Entonces, aquí tenemos la parte de agendar y reasignar citas.

Si seleccionamos un paciente que no cuenta con una solicitud de referencia, el sistema debe impedir que se programe la misma cita. Esto permite asegurar que el flujo de atención respeta las reglas de negocio establecidas por el cliente, evitando que recepción genere citas de especialidad sin autorización médica correspondiente. Este escenario precisamente se encuentra contemplado en la prueba `CP-08`.

Ahora seleccionaríamos al paciente para el cual generamos una referencia durante la consulta anterior: tenemos las generales y las que requieren solicitud de referencia, y los que sí tienen solicitud de referencia solamente tenemos estos dos. El que nosotros habíamos creado era Ana Sofía; la seleccionamos...

---

## Segmento `25:00 – 30:00` | `CU-03` Cita de Especialidad y `CU-09` Receta NOM-024 + Bloqueo Controlados

...y en primer lugar, la referencia debe pertenecer al paciente seleccionado (fue Ana Sofía). En segundo lugar, la especialidad de la cita debe coincidir con la especialidad indicada en la referencia —habíamos puesto anteriormente que era Traumatología y Ortopedia—. Y en tercer lugar, el médico seleccionado debe pertenecer a esa especialidad; por lo tanto, no podemos ponerle médicos de Cardiología u otro, tiene que ser específicamente el que se había seleccionado. Y precisamente la referencia debe encontrarse pendiente de agendamiento, ya que una orden utilizada no puede emplearse para generar otra cita de primera vez.

Una vez seleccionados los datos, la fecha y el horario correspondiente, procederíamos a guardar y crear la cita. Aquí tenemos los médicos seleccionados: ponemos a Fernando, el mismo paciente aquí está, y la fecha de cita pues es de lunes a viernes, entonces podríamos el día viernes; la hora de inicio podríamos ponerle 10:30 y duraría 20 minutos. Programamos cita y esta cita se ha agendado exitosamente; la notificación queda disponible en el portal del mismo paciente. Después de guardar la cita, el sistema actualizaría automáticamente el estado de la referencia a **cita agendada**, que es lo que está aquí.

Continuando con el flujo, tendríamos el caso de uso número 9 (`CU-09`), que es **"Expedir la receta médica"**. En este caso continuamos con el médico general; su objetivo es permitir al médico generar una receta vinculada con una consulta previamente atendida, incorporando los datos del paciente, del médico y del medicamento indicado.

Precisamente aquí una de las principales restricciones establecidas durante el levantamiento de requerimientos es que el médico general únicamente puede prescribir medicamentos permitidos dentro de su catálogo, mientras que los medicamentos clasificados como controlados se encuentran restringidos. Para demostrar esta regla de negocio intentaremos generar una receta seleccionando un medicamento clasificado como controlado.

Internamente cada medicamento cuenta con una clasificación dentro de la base de datos. El servidor consulta esta clasificación y determina si la operación puede ser realizada por el médico general; en caso de que el medicamento se encuentre restringido, el sistema debe rechazar la expedición de la receta. Aquí en el portal del médico general seleccionamos al médico (Alejandro), seleccionamos la misma cita —el que habíamos creado desde el principio era Ana Sofía—, fecha de expedición el día jueves y que el mismo día jueves se le entregue. Podemos ver aquí los medicamentos que tenemos en farmacia y, como les había mencionado, cada uno cuenta con su clasificación.

Una vez que tenemos distribución general y este controlado o solo especialista, si lo ponemos aquí —esto lo podemos dejar aquí por default, ya el médico lo seleccionaría— y si intentamos firmar y expedir la receta, nos arrojaría este mismo error: que no se puede emitir la receta, el medicamento *Sulfato de Morfina* es controlado y solo puede ser prescrito por un médico especialista. Entonces no se permite completar esta operación, porque como les mencionaba es un medicamento controlado; esta validación corresponde a la regla de negocio `RN-08` y la prueba `CP-17`.

Ahora realizaremos la trayectoria principal seleccionando un medicamento que sí se encuentre permitido para medicina general, que en este caso seleccionamos aquí *Ibuprofeno* "para la manita". El médico debe indicar la información de la posología, las instrucciones correspondientes, la fecha de expedición y la fecha de surtimiento. El servidor calcula automáticamente la fecha de vencimiento considerando una vigencia...

---

## Segmento `30:00 – 35:00` | `CU-09` Receta NOM-024 (Impresión) y `CU-04` Reasignación Médica

...de 72 horas naturales (perdón, había dicho 70 días, son 72 horas naturales a partir de la fecha de surtimiento), según las reglas establecidas para nuestro proyecto. Y posteriormente genera el folio de la receta y relaciona los datos del medicamento con la consulta médica que le dio origen.

Entonces aquí vamos a surtirla. Se surtió; ya realmente nos aparece aquí (que sería esta nueva). Y como podemos observar, el sistema presenta un formato imprimible que incorpora los datos del médico, del paciente, la información del medicamento, las fechas correspondientes y su vigencia. Este formato fue diseñado tomando como referencia los campos normativos considerados durante el análisis de requerimientos. También se incorporó una funcionalidad para imprimir o guardar la receta como archivo PDF. Durante las pruebas iniciales se identificó un defecto que ocasionaba que se imprimiera también el contenido de la página web que se encontraba detrás de la receta; entonces se corrigieron los estilos de impresión para que únicamente se muestre el documento seleccionado.

El resultado esperado es que los medicamentos permitidos generen una receta correctamente y que los medicamentos restringidos sean rechazados, que es lo que ya sucede. Estos escenarios corresponden a las pruebas `CP-17` y `CP-18`. Aquí podemos ver todos los datos: la expedición, el surtimiento, el paciente, el médico y toda la información de los medicamentos. Esto precisamente concluiría con este caso de uso.

Continuando, dentro de un complejo hospitalario puede ocurrir que un médico no se encuentre disponible para atender las citas que tenía programadas. Entonces, para evitar la cancelación inmediata de estas consultas, desarrollamos el caso de uso número 4 (`CU-04`), correspondiente a la **"Reasignación de citas por ausencia médica"**, y su objetivo principalmente es permitir al recepcionista asignar una cita existente a otro médico disponible. Como precondición, debe existir una cita activa que se encuentre asignada a un médico y debe existir otro médico que pueda proporcionar la atención correspondiente.

En el apartado de reasignación —que sería este mismo— seleccionamos la cita que deseamos modificar y posteriormente el médico que sustituiría al médico original. Al realizar esta operación, el sistema comprueba que el nuevo médico sea diferente al anterior, que corresponda al tipo de consulta y que no tenga otra cita activa en ese mismo intervalo de horario.

Una vez realizada la validación, se actualiza el médico asignado a la cita y se genera un aviso que permite informar al paciente acerca del cambio. Este aviso también incorpora la posibilidad de que el paciente realice posteriormente una reprogramación desde su portal. Aquí teníamos la cita de Ana Sofía con el médico Fernando Guzmán; en este caso lo seleccionaríamos y al mismo de Traumatología y Ortopedia. Aquí lo seleccionamos y ponemos *Reasignar cita*. Aquí mismo ya se realizó la asignación y la notificación queda disponible en el portal del mismo paciente. Aquí ya tenemos que aparece **reprogramada** y que de igual forma ya es otro doctor, que ahora es el Dr. Roberto Villanueva Silva.

Si el médico sustituto ya cuenta con una cita durante el horario solicitado, el sistema rechaza la misma asignación. Esta validación fue reforzada durante las últimas correcciones para garantizar que la regla de antitraslape también se aplique cuando se modifica una cita existente y no solamente cuando se crea una nueva. El resultado esperado era conservar la cita del mismo paciente —que la conservamos—, actualizar el médico que proporciona la atención y generar el aviso correspondiente; todo eso ya sucedió.

La prueba `CP-10` comprueba el funcionamiento de esta operación. En nuestra implementación las notificaciones se generan y se presentan dentro del sistema; el envío es mediante un proveedor externo de SMS o WhatsApp y se mantiene como una posible integración posterior. Asimismo, en dado caso de que quisiéramos otra especialidad, obviamente el mismo sistema no nos lo permitiría, ya que debemos seleccionar...

---

## Segmento `35:00 – 40:00` | `CU-10` Portal del Paciente, Cartilla Digital, Avisos y Autogestión

...el mismo médico correspondiente al área. Entonces esto precisamente concluiría con el caso de uso número 4.

Hasta este momento hemos observado las funcionalidades correspondientes al recepcionista y al médico general; precisamente ahora presentaremos las funcionalidades del paciente mediante el caso de uso número 10 (`CU-10`). Este caso de uso tiene como objetivo permitir al paciente consultar su información médica general, su historial de citas, sus recetas, sus vacunas y los avisos generados por las diferentes operaciones del sistema. Como precondición, el paciente debe encontrarse registrado dentro del padrón hospitalario.

En este caso vamos a entrar al portal del paciente. Podemos seleccionar todos los pacientes: está Juanito, todos los demás, y el que hemos estado creando hasta el momento es Ana Sofía. Al ingresar a su portal podemos observar la **Cartilla Médica Digital**, en la cual se presenta la información general del paciente y la categoría que corresponde de acuerdo con su edad. Aquí tenemos todos los datos: edad de 31 años, el peso, talla, tipo de sangre, entre otra información.

Una característica importante es que estos datos se encuentran relacionados con la información que se registra durante las consultas médicas. Por ejemplo, si durante una consulta se actualiza el peso o la talla, esta información también debe reflejarse en la cartilla del paciente, que aquí ya estaría cambiando. Como observamos, existe una comunicación entre los datos registrados por el mismo médico general y la información que posteriormente consulta el paciente. Adicionalmente el paciente puede consultar las vacunas registradas, las recetas emitidas y su historial de citas. Esta separación se implementó mediante el filtrado de la información que se devuelve a cada vista; para una implementación hospitalaria real, sería necesario contemplar este comportamiento con autenticación y autorización por identidad.

Aquí tenemos el historial de citas del paciente, que son las que hemos estado creando: esta fue con el médico general, esta ya fue con el especialista (que anteriormente la habíamos reprogramado), y toda la parte del esquema de vacunación.

Dentro del mismo portal también encontramos una bandeja de avisos —que sería esta misma— donde se presentan las notificaciones generadas cuando se programa o se modifica una cita. En este caso podemos consultar el aviso correspondiente a la reasignación que realizamos previamente desde el portal de recepción: esta fue la primera cita con el Dr. Alejandro Ramírez (cita general), esta fue la notificación con el especialista, y aquí —como habíamos dicho en el caso de uso anterior— se le notificaba al paciente que había una reprogramación: fue reasignada con el especialista en la especialidad correspondiente y puede cambiar la fecha desde el enlace de autogestión.

Aquí tenemos la parte de **autogestión de la cita por reasignación del mismo paciente**: como habíamos mencionado en el caso de uso anterior, el mismo paciente también puede reasignar sus citas. Si el paciente no puede asistir a la fecha inicialmente programada, cuenta con una opción de autogestión mediante la cual puede solicitar un cambio de fecha y horario. Para realizar esta operación seleccionamos la cita que deseamos reprogramar e indicamos una nueva fecha y una nueva hora. El servidor verifica nuevamente las reglas de negocio relacionadas con los horarios laborales, las fechas pasadas, el estado de la cita y la disponibilidad tanto del médico como del paciente; si las condiciones son válidas, se actualiza la cita existente conservando su relación con el paciente y el médico correspondiente.

Al igual que en recepción, seleccionamos aquí la cita de especialidad, la fecha que queramos agendar —por ejemplo la siguiente semana, el día 15—, y la dejamos en 11:30. Confirmamos el cambio de fecha y sí nos permite: precisamente la confirmación del cambio nos indica que ha sido reprogramada exitosamente con la fecha y el horario establecidos...

---

## Segmento `40:00 – 45:00` | Verificación de Reprogramación (`CP-19`/`CP-20`), `CU-05` Urgencias y `CU-06` Facturación (Inicio)

...que habíamos indicado.

Precisamente para comprobar que la modificación se realizó correctamente, podemos regresar a la agenda de recepción —que sería aquí— y verificar que la misma cita ahora cuenta con la nueva fecha y hora. Por ejemplo, aquí tenemos que es Ana Sofía: habíamos dicho que ahora sería el día 15 a las 11:30. Entonces también aquí ya se hace el cambio y se puede visualizar que el mismo paciente puede reprogramarla. Estos comportamientos se encuentran relacionados con las pruebas `CP-19` y `CP-20`.

Además de las consultas médicas programadas, el complejo hospitalario debe contar con un mecanismo para registrar pacientes que requieran atención inmediata. Para ello desarrollamos el caso de uso número 5 (`CU-05`), correspondiente a la **"Admisión inicial a urgencias"**. A diferencia de una consulta general o de especialidad, este proceso no requiere la existencia de una cita previa. El objetivo de nuestro módulo es realizar el registro administrativo inicial del paciente y proporcionar la información necesaria para su canalización al área correspondiente.

Aquí sería nuestra admisión a urgencias sin cita: el recepcionista selecciona al paciente y registra los padecimientos conocidos. Por ejemplo, vamos a seleccionar a Juanito (ya habíamos dejado a Juanito), el motivo de ingreso, la información del responsable y la clasificación de prioridad. En padecimientos crónicos y antecedentes reportados podemos poner "ejemplo" (simplemente es un ejemplo); el motivo es que "se cayó"; nombre del familiar responsable: "familiar de Juanito", y el teléfono del responsable (`5599...`).

Dentro del sistema se contemplan tres niveles de triaje representados por los colores verde, naranja y rojo: el verde es el de menor prioridad, el naranja de observación y prioridad intermedia, y el rojo de estado crítico. Una vez completada la información, el servidor genera el folio de ingreso a urgencias y almacena los datos correspondientes en la base de datos. Dentro de los requerimientos también se considera un límite de 200 pacientes por turno; actualmente se contempla el control de capacidad, aunque el conteo específico por turno permanece como una limitación de esta versión.

El resultado esperado de este caso de uso es registrar correctamente una admisión sin necesidad de programar una cita previa. Como podemos observar, se genera el registro correspondiente al paciente, queda admitido administrativamente, y esta operación fue verificada mediante la prueba `CP-11`. Es importante mencionar que la atención clínica posterior en urgencias corresponde a otro módulo del sistema hospitalario, por lo que nuestro alcance termina en el registro inicial.

Como último caso de uso (`CU-06`), presentamos la **"Liquidación de cuentas y emisión del comprobante al egreso del paciente"**. Debido a que el complejo hospitalario es de carácter privado, durante el levantamiento de requerimientos se establecieron diferentes tarifas de acuerdo con los servicios proporcionados. Una de las principales reglas de negocio consiste en que la liquidación de la cuenta se realiza después de proporcionar el servicio correspondiente.

Para realizar la liquidación, el recepcionista selecciona al paciente, registra o confirma sus datos fiscales y agrega los conceptos de cobro correspondientes a los servicios proporcionados. Para esta demostración estaríamos seleccionando, por ejemplo, al paciente Juanito que ya salió; le vamos a cobrar: aquí está el folio de Constancia de Situación Fiscal y su RFC para la misma facturación. Marcamos estancia en urgencias, consulta de especialidad también (supongamos), y días de hospitalización vamos a poner 5 días.

Internamente el sistema calcula los importes de los conceptos seleccionados, obtiene el subtotal, calcula el impuesto configurado para este escenario y determina el importe total de la cuenta...

---

## Segmento `45:00 – 48:42` | `CU-06` Facturación CFDI al Egreso, Prueba Negativa (`CP-13`) y Conclusión Final

...En nuestro ejemplo, los mismos 5 días de estancia representan $1,800 pesos en honorarios por cada 3 días, agregándose estos honorarios y costos totales. Una vez realizada la operación, se genera el folio correspondiente y se registra la liquidación dentro de la base de datos. El sistema también proporciona una vista imprimible donde se puede consultar el desglose de los servicios y los importes registrados.

Aquí la generamos y ya mismo nos sale el cálculo total, y podemos ver el historial de facturas emitidas en recepción. Como les había mencionado, el mismo Juanito puede verificar la factura digital donde estaría toda la información —seleccionamos casi todo, ahora sí que se endeudó—. Podemos ver todo lo que es el subtotal neto más el IVA y el total liquidado al egreso, confirmando los datos y los métodos de pago (tarjeta de crédito, etcétera).

De igual manera, si Juanito quiere imprimir toda la factura y demás, aquí tiene la opción de imprimir y visualizar a mayor detalle la información de la factura. Aquí está la información lista para imprimir como les había mencionado; podemos cerrar la vista.

Una trayectoria alternativa consiste en intentar generar un comprobante sin conceptos de cobro. En este escenario el sistema debe rechazarnos la operación para evitar la generación de comprobantes sin servicios asociados; este comportamiento se encuentra contemplado dentro de la prueba `CP-13`. Por ejemplo, seleccionamos a Ana Sofía, le ponemos transferencia electrónica —sus datos ya están ahí—, aquí no vamos a seleccionar ningún dato de cobro, y nos debería arrojar un error: precisamente indica que se debe agregar al menos un concepto de cobro en la factura.

Este mismo resultado era el esperado: debe generar un comprobante con los conceptos seleccionados y los importes correspondientes (en el caso sin conceptos no los genera porque no seleccionamos ninguno, y en Juanito sí se los cobra).

Como conclusión, mediante el desarrollo de este proyecto logramos aplicar los conocimientos adquiridos durante la unidad de aprendizaje de Análisis y Diseño de Sistemas, comenzando desde el levantamiento de requerimientos hasta la implementación y verificación de una aplicación funcional. El sistema desarrollado permite relacionar las actividades del paciente, el recepcionista y el médico general mediante los 10 casos de uso definidos para nuestro módulo. Asimismo, se implementaron diferentes mecanismos para validar la información, controlar las operaciones y conservar la consistencia de los datos almacenados.

Aunque existen funcionalidades que pueden ampliarse posteriormente —como la autenticación de usuarios, la integración con servicios externos de notificación y facturación—, consideramos que el proyecto demuestra los principales procesos del Módulo de Admisión y Consulta General. Con esto concluimos la presentación y demostración de nuestro sistema. Muchas gracias, bonito día.
