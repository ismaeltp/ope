import { associations } from "./associations";

// Cada bloque reúne cuatro preguntas con alternativas comunes.
export const bank = [
  [
    {
      "Artículo 1":
        "¿Dónde se enumeran los valores superiores del ordenamiento español?",
      "Artículo 9.3":
        "¿Qué precepto garantiza la jerarquía normativa y la seguridad jurídica?",
      "Artículo 14":
        "¿Qué artículo proclama la igualdad de los españoles ante la ley?",
      "Artículo 43":
        "¿Qué artículo reconoce el derecho a la protección de la salud?",
    },
    {
      "Las Cortes Generales":
        "¿Quién aprueba los Presupuestos Generales del Estado?",
      "El Gobierno": "¿Quién dirige la política interior y exterior?",
      "El rey": "¿Quién ostenta la Jefatura del Estado?",
      "El pueblo español": "¿En quién reside la soberanía nacional?",
    },
    {
      "Artículo 15":
        "¿Qué precepto constitucional protege la integridad física y moral?",
      "Artículo 18": "¿Dónde se garantiza la intimidad personal y familiar?",
      "Artículo 24": "¿Qué artículo garantiza la tutela judicial efectiva?",
      "Artículo 31":
        "¿Dónde se establece el deber de contribuir según la capacidad económica?",
    },
    {
      "Pluralismo político":
        "¿Cuál es un valor superior expresamente enumerado en el artículo 1.1?",
      "Jerarquía normativa":
        "¿Qué principio impide que un reglamento contradiga una ley superior?",
      "Publicidad de las normas":
        "¿Qué garantía del artículo 9.3 se refiere a la difusión oficial de las normas?",
      "Interdicción de la arbitrariedad":
        "¿Qué principio prohíbe el ejercicio caprichoso del poder público?",
    },
    {
      "El Senado": "¿Cuál es la Cámara de representación territorial?",
      "El Congreso de los Diputados":
        "¿Qué Cámara vota la investidura del presidente del Gobierno?",
      "El Tribunal Constitucional":
        "¿Qué órgano resuelve recursos de amparo constitucional?",
      "El Poder Judicial":
        "¿En qué poder se integran los jueces y magistrados que ejercen la jurisdicción ordinaria?",
    },
  ],
  [
    {
      "Artículo 20":
        "¿Dónde regula el Estatuto andaluz el derecho a declarar la voluntad vital anticipada?",
      "Artículo 22":
        "¿Qué artículo estatutario recoge la segunda opinión médica?",
      "Artículo 36":
        "¿Dónde figura el deber estatutario de usar responsablemente los servicios públicos?",
      "Artículo 55":
        "¿Qué precepto estatutario distribuye competencias en salud, sanidad y farmacia?",
    },
    {
      "El Parlamento de Andalucía":
        "¿Quién elige a la persona titular de la Presidencia de la Junta?",
      "La Presidencia de la Junta":
        "¿Quién dirige y coordina la actividad del Consejo de Gobierno?",
      "El Consejo de Gobierno":
        "¿Qué órgano colegiado ejerce las funciones ejecutivas de la Junta?",
      "El Tribunal Superior de Justicia de Andalucía":
        "¿Qué institución tiene su sede en Granada?",
    },
    {
      "Título preliminar":
        "¿Dónde establece el Estatuto la capitalidad de Sevilla?",
      "Título I":
        "¿En qué título estatutario se recogen derechos sociales y deberes?",
      "Título II":
        "¿Qué título del Estatuto andaluz aborda las competencias autonómicas?",
      "Título IV":
        "¿Qué título estatutario regula la organización institucional autonómica?",
    },
    {
      "Organización interna de sus centros sanitarios":
        "¿Qué materia sanitaria corresponde en exclusiva a Andalucía según el artículo 55.1?",
      "Sanidad interior":
        "¿En qué ámbito sanitario ejerce Andalucía competencia compartida?",
      "Productos farmacéuticos":
        "¿Sobre qué materia atribuye el artículo 55.3 la ejecución de la legislación estatal?",
      "Sanidad exterior":
        "¿Qué competencia estatal se refiere al control sanitario del tráfico internacional?",
    },
    {
      "Segunda opinión":
        "¿Qué derecho permite solicitar otra valoración de un diagnóstico en los supuestos previstos?",
      "Libre elección":
        "¿Qué derecho estatutario permite escoger profesional y centro en los términos legales?",
      "Garantía de tiempo de acceso":
        "¿Qué derecho se relaciona con un plazo máximo de espera asistencial?",
      Confidencialidad:
        "¿Qué garantía protege la información sobre el proceso asistencial frente a divulgaciones indebidas?",
    },
  ],
  [
    {
      "Ley 14/1986": "¿Cuál es la Ley General de Sanidad?",
      "Ley 2/1998": "¿Qué norma es la Ley de Salud de Andalucía?",
      "Ley 41/2002": "¿Cuál es la ley básica de autonomía del paciente?",
      "Ley 55/2003":
        "¿Qué ley aprueba el Estatuto Marco del personal estatutario?",
    },
    {
      "El Estado":
        "¿Quién establece las bases y la coordinación general de la sanidad?",
      "Los ayuntamientos":
        "¿Qué administraciones ejercen el control sanitario local de residuos y edificios?",
      "Las comunidades autónomas":
        "¿Quién organiza sus propios servicios sanitarios en el ámbito autonómico?",
      "El Consejo Interterritorial del SNS":
        "¿Qué órgano permanente facilita la cooperación sanitaria entre el Estado y las autonomías?",
    },
    {
      "Promoción de la salud":
        "¿Qué finalidad predomina en un proyecto comunitario para fomentar hábitos saludables?",
      Prevención:
        "¿Qué finalidad específica tiene una campaña de vacunación frente a la gripe?",
      Curación:
        "¿Qué objetivo persigue un tratamiento destinado a eliminar una infección ya establecida?",
      Rehabilitación:
        "¿Qué objetivo predomina al recuperar la capacidad funcional tras una estancia en UCI?",
    },
    {
      "Sistema Nacional de Salud":
        "¿Qué conjunto integra los servicios de salud estatales y autonómicos?",
      "Sistema Sanitario Público de Andalucía":
        "¿Qué sistema agrupa los recursos y actuaciones sanitarias públicas de Andalucía?",
      "Área de salud":
        "¿Qué estructura territorial de la Ley General de Sanidad se divide en zonas básicas?",
      "Zona básica de salud":
        "¿Cuál es el marco territorial básico de la atención primaria?",
    },
    {
      "La Consejería competente en salud":
        "¿Quién propone el Plan Andaluz de Salud al órgano que lo aprueba?",
      "El Consejo de Gobierno": "¿Quién aprueba el Plan Andaluz de Salud?",
      "El Parlamento de Andalucía":
        "¿A qué institución se remite el Plan Andaluz de Salud para su conocimiento?",
      "La población andaluza":
        "¿De qué colectivo se analiza el estado de salud para establecer prioridades en el Plan Andaluz de Salud?",
    },
  ],
  [
    {
      "Consejería de Salud competente":
        "¿Qué órgano de la Junta define la política sanitaria y planifica el sistema?",
      "Servicio Andaluz de Salud":
        "¿Qué agencia adscrita a la Consejería gestiona centros y recursos asistenciales?",
      "Distrito de atención primaria":
        "¿Qué estructura de primaria organiza y apoya las zonas básicas de su ámbito?",
      "Área de gestión sanitaria":
        "¿Qué estructura integra la gestión hospitalaria y de primaria de un territorio?",
    },
    {
      "Dirección gerencia hospitalaria":
        "¿Qué órgano asume la coordinación global del hospital?",
      "Dirección médica":
        "¿Qué dirección coordina específicamente la actividad de los servicios médicos?",
      "Dirección de enfermería":
        "¿Qué dirección organiza específicamente los cuidados de enfermería?",
      "Dirección de gestión":
        "¿Qué dirección hospitalaria se ocupa principalmente de los recursos económicos y servicios generales?",
    },
    {
      "Atención domiciliaria":
        "¿Qué modalidad utiliza el equipo de primaria cuando visita al paciente en su vivienda?",
      "Atención comunitaria":
        "¿Qué modalidad predomina en un taller de salud organizado con asociaciones vecinales?",
      "Hospitalización convencional":
        "¿Qué modalidad requiere ingreso con pernocta en una planta ordinaria?",
      "Consulta externa especializada":
        "¿Qué modalidad corresponde a una revisión programada en el hospital sin ingreso por un especialista?",
    },
    {
      "Informe de alta":
        "¿Qué documento comunica a primaria el diagnóstico y las recomendaciones al finalizar un ingreso?",
      "Solicitud de derivación":
        "¿Qué documento inicia la petición de valoración por otro nivel asistencial?",
      "Consentimiento informado escrito":
        "¿Qué documento recoge la aceptación de una intervención invasiva tras explicar sus riesgos?",
      "Documento de instrucciones previas":
        "¿Qué documento anticipa preferencias para cuando la persona no pueda expresarlas?",
    },
    {
      "Centro de salud":
        "¿Cuál es la estructura física y funcional principal de la zona básica de salud?",
      "Consultorio local":
        "¿Qué dispositivo de primaria acerca la consulta a núcleos sin centro de salud propio?",
      "Urgencias hospitalarias":
        "¿Qué servicio hospitalario recibe y clasifica demandas agudas no programadas?",
      "Unidad de cuidados intensivos":
        "¿Qué unidad hospitalaria se especializa en el soporte avanzado del paciente crítico?",
    },
  ],
  [
    {
      Minimización:
        "¿Qué principio aplica la UCI cuando solicita solo los datos imprescindibles?",
      Exactitud:
        "¿Qué principio exige mantener actualizados los datos cuando sea necesario?",
      "Limitación del plazo de conservación":
        "¿Qué principio impide conservar datos identificables indefinidamente sin motivo?",
      "Limitación de la finalidad":
        "¿Qué principio impide reutilizar información para fines incompatibles con los iniciales?",
    },
    {
      "Responsable del tratamiento":
        "¿Quién determina los fines y medios del tratamiento?",
      "Encargado del tratamiento":
        "¿Qué figura trata datos por cuenta del responsable?",
      Interesado:
        "¿Cómo se denomina a la persona física a la que se refieren los datos?",
      "Delegado de protección de datos":
        "¿Qué figura asesora y supervisa el cumplimiento del RGPD de forma independiente?",
    },
    {
      Acceso:
        "¿Qué derecho permite saber si se tratan los datos propios y obtener copia?",
      Rectificación:
        "¿Qué derecho se ejerce al pedir que se corrija un domicilio erróneo?",
      Supresión:
        "¿Qué derecho se invoca al pedir el borrado de datos que ya no son necesarios?",
      "Limitación del tratamiento":
        "¿Qué derecho permite restringir temporalmente el uso de datos mientras se verifica su exactitud?",
    },
    {
      "Publicidad activa":
        "¿Cómo se denomina la publicación de contratos públicos sin solicitud previa?",
      "Acceso a información pública":
        "¿Qué derecho ejerce quien solicita a la Administración un informe público existente?",
      "Acceso parcial":
        "¿Qué solución permite entregar solo los apartados de un informe no afectados por un límite legal?",
      Seudonimización:
        "¿Qué técnica sustituye nombres por códigos conservando la clave por separado?",
    },
    {
      "LO 3/2018": "¿Qué ley orgánica española complementa al RGPD?",
      "Ley andaluza 1/2014":
        "¿Qué ley regula la transparencia pública de Andalucía?",
      "Reglamento (UE) 2016/679": "¿Qué norma europea se conoce como RGPD?",
      "Ley 19/2013":
        "¿Qué ley estatal regula transparencia, acceso a la información pública y buen gobierno?",
    },
  ],
  [
    {
      "Eliminar el riesgo":
        "¿Qué principio se aplica al retirar del proceso una sustancia peligrosa sin sustituirla por otra peligrosa?",
      "Evaluar el riesgo":
        "¿Qué actuación estima la probabilidad y la gravedad de un daño inevitable?",
      "Adaptar el trabajo a la persona":
        "¿Qué principio se aplica al ajustar la altura del puesto a las características del profesional?",
      "Priorizar la protección colectiva":
        "¿Qué criterio justifica instalar extracción localizada antes de depender de mascarillas individuales?",
    },
    {
      "Delegados de prevención":
        "¿Quiénes representan específicamente al personal en prevención de riesgos?",
      "Comité de Seguridad y Salud":
        "¿Qué órgano paritario y colegiado realiza la consulta periódica en prevención?",
      "Unidad de prevención":
        "¿Qué unidad del SAS presta apoyo técnico para evaluar los riesgos de los puestos?",
      "Dirección del centro":
        "¿Quién conserva la responsabilidad directiva de integrar la prevención aunque exista apoyo técnico?",
    },
    {
      "50": "¿A partir de cuántos trabajadores se constituye, como regla general, el Comité de Seguridad y Salud?",
      "2": "¿Cuántos delegados de prevención corresponden a una empresa de 80 trabajadores según la escala legal?",
      "3": "¿Cuántos delegados de prevención prevé la escala legal para una empresa de 200 trabajadores?",
      "4": "¿Cuántos delegados de prevención prevé la escala legal para una empresa de 600 trabajadores?",
    },
    {
      "Vigilancia de la salud":
        "¿Qué actividad preventiva requiere en general la aceptación del trabajador salvo excepciones legales?",
      "Formación preventiva":
        "¿Qué obligación empresarial exige enseñanza teórica y práctica suficiente al incorporarse al puesto?",
      "Consulta al personal":
        "¿Qué mecanismo permite recabar la opinión de los trabajadores antes de adoptar decisiones preventivas?",
      "Interrupción de la actividad":
        "¿Qué medida puede tomar un profesional para dejar de exponerse ante un riesgo grave e inminente?",
    },
    {
      "Plan de prevención":
        "¿Qué instrumento integra la prevención en la gestión general y distribuye responsabilidades?",
      "Evaluación de riesgos":
        "¿Qué documento identifica peligros y estima riesgos de cada puesto?",
      "Planificación de la actividad preventiva":
        "¿Qué instrumento concreta plazos, responsables y recursos para corregir riesgos detectados?",
      "Investigación de accidentes":
        "¿Qué actuación analiza las causas de un pinchazo laboral ya ocurrido para evitar su repetición?",
    },
  ],
  [
    {
      "Discriminación directa":
        "¿Cómo se clasifica excluir expresamente a una candidata por ser mujer?",
      "Discriminación indirecta":
        "¿Qué supone un criterio aparentemente neutro que perjudica especialmente a un sexo sin justificación objetiva?",
      "Acción positiva":
        "¿Cómo se denomina una medida específica y proporcionada para corregir una desigualdad de hecho?",
      Transversalidad:
        "¿Qué principio integra la perspectiva de género en todas las fases de las políticas públicas?",
    },
    {
      "Ley andaluza 12/2007":
        "¿Qué ley autonómica promueve la igualdad de género en Andalucía?",
      "Ley andaluza 13/2007":
        "¿Qué ley andaluza establece medidas de prevención y protección integral contra la violencia de género?",
      "LO 3/2007":
        "¿Qué ley orgánica estatal regula la igualdad efectiva de mujeres y hombres?",
      "LO 1/2004":
        "¿Cuál es la ley orgánica estatal de medidas de protección integral contra la violencia de género?",
    },
    {
      Corresponsabilidad:
        "¿Qué objetivo persigue repartir de forma equilibrada el trabajo de cuidados entre mujeres y hombres?",
      "Segregación vertical":
        "¿Qué fenómeno describe la menor presencia femenina en puestos de mando pese a su presencia en la plantilla?",
      "Segregación horizontal":
        "¿Cómo se denomina la concentración de mujeres y hombres en distintas ocupaciones de nivel similar?",
      "Brecha salarial":
        "¿Qué indicador compara las remuneraciones medias de mujeres y hombres?",
    },
    {
      "Detección precoz":
        "¿Qué objetivo tiene identificar señales de violencia durante la primera entrevista sanitaria?",
      "Prevención de la victimización secundaria":
        "¿Qué se busca al evitar que la paciente tenga que repetir innecesariamente su relato traumático?",
      "Coordinación interinstitucional":
        "¿Qué dimensión se trabaja al acordar un circuito entre sanidad y servicios sociales?",
      "Recuperación integral":
        "¿Qué objetivo persigue el apoyo continuado para restablecer autonomía y bienestar tras la violencia?",
    },
    {
      "Datos desagregados por sexo":
        "¿Qué información permite comparar directamente tiempos de espera de mujeres y hombres?",
      "Informe de impacto de género":
        "¿Qué documento anticipa los efectos diferenciados de un proyecto normativo sobre mujeres y hombres?",
      "Indicador de seguimiento":
        "¿Qué función cumple el porcentaje trimestral de medidas ejecutadas de un plan de igualdad?",
      "Presupuesto con perspectiva de género":
        "¿Qué instrumento integra el análisis de desigualdades en la asignación de recursos económicos?",
    },
  ],
  [
    {
      Sustitución:
        "¿Qué nombramiento cubre la ausencia de una profesional con reserva de plaza?",
      "Interinidad por vacante":
        "¿Qué nombramiento temporal cubre una plaza vacante que no puede proveerse de inmediato con personal fijo?",
      "Interinidad por programa":
        "¿Qué modalidad corresponde a la ejecución de un programa temporal con inicio y fin definidos?",
      "Interinidad por acumulación de tareas":
        "¿Qué modalidad responde a un exceso coyuntural de tareas sin cubrir una ausencia concreta?",
    },
    {
      Oposición:
        "¿Qué sistema selectivo valora exclusivamente los resultados de pruebas de capacidad?",
      Concurso:
        "¿Qué sistema selectivo se basa exclusivamente en valorar méritos mediante baremo?",
      "Concurso-oposición":
        "¿Qué sistema selectivo combina pruebas de capacidad y valoración de méritos?",
      "Movilidad voluntaria":
        "¿Qué procedimiento permite al personal fijo cambiar de destino dentro de la misma categoría mediante concurso de traslados?",
    },
    {
      Trienios:
        "¿Qué concepto retributivo básico reconoce periodos de tres años de servicios?",
      "Complemento de destino":
        "¿Qué concepto retribuye el nivel del puesto desempeñado?",
      "Complemento específico":
        "¿Qué complemento retribuye condiciones particulares como dificultad técnica o responsabilidad del puesto?",
      "Complemento de productividad":
        "¿Qué complemento se vincula al especial rendimiento y al cumplimiento de objetivos?",
    },
    {
      "Libertad sindical":
        "¿Cuál de estos derechos del personal estatutario es colectivo?",
      "Descanso diario":
        "¿Qué derecho se concreta con carácter general en doce horas entre jornadas?",
      "Formación continuada":
        "¿Qué derecho facilita la actualización de competencias profesionales?",
      "Respeto a la dignidad":
        "¿Qué derecho individual vulnera directamente un trato humillante en el trabajo?",
    },
    {
      "Incorporación en plazo":
        "¿Qué requisito completa la adquisición de la condición de fijo tras superar la selección y obtener nombramiento?",
      Renuncia:
        "¿Qué causa permite abandonar voluntariamente la condición de fijo mediante declaración expresa?",
      "Separación del servicio":
        "¿Qué sanción por falta muy grave implica la pérdida de la condición estatutaria?",
      "Promoción interna":
        "¿Qué vía permite al personal fijo acceder a otra categoría cumpliendo los requisitos exigidos?",
    },
  ],
  [
    {
      "El paciente":
        "¿Quién es titular del derecho a la información asistencial según la Ley 41/2002?",
      "El médico responsable":
        "¿Qué profesional garantiza el cumplimiento del derecho a la información como interlocutor principal?",
      "El servicio de admisión":
        "¿Qué servicio gestiona habitualmente la tramitación administrativa del ingreso?",
      "El representante designado en instrucciones previas":
        "¿A quién puede nombrar el otorgante como interlocutor para procurar el cumplimiento de su voluntad anticipada?",
    },
    {
      "Consentimiento verbal":
        "¿Cuál es la forma habitual de consentimiento para actuaciones ordinarias sin riesgos especiales?",
      "Consentimiento por escrito":
        "¿Qué forma exige una intervención quirúrgica programada en un adulto capaz?",
      "Consentimiento por representación":
        "¿Qué modalidad procede si el adulto no puede decidir según criterio médico y su representante legal decide por él?",
      "Actuación indispensable sin autorización previa":
        "¿Qué permite un riesgo inmediato grave cuando resulta imposible conseguir autorización a tiempo?",
    },
    {
      "Cinco años":
        "¿Cuál es el plazo mínimo general de conservación clínica desde el alta de cada proceso según la Ley 41/2002?",
      "Veinticuatro horas":
        "Según el artículo 9.2 de la Ley 41/2002, ¿en qué plazo se comunican al juez las medidas de salud pública que implican internamiento obligatorio?",
      "Dieciséis años":
        "¿Qué edad menciona el artículo 9.4 de la Ley 41/2002 como referencia para el consentimiento de menores no emancipados capaces, salvo excepciones?",
      "Dieciocho años":
        "¿A qué edad se alcanza en España la mayoría de edad exigida para otorgar instrucciones previas?",
    },
    {
      "Anotaciones subjetivas":
        "¿Sobre qué parte de la historia pueden los profesionales ejercer su derecho de reserva ante una solicitud de acceso?",
      "Datos confidenciales de terceros":
        "¿Qué información protege el límite de acceso relativo a la intimidad de otras personas que aportaron datos?",
      "Informe de alta":
        "¿Qué documento recibe el paciente al finalizar el proceso con un resumen clínico y recomendaciones?",
      "Gráfico de constantes":
        "¿Qué registro permite revisar la evolución seriada de temperatura y presión arterial durante el ingreso?",
    },
    {
      NUHSA:
        "¿Qué identificador personal vincula los registros de salud de un usuario en Andalucía?",
      "Tarjeta sanitaria":
        "¿Qué soporte individual facilita la identificación para acceder a las prestaciones sanitarias?",
      "Historia clínica":
        "¿Qué conjunto documental integra los datos y la evolución de los procesos asistenciales?",
      "Instrucciones previas":
        "¿Qué instrumento recoge por anticipado la voluntad sobre cuidados cuando ya no se pueda manifestar?",
    },
  ],
  [
    {
      Diraya:
        "¿Qué sistema integra la historia de salud digital entre niveles asistenciales del SAS?",
      BDU: "¿Qué base corporativa identifica administrativamente a los usuarios del sistema sanitario andaluz?",
      "Receta XXI":
        "¿Qué servicio permite gestionar electrónicamente la prescripción y dispensación de medicamentos?",
      ayudaDIGITAL:
        "¿Qué servicio del SAS centraliza solicitudes de soporte informático?",
    },
    {
      Confidencialidad:
        "¿Qué propiedad se compromete si una persona ajena lee un parte de UCI?",
      Integridad:
        "¿Qué propiedad se pierde al modificar sin autorización una alergia registrada?",
      Disponibilidad:
        "¿Qué propiedad afecta una caída del sistema que impide consultar historias a usuarios autorizados?",
      Trazabilidad:
        "¿Qué capacidad permite reconstruir quién accedió a una historia y cuándo?",
    },
    {
      "Bloquear la pantalla":
        "¿Cómo proteger la sesión abierta al ausentarse brevemente del puesto compartido?",
      "Cerrar las sesiones":
        "¿Qué acción finaliza el acceso personal a las aplicaciones al acabar el turno?",
      "Solicitar permisos por el canal corporativo":
        "¿Qué debe hacer una nueva intensivista para obtener un acceso que le falta?",
      "Comunicar el mensaje sospechoso sin abrir enlaces":
        "¿Cómo actuar ante un correo inesperado que pide validar la contraseña en una web desconocida?",
    },
    {
      Autenticación:
        "¿Qué proceso verifica la identidad declarada al iniciar sesión?",
      Autorización:
        "¿Qué proceso determina qué operaciones permite el perfil de un usuario ya identificado?",
      "Registro de auditoría":
        "¿Qué recurso conserva evidencias de los accesos realizados?",
      "Copia de seguridad":
        "¿Qué recurso permite restaurar archivos ante una pérdida de información?",
    },
    {
      "Identificador del equipo":
        "¿Qué dato permite al soporte localizar el terminal concreto que presenta un fallo?",
      "Hora del incidente":
        "¿Qué dato temporal ayuda a localizar un fallo en los registros de la aplicación?",
      "Texto del error sin datos personales":
        "¿Qué conviene transcribir del aviso en pantalla al abrir una incidencia técnica?",
      "Contraseña personal":
        "¿Qué dato debe excluirse siempre de una solicitud de soporte aunque ayude a reproducir el problema?",
    },
  ],
] as Record<string, string>[][];

