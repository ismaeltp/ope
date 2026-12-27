const summaries: [string, string, string][] = [
  [
    "Cohesión y calidad del SNS",
    "La Ley 16/2003 coordina los servicios autonómicos para garantizar equidad y calidad. La cartera común concreta las prestaciones y el Consejo Interterritorial articula la cooperación entre administraciones.",
    "La cartera complementaria autonómica amplía la común con recursos propios.",
  ],
  [
    "Salud pública en Andalucía y One Health",
    "La vigilancia transforma datos de población en decisiones preventivas. One Health integra salud humana, animal y ambiental para abordar zoonosis y resistencia antimicrobiana.",
    "Los AVISA suman años perdidos por muerte prematura y años vividos con discapacidad ponderada.",
  ],
  [
    "Derechos y garantías en Andalucía",
    "La información comprensible permite decidir sobre la asistencia. La libre elección, la segunda opinión y las garantías de plazo tienen ámbitos y procedimientos propios.",
    "En casos de demora, identifica la prestación cubierta y cuándo comienza el cómputo.",
  ],
  [
    "Calidad asistencial en el SSPA",
    "La estrategia de calidad orienta los procesos hacia seguridad, continuidad y experiencia del paciente. La acreditación contrasta prácticas con estándares definidos.",
    "Un ciclo de mejora mide la situación inicial, introduce un cambio y vuelve a medir.",
  ],
  [
    "Formación y desarrollo profesional",
    "La Ley 44/2003 ordena las profesiones sanitarias. La formación especializada combina práctica supervisada y responsabilidad progresiva. La formación continuada actualiza competencias durante el ejercicio.",
    "Distingue la acreditación de una actividad docente del reconocimiento del desarrollo profesional individual.",
  ],
  [
    "Gestión sanitaria y evaluación económica",
    "La eficacia mide resultados en condiciones ideales y la efectividad en práctica habitual. La eficiencia relaciona resultados y recursos. El contrato programa vincula objetivos e indicadores del SAS.",
    "El coste-utilidad expresa beneficios en unidades como los años de vida ajustados por calidad.",
  ],
  [
    "Gestión clínica y pruebas diagnósticas",
    "La probabilidad previa y las razones de verosimilitud determinan la probabilidad posterior. Las guías sintetizan recomendaciones y las vías clínicas ordenan actuaciones entre profesionales.",
    "Al bajar la prevalencia disminuye el valor predictivo positivo si se mantienen sensibilidad y especificidad.",
  ],
  [
    "Educación y promoción de la salud",
    "La educación sanitaria desarrolla habilidades para el autocuidado. La promoción actúa también sobre condiciones sociales y ambientales. En consulta conviene explorar barreras y acordar objetivos concretos.",
    "Pedir al paciente que explique el plan con sus palabras permite comprobar la comprensión.",
  ],
  [
    "Estadística clínica",
    "La media y la desviación estándar describen distribuciones simétricas. En datos sesgados son útiles mediana y rango intercuartílico. La elección del contraste depende del tipo de variable y del emparejamiento.",
    "El intervalo de confianza informa de la precisión. La significación estadística por sí sola no indica relevancia clínica.",
  ],
  [
    "Diseños de investigación biomédica",
    "Las cohortes parten de la exposición y estiman incidencia. Los estudios de casos y controles parten del desenlace y suelen estimar la odds ratio. Un ensayo aleatorizado asigna intervenciones al azar.",
    "La aleatorización reduce confusión y el enmascaramiento limita sesgos de actuación o evaluación.",
  ],
  [
    "Proyectos de investigación",
    "El protocolo especifica pregunta, población, variables, análisis, recursos y calendario. Antes de iniciar el estudio se determinan la evaluación ética y las autorizaciones aplicables.",
    "Los datos seudonimizados siguen siendo personales cuando una clave permite reidentificar al participante.",
  ],
  [
    "Medicina basada en la evidencia",
    "PICO delimita población, intervención, comparación y desenlace. La búsqueda combina descriptores y texto libre. La lectura crítica valora riesgo de sesgo, magnitud, precisión y aplicabilidad.",
    "Para estimar el beneficio absoluto de una intervención hace falta considerar el riesgo basal.",
  ],
  [
    "Bioética y profesionalismo",
    "Autonomía, beneficencia, no maleficencia y justicia orientan la deliberación. El profesional debe proteger la confidencialidad, reconocer sus límites y declarar conflictos de interés.",
    "La capacidad para decidir se valora para una decisión concreta y puede cambiar con el tiempo.",
  ],
  [
    "Entrevista y relación clínica",
    "Una pregunta abierta permite conocer el motivo de consulta. Después se aclaran síntomas, expectativas y preocupaciones, se resume lo entendido y se acuerda el plan.",
    "Una explicación eficaz deja espacio para preguntas y comprueba qué ha entendido la persona.",
  ],
  [
    "Uso racional de medicamentos",
    "La prescripción parte de una indicación y un objetivo medible. Se ponderan eficacia, seguridad, interacciones, preferencias y coste. La conciliación detecta discrepancias en las transiciones asistenciales.",
    "La revisión debe incluir cuándo reevaluar o retirar el tratamiento y cómo comunicar sospechas de reacciones adversas.",
  ],
  [
    "Insuficiencia respiratoria aguda",
    "La hipoxemia puede deberse a desequilibrio ventilación/perfusión, cortocircuito o hipoventilación. La hipercapnia indica ventilación alveolar insuficiente respecto a la producción de CO₂.",
    "Un cortocircuito importante responde poco al aumento de oxígeno inspirado. La gasometría permite valorar también pH y ventilación.",
  ],
  [
    "Síndrome de distrés respiratorio agudo (SDRA)",
    "La lesión alveolocapilar causa edema inflamatorio, hipoxemia y opacidades bilaterales de aparición aguda. La ventilación protectora limita la sobredistensión y el prono mejora la distribución de la ventilación en casos graves.",
    "El volumen corriente se relaciona con el peso predicho por talla y sexo, no con el peso real.",
  ],
  [
    "Neumonía grave comunitaria y nosocomial",
    "El entorno de adquisición, la gravedad y la exposición previa a antibióticos orientan el tratamiento empírico. Las muestras microbiológicas y la evolución permiten ajustar su espectro.",
    "Un cultivo respiratorio positivo puede reflejar colonización. Hay que correlacionarlo con imagen, clínica y oxigenación.",
  ],
  [
    "EPOC agudizada y estado asmático",
    "La obstrucción prolonga la espiración y favorece atrapamiento aéreo. En la EPOC con acidosis respiratoria puede ser útil la ventilación no invasiva. En el asma grave la fatiga reduce la ventilación.",
    "Si el flujo espiratorio sigue activo al comenzar la siguiente inspiración, sospecha hiperinsuflación dinámica.",
  ],
  [
    "Obstrucción de vía aérea y debilidad neuromuscular",
    "El estridor orienta a obstrucción alta. En el fallo neuromuscular disminuyen la fuerza inspiratoria y la eficacia de la tos, con retención de secreciones y CO₂.",
    "Una saturación conservada con oxígeno puede ocultar hipoventilación. Importan la capacidad vital y la función bulbar.",
  ],
  [
    "Ahogamiento y hemorragia pulmonar",
    "En el ahogamiento predomina la hipoxia por deterioro del intercambio gaseoso. En la hemoptisis grave, la sangre puede inundar la vía aérea e impedir la ventilación.",
    "La repercusión respiratoria y hemodinámica define mejor la gravedad del sangrado que el volumen estimado aislado.",
  ],
  [
    "Oxigenoterapia, alto flujo, CPAP y VNI",
    "El alto flujo aporta gas calentado y humidificado. La CPAP mantiene presión continua y favorece el reclutamiento. La ventilación a dos niveles añade asistencia inspiratoria.",
    "La evolución del esfuerzo, la conciencia y la gasometría ayuda a reconocer precozmente el fracaso del soporte.",
  ],
  [
    "Ventilación invasiva, destete y ECMO venovenosa",
    "En control por volumen varía la presión y en control por presión varía el volumen. Las curvas permiten detectar asincronías. La ECMO venovenosa proporciona intercambio gaseoso extracorpóreo.",
    "Superar la prueba de respiración espontánea aún exige valorar tos, secreciones y protección de la vía aérea antes de extubar.",
  ],
  [
    "Postoperatorio de cirugía torácica",
    "El dolor limita la inspiración profunda y la tos, favoreciendo atelectasias. Se vigilan oxigenación, expansión pulmonar y cantidad y características del drenaje pleural.",
    "Una fuga aérea persistente obliga a diferenciar un problema del circuito de una comunicación broncopleural.",
  ],
  [
    "Vía aérea y técnicas pleuropulmonares",
    "La ventilación manual, la videolaringoscopia y el acceso quirúrgico forman parte del plan de vía aérea difícil. La ecografía localiza líquido pleural y la broncoscopia permite explorar la luz bronquial.",
    "La pulsioximetría mide oxigenación. La capnografía con onda sostenida ayuda a confirmar la posición traqueal.",
  ],
  [
    "Gasto cardíaco y transporte de oxígeno",
    "El gasto cardíaco es frecuencia por volumen sistólico. El aporte sistémico de oxígeno depende del gasto y del contenido arterial, determinado sobre todo por hemoglobina y saturación.",
    "Una saturación normal puede coexistir con aporte insuficiente por anemia intensa o bajo gasto.",
  ],
  [
    "Shock y red de atención cardiogénica",
    "La hipoperfusión puede deberse a hipovolemia, fallo de bomba, obstrucción o vasodilatación. La ecografía, la perfusión periférica y la tendencia del lactato ayudan a definir el mecanismo.",
    "El shock cardiogénico refractario requiere coordinación precoz con centros capaces de ofrecer intervencionismo y soporte circulatorio.",
  ],
  [
    "Insuficiencia cardíaca y edema pulmonar",
    "La elevación de la presión de llenado izquierda favorece congestión y edema alveolar. La valoración combina signos de congestión, perfusión, presión arterial y ecocardiografía.",
    "El edema pulmonar hipertensivo puede aparecer por redistribución rápida de volumen sin gran aumento del agua corporal.",
  ],
  [
    "SCA con elevación del ST",
    "La rotura o erosión de placa puede desencadenar trombosis oclusiva. La clínica y el ECG permiten activar la red de reperfusión y valorar angioplastia primaria o fibrinólisis según tiempos y contraindicaciones.",
    "Ante un cuadro inequívoco, esperar la troponina puede retrasar la reperfusión.",
  ],
  [
    "SCA sin elevación del ST",
    "El ECG seriado y la dinámica de troponina de alta sensibilidad orientan el diagnóstico. El riesgo isquémico y hemorrágico condiciona la estrategia invasiva y antitrombótica.",
    "Para diagnosticar infarto se requiere lesión miocárdica aguda con evidencia de isquemia.",
  ],
  [
    "Síndrome aórtico agudo",
    "Incluye disección, hematoma intramural y úlcera penetrante. Dolor brusco, déficit de pulsos o malperfusión orientan el diagnóstico. La angio-TC delimita extensión y ramas afectadas.",
    "En Stanford A está afectada la aorta ascendente y se requiere valoración quirúrgica urgente.",
  ],
  [
    "Tromboembolismo pulmonar (TEP)",
    "La obstrucción arterial pulmonar aumenta la poscarga del ventrículo derecho y puede causar shock obstructivo. La probabilidad clínica guía el uso de dímero D y angio-TC.",
    "La inestabilidad hemodinámica identifica alto riesgo. En pacientes estables importan función ventricular derecha y biomarcadores.",
  ],
  [
    "Arritmias cardíacas",
    "El análisis comienza por pulso y tolerancia hemodinámica. Frecuencia, regularidad, anchura del QRS y relación entre ondas P y complejos permiten clasificar el ritmo.",
    "Una taquicardia regular de complejo ancho en un paciente con cardiopatía estructural sugiere taquicardia ventricular.",
  ],
  [
    "Crisis hipertensivas y valvulopatías",
    "La emergencia hipertensiva se define por daño agudo de órgano. La ecocardiografía identifica lesiones valvulares y su repercusión sobre presiones y gasto.",
    "Una insuficiencia mitral aguda puede producir edema pulmonar grave con aurícula izquierda aún pequeña.",
  ],
  [
    "Endocarditis, miocarditis y taponamiento",
    "Hemocultivos e imagen cardíaca sustentan el diagnóstico de endocarditis. La miocarditis puede simular isquemia o causar arritmias. El taponamiento limita el llenado por presión pericárdica.",
    "La velocidad de acumulación del derrame explica que un volumen pequeño pueda causar colapso circulatorio.",
  ],
  [
    "Postoperatorio cardíaco y vascular",
    "Ante hipotensión se diferencian sangrado, vasoplejía, disfunción ventricular y taponamiento mediante drenajes, exploración y ecografía. Tras cirugía vascular se comprueba la perfusión distal.",
    "La interrupción brusca del débito de un drenaje con deterioro circulatorio puede indicar obstrucción y sangre retenida.",
  ],
  [
    "Parada cardíaca, RCP y cuidados posteriores",
    "La detección del deterioro permite activar la respuesta hospitalaria. Durante la RCP se priorizan compresiones de calidad, desfibrilación cuando procede y causas reversibles. Tras recuperar circulación se controlan ventilación, perfusión y temperatura.",
    "La fibrilación ventricular y la taquicardia ventricular sin pulso son desfibrilables. La asistolia y la actividad eléctrica sin pulso no lo son.",
  ],
  [
    "Accesos, monitorización y marcapasos temporal",
    "La ecografía guía la punción vascular. La línea arterial registra presión continua y el catéter pulmonar aporta presiones y gasto. La ecocardiografía contextualiza las mediciones.",
    "En estimulación temporal, confirma captura eléctrica en el ECG y mecánica mediante pulso u onda arterial.",
  ],
  [
    "Asistencia ventricular, ECMO VA y estimulación permanente",
    "El balón de contrapulsación se infla en diástole y se desinfla antes de la sístole. La ECMO venoarterial aporta soporte circulatorio y respiratorio. Las asistencias ventriculares descargan el ventrículo correspondiente.",
    "En el seguimiento del marcapasos se revisan batería, impedancia, detección y umbral de captura.",
  ],
  [
    "Flujo cerebral e hipertensión intracraneal",
    "La presión de perfusión cerebral se aproxima restando la presión intracraneal de la arterial media. El edema consume la reserva compensadora del cráneo y puede comprometer el flujo.",
    "Agotada la reserva, pequeños aumentos de volumen elevan mucho la presión.",
  ],
  [
    "Coma, consciencia y estado epiléptico",
    "La exploración pupilar, los reflejos de tronco y la respuesta motora orientan hacia causas estructurales o metabólicas. El EEG detecta crisis sin manifestaciones motoras.",
    "En la mínima consciencia hay signos reproducibles, aunque fluctuantes, de interacción con el entorno.",
  ],
  [
    "Ictus, hemorragia cerebral y lesión medular",
    "La TC inicial distingue hemorragia de probable isquemia. Tiempo, imagen vascular y tejido viable orientan la selección para fibrinólisis o trombectomía. En lesión medular se evalúan nivel sensitivo y función motora.",
    "Tras hemorragia subaracnoidea, el deterioro tardío obliga a considerar isquemia cerebral diferida y vasoespasmo.",
  ],
  [
    "Meningitis y encefalitis",
    "La irritación meníngea orienta a meningitis y las alteraciones conductuales, crisis o focalidad sugieren afectación encefálica. El estudio del líquido cefalorraquídeo combina citología, bioquímica y microbiología.",
    "Una demora en la punción lumbar no debe retrasar el tratamiento empírico de una probable meningitis bacteriana.",
  ],
  [
    "Urgencias psiquiátricas y delirium",
    "El delirium combina inicio agudo, fluctuación e inatención. Se buscan precipitantes orgánicos y farmacológicos. Ante conducta suicida se exploran intención, planificación, antecedentes y apoyos.",
    "El delirium hipoactivo puede confundirse con depresión o sedación.",
  ],
  [
    "Enfermedad neuromuscular crítica",
    "Guillain-Barré suele producir debilidad ascendente y arreflexia. El botulismo suele comenzar con pares craneales y parálisis descendente. La miastenia causa fatigabilidad y el tétanos espasmos.",
    "La polineuropatía del paciente crítico puede manifestarse como dificultad para retirar la ventilación.",
  ],
  [
    "Neurocirugía y síndromes de hipertermia",
    "Tras neurocirugía se vigilan consciencia, pupilas y nuevos déficits. La hipertermia maligna se asocia a determinados anestésicos y el síndrome neuroléptico maligno a alteraciones de la transmisión dopaminérgica.",
    "El ascenso inexplicado del CO₂ espirado puede preceder a la fiebre en la hipertermia maligna.",
  ],
  [
    "Diagnóstico de muerte y donación",
    "El RD 1723/2012 distingue criterios neurológicos y circulatorios. En muerte encefálica se exige causa conocida, ausencia de factores de confusión y comprobación protocolizada de las funciones encefálicas.",
    "La certificación del fallecimiento es independiente de la decisión sobre obtención de órganos.",
  ],
  [
    "Evaluación y mantenimiento del donante",
    "La viabilidad se valora órgano por órgano junto al riesgo de transmisión de infecciones o tumores. En muerte encefálica se vigilan perfusión, oxigenación, temperatura y pérdidas de agua.",
    "En donación en asistolia importa registrar los intervalos de isquemia caliente.",
  ],
  [
    "Pruebas neurológicas",
    "La TC detecta rápidamente sangre aguda y la resonancia con difusión revela isquemia precoz. La arteriografía muestra anatomía vascular y la punción lumbar permite estudiar el líquido cefalorraquídeo.",
    "El EEG registra actividad cerebral y la electromiografía estudia la unidad motora.",
  ],
  [
    "Neuromonitorización",
    "El EEG continuo identifica crisis subclínicas. El Doppler transcraneal mide velocidades de flujo y la saturación yugular refleja el balance cerebral global entre aporte y consumo de oxígeno.",
    "El tren de cuatro evalúa bloqueo neuromuscular periférico y no informa del nivel de consciencia.",
  ],
  [
    "Cetoacidosis y estado hiperosmolar",
    "La cetoacidosis combina cetonemia y acidosis metabólica. En el estado hiperosmolar predominan deshidratación e hiperosmolalidad. Ambos requieren seguimiento de glucosa, electrolitos y balance hídrico.",
    "El potasio sérico inicial puede ser alto pese a un déficit corporal total.",
  ],
  [
    "Crisis endocrinas y temperatura",
    "La tormenta tiroidea produce hiperactividad adrenérgica e hipertermia. El coma mixedematoso cursa con hipoventilación e hipotermia. La crisis adrenal puede causar shock e hiponatremia.",
    "Cefalea, palpitaciones y sudoración episódicas con hipertensión sugieren exceso de catecolaminas por feocromocitoma.",
  ],
  [
    "Lesión renal aguda y dosificación",
    "Creatinina y diuresis permiten detectar deterioro renal. Se investigan hipoperfusión, daño intrínseco y obstrucción. La prevención incluye revisar nefrotóxicos y evitar tanto hipovolemia como sobrecarga.",
    "Las estimaciones habituales de filtrado pierden precisión cuando la creatinina cambia rápidamente.",
  ],
  [
    "Equilibrio ácido-base, diabetes insípida y SIADH",
    "El pH, la PaCO₂ y el bicarbonato definen el trastorno primario. La compensación esperada ayuda a detectar trastornos mixtos. Para estudiar el sodio se comparan osmolalidad plasmática y urinaria.",
    "La diabetes insípida produce poliuria diluida. En el SIADH la orina permanece inadecuadamente concentrada pese a hipotonía plasmática.",
  ],
  [
    "Obstrucción urinaria y urosepsis",
    "Una obstrucción infectada impide el drenaje y favorece bacteriemia. Ecografía o TC ayudan a localizar la causa. El control del foco requiere descompresión urgente junto con antimicrobianos.",
    "Tras liberar la obstrucción puede aparecer poliuria con pérdidas de agua y electrolitos.",
  ],
  [
    "Hemodiálisis y depuración continua",
    "La difusión elimina solutos por gradiente de concentración y la convección los arrastra con el ultrafiltrado. El acceso vascular condiciona el flujo y la eficacia del circuito.",
    "La terapia continua permite retirar líquido gradualmente en pacientes con mala tolerancia hemodinámica.",
  ],
  [
    "CID, plaquetas, anemia y hemólisis",
    "En la coagulación intravascular diseminada coexisten formación de microtrombos y consumo de factores y plaquetas. Se interpretan tendencias de plaquetas, tiempos, fibrinógeno y dímero D.",
    "LDH y bilirrubina indirecta elevadas con haptoglobina baja orientan a hemólisis. La trombocitosis puede ser reactiva.",
  ],
  [
    "Transfusión y recambio plasmático",
    "Los hematíes aumentan capacidad de transporte de oxígeno, las plaquetas apoyan la hemostasia primaria y el plasma aporta factores. La indicación depende del déficit y del contexto hemorrágico.",
    "El recambio plasmático retira sustancias circulantes y repone volumen con un líquido de sustitución.",
  ],
  [
    "Fibrinólisis, anticoagulación y tromboelastografía",
    "Los fibrinolíticos favorecen la degradación de fibrina. Las heparinas potencian la antitrombina y los anticoagulantes orales directos inhiben Xa o trombina.",
    "Las pruebas viscoelásticas siguen inicio, firmeza y lisis del coágulo en sangre total.",
  ],
  [
    "Abdomen agudo y hemorragia digestiva",
    "La obstrucción mecánica suele mostrar un punto de transición y el íleo una dilatación más difusa. En el sangrado digestivo se valoran estabilidad y origen probable. La profilaxis de estrés depende del riesgo.",
    "Una hemorragia alta de tránsito rápido puede presentarse como hematoquecia.",
  ],
  [
    "Pancreatitis, peritonitis y lesión esofágica",
    "El fallo orgánico persistente define pancreatitis grave. En sepsis abdominal se busca un foco susceptible de drenaje o cirugía. Tras ingesta cáustica se valora la profundidad de lesión.",
    "Dolor torácico y enfisema subcutáneo tras vómitos intensos sugieren perforación esofágica.",
  ],
  [
    "Colecistitis alitiásica e isquemia mesentérica",
    "La estasis y la hipoperfusión favorecen inflamación vesicular sin cálculos. La isquemia intestinal puede deberse a oclusión arterial, trombosis venosa o bajo flujo sin obstrucción.",
    "El dolor desproporcionado a la exploración sugiere isquemia mesentérica. Un lactato inicial normal no la excluye.",
  ],
  [
    "Insuficiencia hepática aguda",
    "La aparición de coagulopatía y encefalopatía sin cirrosis previa caracteriza el cuadro típico. Se investigan fármacos, virus y autoinmunidad y se valora precozmente la necesidad de trasplante.",
    "El descenso de transaminasas solo resulta tranquilizador si también mejora la función hepática.",
  ],
  [
    "Cirugía abdominal, colitis y presión intraabdominal",
    "El deterioro posoperatorio obliga a descartar fuga, sangrado o infección. La colitis por Clostridioides difficile puede evolucionar a megacolon tóxico con dilatación y toxicidad sistémica.",
    "El síndrome compartimental abdominal combina presión intraabdominal elevada sostenida y nueva disfunción orgánica.",
  ],
  [
    "Nutrición artificial",
    "La evaluación integra ingesta previa, pérdida ponderal, masa muscular y gravedad. Se prefiere la vía enteral si el intestino funciona y la perfusión es adecuada. La parenteral evita el tubo digestivo.",
    "En la realimentación del paciente desnutrido pueden descender fósforo, potasio y magnesio.",
  ],
  [
    "Sondas digestivas y taponamiento con balón",
    "La sonda gástrica sirve para descompresión o alimentación. El acceso duodenal o yeyunal permite nutrición pospilórica. La posición debe comprobarse antes de utilizar la sonda.",
    "La Sengstaken-Blakemore comprime varices sangrantes como puente temporal a terapia definitiva.",
  ],
  [
    "Infección en UCI y Proyectos Zero",
    "La vigilancia relaciona infecciones con días de exposición a dispositivos. Los proyectos Zero agrupan medidas preventivas y auditoría. La descontaminación digestiva selectiva busca reducir reservorios de patógenos.",
    "La densidad de incidencia permite comparar unidades con distinta duración de exposición.",
  ],
  [
    "Sepsis, shock séptico y fallo multiorgánico",
    "La respuesta desregulada a la infección causa disfunción orgánica mediante alteraciones inmunitarias, endoteliales y circulatorias. El abordaje combina antimicrobianos, control del foco y soporte con reevaluación de la perfusión.",
    "El SOFA cuantifica disfunción orgánica. El qSOFA aislado no descarta sepsis.",
  ],
  [
    "Infecciones graves por foco y huésped",
    "Ante infección pulmonar, urinaria, abdominal, cutánea o por catéter se eligen muestras representativas del foco. La ventilación y los dispositivos modifican el riesgo de colonización.",
    "En inmunodeprimidos importan el tipo de déficit y su duración. En viajeros, destino, exposiciones e incubación.",
  ],
  [
    "Antimicrobianos y PROA en UCI",
    "El volumen de distribución y el aclaramiento cambian durante la enfermedad crítica. El programa de optimización revisa espectro, dosis, toxicidad, duración y posibilidad de desescalada según cultivos.",
    "En betalactámicos interesa el tiempo durante el que la concentración libre supera la concentración mínima inhibitoria.",
  ],
  [
    "Politrauma y shock hemorrágico",
    "La valoración inicial identifica hemorragia masiva y amenazas de vía aérea, respiración y circulación. La transfusión masiva coordina componentes sanguíneos mientras se controla el foco.",
    "Hipotermia, acidosis, coagulopatía e hipocalcemia pueden agravar el sangrado.",
  ],
  [
    "Traumatismo craneoencefálico y raquimedular",
    "En el TCE se intenta limitar el daño secundario por hipoxemia e hipotensión. La exploración seriada incluye Glasgow, pupilas, fuerza y sensibilidad con protección de la columna.",
    "Hipotensión con bradicardia relativa puede sugerir shock neurógeno, aunque también hay que descartar hemorragia.",
  ],
  [
    "Trauma torácico abierto y cerrado",
    "El neumotórax a tensión dificulta el retorno venoso, el hemotórax masivo reduce la volemia y la contusión pulmonar deteriora el intercambio gaseoso.",
    "El taponamiento y el neumotórax a tensión pueden causar shock obstructivo tras un traumatismo.",
  ],
  [
    "Trauma abdominal y pélvico",
    "El mecanismo y la estabilidad orientan la evaluación. La ecografía FAST busca líquido libre y la TC con contraste caracteriza lesiones en pacientes estables.",
    "Una FAST negativa puede pasar por alto una hemorragia retroperitoneal asociada a fractura pélvica.",
  ],
  [
    "Extremidades, aplastamiento y síndrome compartimental",
    "La necrosis muscular libera potasio y mioglobina, con riesgo de arritmias y lesión renal. En un compartimento cerrado el aumento de presión reduce la perfusión muscular.",
    "Dolor desproporcionado y dolor con estiramiento pasivo son señales precoces incluso con pulsos presentes.",
  ],
  [
    "Mordeduras, picaduras, anafilaxia y descompresión",
    "Tras una mordedura se valoran lesión local, infección y posible envenenamiento. La anafilaxia compromete vía aérea, respiración o circulación y la adrenalina intramuscular es el tratamiento inicial habitual.",
    "Tras una inmersión, síntomas neurológicos o articulares pueden indicar enfermedad descompresiva por burbujas de gas.",
  ],
  [
    "Movilización e inmovilización en trauma",
    "La transferencia coordinada mantiene alineación y protege dispositivos. Las férulas limitan dolor y desplazamiento. La interpretación de imágenes depende del mecanismo y de la exploración.",
    "Documentar perfusión, movilidad y sensibilidad antes y después de inmovilizar permite detectar cambios.",
  ],
  [
    "Quemaduras, inhalación y electricidad",
    "Profundidad y superficie quemada orientan la reposición inicial, que se ajusta a diuresis y perfusión. La lesión eléctrica puede causar daño muscular profundo con escasos signos cutáneos.",
    "En exposición a humo, la pulsioximetría convencional puede ser engañosa por carboxihemoglobina.",
  ],
  [
    "Analgesia y sedación",
    "Se evalúa primero el dolor y se fija un objetivo individual de sedación. La analgesia multimodal combina mecanismos para limitar toxicidad. La sedación inhalatoria requiere equipos específicos y eliminación de gases.",
    "La reevaluación periódica evita mantener sedación profunda cuando desaparece su indicación.",
  ],
  [
    "Escalas, bloqueos y relajación neuromuscular",
    "CPOT y BPS estiman dolor mediante conducta. RASS gradúa agitación y sedación. Los bloqueos epidural y paravertebral ofrecen analgesia regional con distinta distribución.",
    "El bloqueo neuromuscular impide respuestas motoras y obliga a asegurar por separado analgesia e hipnosis.",
  ],
  [
    "Intoxicaciones agudas y antídotos",
    "La estabilización y el reconocimiento del toxíndrome orientan el uso de antídotos. El carbón activado depende de la sustancia, el tiempo y la seguridad de la vía aérea. El lavado gástrico tiene indicaciones excepcionales.",
    "Moléculas pequeñas con escasa unión proteica y bajo volumen de distribución suelen ser más dializables.",
  ],
  [
    "Postoperatorio del trasplante",
    "La disfunción del injerto puede reflejar problemas vasculares, rechazo, infección o toxicidad farmacológica. Se integran tiempo desde la cirugía, niveles de inmunosupresores y función del órgano.",
    "El riesgo de infecciones oportunistas depende de la intensidad acumulada de inmunosupresión y de la profilaxis.",
  ],
  [
    "Paciente oncohematológico crítico",
    "La neutropenia puede atenuar signos de infección. Otras urgencias incluyen leucostasis, compresión medular y toxicidad del tratamiento. La valoración conjunta considera reversibilidad y situación oncológica.",
    "La lisis tumoral eleva potasio, fosfato y ácido úrico y puede causar hipocalcemia y lesión renal.",
  ],
  [
    "Catástrofes y múltiples víctimas",
    "El plan organiza mando, seguridad de la zona, comunicaciones y evacuación. El triaje asigna prioridades según gravedad, beneficio esperado y recursos disponibles.",
    "La clasificación es dinámica y se repite al cambiar el estado clínico o los recursos.",
  ],
  [
    "Emergencias obstétricas",
    "La preeclampsia puede acompañarse de edema pulmonar y evolucionar a eclampsia con convulsiones. El HELLP combina hemólisis, elevación de enzimas hepáticas y plaquetopenia.",
    "En la hemorragia posparto se investigan tono, trauma, tejido y trombina. El colapso brusco con hipoxia y coagulopatía sugiere embolia de líquido amniótico.",
  ],
  [
    "Diseño y organización de la UCI",
    "La distribución de puestos, visibilidad, aislamiento y circuitos condicionan seguridad y control de infección. La dotación se adapta a complejidad, carga de cuidados y necesidad de cobertura continua.",
    "La ocupación de camas por sí sola no describe la carga de trabajo.",
  ],
  [
    "Historia por problemas y escalas de gravedad",
    "Cada problema se registra con datos subjetivos y objetivos, valoración y plan. APACHE y SAPS permiten estimar riesgo en poblaciones de pacientes críticos.",
    "El SOFA seriado describe evolución de órganos. Ninguna puntuación aislada determina el pronóstico individual.",
  ],
  [
    "Indicadores y calidad en intensivos",
    "Los indicadores de estructura miden recursos, los de proceso miden actuaciones y los de resultado miden efectos. Comparar unidades exige definiciones comunes y ajuste por riesgo.",
    "La razón de mortalidad estandarizada divide las muertes observadas entre las esperadas.",
  ],
  [
    "Monitorización y sistemas de información",
    "Los monitores aportan tendencias continuas y el sistema clínico integra constantes, tratamientos y resultados. La validación de señales y tiempos evita trasladar artefactos a los registros de calidad.",
    "Ante un cambio brusco se contrasta la señal con la situación del paciente y otras mediciones.",
  ],
  [
    "Medicina Intensiva en Andalucía",
    "La atención al paciente crítico conecta urgencias extrahospitalarias, servicios hospitalarios y UCI de referencia. La capacidad del centro y la necesidad de técnicas especializadas condicionan la derivación.",
    "En un traslado interhospitalario deben quedar claros el centro receptor, el soporte necesario y la responsabilidad durante el transporte.",
  ],
  [
    "Ética y adecuación del esfuerzo terapéutico",
    "La deliberación integra pronóstico, proporcionalidad, preferencias y voluntades anticipadas. Ante conflicto se revisan hechos, valores y alternativas con el equipo y, si procede, el comité de ética.",
    "La retirada de un soporte desproporcionado mantiene la obligación de aliviar síntomas y acompañar.",
  ],
  [
    "Investigación y comunicación científica",
    "La pregunta define diseño, comparador y desenlace principal. La comunicación científica presenta objetivo, métodos, resultados y conclusión. El artículo desarrolla sesgos, precisión y límites de generalización.",
    "Un estudio observacional puede identificar asociaciones sin establecer por sí solo causalidad.",
  ],
  [
    "Cooperación con Enfermería y trabajo en equipo",
    "La ronda multidisciplinar permite acordar objetivos diarios, anticipar riesgos y asignar responsabilidades. El liderazgo y la conciencia situacional facilitan pedir ayuda ante deterioro.",
    "En comunicación de circuito cerrado, quien recibe una indicación la repite y quien la emitió confirma su interpretación.",
  ],
  [
    "Información a familiares y decisiones compartidas",
    "La entrevista comienza explorando qué sabe la familia y qué desea conocer el paciente. Las malas noticias se comunican en lenguaje claro, con pausas y espacio para emociones.",
    "Cuando el paciente no puede decidir, se busca reconstruir sus valores y preferencias con ayuda de sus representantes.",
  ],
  [
    "Eventos adversos y seguridad del paciente",
    "Un incidente puede alcanzar al paciente sin producir daño. Cuando lo causa se considera evento adverso. La notificación permite analizar barreras fallidas y factores organizativos.",
    "El aprendizaje se completa al implantar medidas preventivas, asignar responsables y comprobar si disminuye la recurrencia.",
  ],
];
export const specificTopics = summaries.map(
  ([title, summary, keyPoint], index) => ({
    number: index + 11,
    title,
    parts: [
      ["Resumen", summary],
      ["Clave de repaso", keyPoint],
    ],
  }),
);