export type Question = {
  topic: number | string;
  explanation?: string;
  reference?: {source:string;url:string;title:string};
  prompt: string;
  answer: string;
  options: string[];
};
export function shuffle<T>(values: T[]) {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
export function exam(index: number | null): Question[] {
  return shuffle(
    bank.flatMap((groups, i) => {
      const questions = groups.flatMap((group) =>
        Object.entries(group).map(([answer, prompt]) => ({
          topic: i + 1,
          prompt,
          answer,
          options: shuffle(Object.keys(group)),
        })),
      );
      const extra = associations[i].flatMap(({ area, pairs }) =>
        pairs.map(([left, right]) =>
          [left, right].map((term, direction) => ({
            topic: i + 1,
            prompt: area + ". ¿Qué opción corresponde a «" + term + "»?",
            answer: direction ? left : right,
            options: shuffle(pairs.map((pair) => pair[1 - direction])),
          })),
        ),
      );
      // Selecciona dos bloques distintos y separa los ejercicios inversos en 20 exámenes.
      if (index === null)
        return shuffle([
          ...questions,
          ...extra.map((pair) => pair[Math.floor(Math.random() * 2)]),
        ]).slice(0, 2);
      const slot = (index + i * 7) % 50;
      if (slot < 10) return [questions[slot], questions[slot + 10]];
      const offset = (slot - 10) % 20;
      const direction = slot < 30 ? 0 : 1;
      return [extra[offset][direction], extra[offset + 20][direction]];
    }),
  );
}
export function score(items: Question[], answers: Record<number, string>) {
  const correct = items.filter((q, i) => answers[i] === q.answer).length;
  const blank = items.filter((_, i) => !answers[i]).length;
  return { correct, blank, wrong: items.length - correct - blank };
}
