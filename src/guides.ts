import type { Publication } from "./PublicationView";
export const blocks: {
  name: string;
  topics: string;
  entries: {
    title: string;
    source: string;
    url: string;
    summary: string;
    keyPoint: string;
    publication: Publication;
  }[];
}[] = [
  {
    name: "Cardiología y síndrome coronario agudo",
    topics: "38–45",
    entries: [
      {
        title: "Síndrome coronario agudo (SCA)",
        source: "ESC 2023",
        url: "https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/acute-coronary-syndromes",
        publication: {
          kind: "sec",
          href: "https://secardiologia.es/images/2024/Gu%C3%ADas/Gui%CC%81a_ESC_2023_sobre_SCA.pdf",
        },
        summary:
          "El ECG inicial separa los cuadros con elevación persistente del ST de los que requieren integrar clínica, ECG seriados y troponina de alta sensibilidad. La inestabilidad determina la urgencia de la estrategia invasiva.",
        keyPoint:
          "Una troponina elevada indica lesión miocárdica. Para diagnosticar infarto hay que demostrar además isquemia aguda.",
      },
      {
        title: "SCA con y sin elevación del ST",
        source: "ACC/AHA 2025",
        url: "https://professional.heart.org/en/science-news/2025-guideline-for-the-management-of-patients-with-acute-coronary-syndromes/",
        publication: {
          kind: "journal",
          href: "https://www.ahajournals.org/doi/10.1161/CIR.0000000000001309",
        },
        summary:
          "La estrategia combina revascularización, tratamiento antitrombótico y prevención secundaria. Al elegir el acceso para la intervención coronaria, se favorece el radial por su menor riesgo de sangrado.",
        keyPoint:
          "La duración de la doble antiagregación depende del equilibrio entre riesgo isquémico y hemorrágico.",
      },
      {
        title: "Farmacoterapia del infarto",
        source: "Declaración científica ACC 2026",
        url: "https://pubmed.ncbi.nlm.nih.gov/43203162/",
        publication: {
          kind: "journal",
          href: "https://doi.org/10.1016/j.jacc.2026.11.127",
        },
        summary:
          "El documento ordena los fármacos según el momento del infarto y su objetivo. Los antiagregantes actúan sobre la activación plaquetaria y los anticoagulantes sobre la coagulación. Tras la fase aguda cobra importancia prevenir recurrencias.",
        keyPoint:
          "Identifica qué tratamiento depende de la estrategia de reperfusión y cuál forma parte de la prevención secundaria.",
      },
      {
        title: "Insuficiencia cardíaca (IC)",
        source: "ESC 2026",
        url: "https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/heart-failure",
        publication: {
          kind: "journal",
          href: "https://doi.org/10.1093/eurheartj/ehag100",
        },
        summary:
          "La valoración integra síntomas, signos, péptidos natriuréticos y ecocardiografía. En la descompensación aguda se estudian la congestión, la perfusión y los desencadenantes, como isquemia, infección o arritmia.",
        keyPoint:
          "Una fracción de eyección conservada es compatible con insuficiencia cardíaca. Hay que buscar evidencia adicional de disfunción o presiones de llenado elevadas.",
      },
      {
        title: "Fibrilación auricular",
        source: "ESC 2024",
        url: "https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/atrial-fibrillation",
        publication: {
          kind: "sec",
          href: "https://secardiologia.es/images/2024/Gu%C3%ADas/GPC-ESC-2024-fibrilacion-auricular.pdf",
        },
        summary:
          "El esquema AF-CARE integra control de comorbilidades, prevención del ictus, reducción de síntomas mediante control de frecuencia o ritmo y reevaluación periódica.",
        keyPoint:
          "La ESC utiliza CHA₂DS₂-VA para estimar riesgo tromboembólico. Recuperar el ritmo sinusal no elimina por sí solo la indicación de anticoagulación.",
      },
      {
        title: "Arritmias ventriculares y muerte súbita",
        source: "ESC 2022",
        url: "https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/ventricular-arrhythmias-and-the-prevention-of-sudden-cardiac-death/",
        publication: {
          kind: "sec",
          href: "https://secardiologia.es/images/2023/Gu%C3%ADas/ESC_2022_Arritmias.pdf",
        },
        summary:
          "El estudio de una arritmia ventricular incluye el ECG, la búsqueda de cardiopatía estructural, causas reversibles y posibles síndromes hereditarios. El sustrato y los antecedentes orientan la prevención de muerte súbita.",
        keyPoint:
          "La prevención secundaria considera una arritmia grave ya sufrida. La primaria estima el riesgo antes del primer episodio.",
      },
      {
        title: "Síndrome aórtico y patología arterial periférica",
        source: "ESC 2024",
        url: "https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/peripheral-arterial-and-aortic-diseases",
        publication: {
          kind: "sec",
          href: "https://secardiologia.es/images/2024/Gu%C3%ADas/Final-Gui%CC%81a_2024_Enfermedad_ao%CC%81rtica_y_perife%CC%81rica.pdf",
        },
        summary:
          "El síndrome aórtico agudo comprende disección, hematoma intramural y úlcera penetrante. La imagen define extensión, rotura y compromiso de ramas arteriales.",
        keyPoint:
          "La clasificación de Stanford depende de si se afecta la aorta ascendente. La malperfusión visceral o de extremidades indica complicación.",
      },
      {
        title: "Hipertensión y emergencias hipertensivas",
        source: "ESC 2024",
        url: "https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/elevated-blood-pressure-and-hypertension/",
        publication: {
          kind: "sec",
          href: "https://secardiologia.es/images/2023/Gu%C3%ADas/Final_GPC_ESC_2024_PA_elevada_e_hipertensio%CC%81n.pdf",
        },
        summary:
          "La evaluación de una elevación marcada de presión busca lesión aguda cerebral, cardíaca, renal, retiniana o aórtica. El órgano afectado determina la rapidez y el objetivo del descenso.",
        keyPoint:
          "Una cifra aislada de presión arterial muy alta es insuficiente para diagnosticar emergencia hipertensiva.",
      },
      {
        title: "Valvulopatías",
        source: "ESC/EACTS 2025",
        url: "https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/all-esc-practice-guidelines/valvular-heart-disease/",
        publication: {
          kind: "sec",
          href: "https://secardiologia.es/images/2024/Gu%C3%ADas/Gui%CC%81a-ESC-2025-valvulopat%C3%ADas.pdf",
        },
        summary:
          "La ecocardiografía caracteriza el mecanismo, la gravedad de la lesión y la repercusión sobre las cavidades. La decisión entre intervención percutánea, cirugía y vigilancia incorpora síntomas, anatomía y riesgo individual.",
        keyPoint:
          "Una regurgitación aguda grave puede causar edema pulmonar antes de que aparezca dilatación de las cavidades.",
      },
      {
        title: "Endocarditis infecciosa: diagnóstico, antibioterapia y manejo",
        source: "Declaración científica AHA 2026",
        url: "https://professional.heart.org/en/science-news/infective-endocarditis-diagnosis-antibiotic-therapy-and-management",
        publication: {
          kind: "journal",
          href: "https://www.ahajournals.org/doi/10.1161/CIR.0000000000001466",
        },
        summary:
          "La declaración revisa cómo integrar hemocultivos, imagen cardíaca y contexto clínico. El microorganismo, la sensibilidad y la presencia de prótesis o dispositivos condicionan el tratamiento y la necesidad de controlar el foco.",
        keyPoint:
          "Ante cultivos negativos, revisa exposición previa a antibióticos y microorganismos difíciles de cultivar. La negatividad aislada no descarta endocarditis.",
      },
      {
        title: "Endocarditis infecciosa",
        source: "ESC 2023",
        url: "https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/endocarditis",
        publication: {
          kind: "sec",
          href: "https://secardiologia.es/images/2023/Gu%C3%ADas/Endocarditis.pdf",
        },
        summary:
          "La guía europea combina microbiología e imagen multimodal para valorar vegetaciones, extensión perivalvular y embolias. El equipo de endocarditis integra los hallazgos y decide la oportunidad de cirugía.",
        keyPoint:
          "Agrupa las indicaciones quirúrgicas en insuficiencia cardíaca, infección no controlada y prevención de embolias.",
      },
      {
        title: "Miocarditis y pericarditis",
        source: "ESC 2025",
        url: "https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/myocarditis-and-pericarditis/",
        publication: {
          kind: "sec",
          href: "https://secardiologia.es/images/2024/Gu%C3%ADas/Gu%C3%ADa-ESC-2025-miocarditis-y-pericarditis.pdf",
        },
        summary:
          "El dolor torácico, los cambios eléctricos y los biomarcadores pueden solaparse en la inflamación miocárdica y pericárdica. La ecografía valora función y derrame, y la resonancia caracteriza el tejido.",
        keyPoint:
          "Distingue el compromiso hemodinámico por taponamiento del fallo de bomba por afectación miocárdica.",
      },
    ],
  },
  {
    name: "Shock, hemodinámica y soporte circulatorio",
    topics: "36–37, 42, 46, 48–49, 99",
    entries: [
      {
        title: "Shock circulatorio y monitorización hemodinámica",
        source: "ESICM 2025",
        url: "https://www.esicm.org/esicm-guideline-circulatory-shock-haemodynamic-monitoring/",
        publication: {
          kind: "journal",
          href: "https://doi.org/10.1007/s00134-025-08137-z",
        },
        summary:
          "El shock se reconoce por perfusión tisular inadecuada. La ecocardiografía ayuda a identificar el mecanismo y la exploración seriada permite valorar la respuesta al tratamiento.",
        keyPoint:
          "Una prueba dinámica positiva predice aumento del gasto con volumen. La necesidad y la tolerancia a los líquidos se valoran por separado.",
      },
      {
        title: "Tromboembolismo pulmonar agudo (TEP)",
        source: "AHA/ACC 2026",
        url: "https://professional.heart.org/en/science-news/2026-guideline-for-the-evaluation-and-management-of-acute-pulmonary-embolism-in-adults",
        publication: {
          kind: "journal",
          href: "https://www.ahajournals.org/doi/10.1161/CIR.0000000000001415",
        },
        summary:
          "La clasificación clínica del TEP agudo integra síntomas, estado respiratorio, perfusión, función ventricular derecha y biomarcadores. El riesgo de deterioro orienta la vigilancia y la consideración de terapias avanzadas.",
        keyPoint:
          "Diferencia la sobrecarga del ventrículo derecho con presión conservada del fallo cardiopulmonar establecido.",
      },
      {
        title: "Ecografía a pie de cama (POCUS)",
        source: "Actualización SCCM 2024",
        url: "https://pubmed.ncbi.nlm.nih.gov/39982182/",
        publication: {
          kind: "journal",
          href: "https://doi.org/10.1097/ccm.0000000000006530",
        },
        summary:
          "La ecografía clínica responde a preguntas concretas en el paciente inestable. Combinar exploración cardíaca y pulmonar ayuda a distinguir disfunción ventricular, congestión y causas obstructivas de shock.",
        keyPoint:
          "Interpreta el hallazgo en su contexto. La ventilación y la función del ventrículo derecho pueden alterar el calibre de la cava.",
      },
      {
        title: "Medicación perioperatoria en cirugía cardíaca",
        source: "EACTS 2024",
        url: "https://pubmed.ncbi.nlm.nih.gov/39385505/",
        publication: {
          kind: "journal",
          href: "https://doi.org/10.1093/ejcts/ezae355",
        },
        summary:
          "El manejo perioperatorio revisa qué fármacos continuar, interrumpir y reiniciar en cirugía cardíaca. La indicación original, la función renal y la hemostasia modifican las decisiones sobre antitrombóticos.",
        keyPoint:
          "Distingue el riesgo trombótico de suspender el fármaco del riesgo hemorrágico de mantenerlo durante la intervención.",
      },
    ],
  },
  {
    name: "Parada cardiorrespiratoria y reanimación",
    topics: "31, 47, 51",
    entries: [
      {
        title: "RCP básica y avanzada, ahogamiento y circunstancias especiales",
        source: "ERC 2025",
        url: "https://www.erc.edu/science-research/guidelines/guidelines-2025/guidelines-2025-english",
        publication: { kind: "portal" },
        summary:
          "La cadena de supervivencia empieza con reconocimiento, aviso y compresiones de calidad. En soporte avanzado, el ritmo guía la desfibrilación y se investigan causas reversibles mientras continúa la RCP.",
        keyPoint:
          "La fibrilación ventricular y la taquicardia ventricular sin pulso son desfibrilables. En el ahogamiento destaca el origen hipóxico y la importancia de ventilar.",
      },
      {
        title: "Cuidados posparada, control de temperatura y neuropronóstico",
        source: "ERC/ESICM 2025",
        url: "https://www.erc.edu/media/atqopqm4/gl2025-07-post-resus-e.pdf",
        publication: { kind: "pdf" },
        summary:
          "Tras recuperar circulación se investiga la causa y se ajustan oxigenación, ventilación, perfusión y control de temperatura. En pacientes en coma se presta especial atención a fiebre y convulsiones.",
        keyPoint:
          "El pronóstico neurológico se establece combinando exploración, neurofisiología, imagen y otros datos después de excluir sedación y factores de confusión.",
      },
    ],
  },
  {
    name: "ECMO y asistencia extracorpórea",
    topics: "33, 49",
    entries: [
      {
        title: "ECMO venovenosa (VV) en fallo respiratorio",
        source: "ELSO 2021",
        url: "https://pubmed.ncbi.nlm.nih.gov/33965970/",
        publication: {
          kind: "open",
          href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8315725/",
        },
        summary:
          "La ECMO VV extrae y devuelve sangre al sistema venoso para facilitar el intercambio gaseoso en insuficiencia respiratoria grave potencialmente reversible. Permite reducir la intensidad de la ventilación mecánica.",
        keyPoint:
          "El flujo sanguíneo influye especialmente en la oxigenación y el gas de barrido en la eliminación de CO₂. La VV depende del gasto cardíaco propio.",
      },
      {
        title: "ECMO venoarterial (VA) en fallo cardíaco",
        source: "Guía provisional ELSO 2021",
        url: "https://pubmed.ncbi.nlm.nih.gov/34339398/",
        publication: {
          kind: "journal",
          href: "https://doi.org/10.1097/mat.0000000000001510",
        },
        summary:
          "La ECMO VA devuelve sangre oxigenada al sistema arterial y proporciona soporte circulatorio temporal. La evaluación incluye posibilidad de recuperación, puente a otra terapia y vigilancia de complicaciones vasculares.",
        keyPoint:
          "El retorno arterial puede aumentar la poscarga izquierda. Vigila distensión ventricular, apertura aórtica y edema pulmonar.",
      },
      {
        title: "ECPR, circuitos y anticoagulación",
        source: "Biblioteca ELSO",
        url: "https://www.elso.org/ecmo-resources/elso-ecmo-guidelines.aspx",
        publication: { kind: "portal" },
        summary:
          "La biblioteca ELSO separa la reanimación extracorpórea durante una parada refractaria de los documentos sobre circuitos y anticoagulación. La ECPR exige selección del paciente y coordinación del equipo de canulación.",
        keyPoint:
          "Distingue el tiempo sin flujo previo a la RCP del periodo de bajo flujo durante las maniobras hasta iniciar soporte extracorpóreo.",
      },
    ],
  },
  {
    name: "Respiratorio, vía aérea y ventilación",
    topics: "26–35",
    entries: [
      {
        title: "Intubación difícil no prevista en adultos",
        source: "DAS 2025",
        url: "https://pubmed.ncbi.nlm.nih.gov/41203471/",
        publication: {
          kind: "journal",
          href: "https://doi.org/10.1016/j.bja.2025.10.006",
        },
        summary:
          "El algoritmo estructura el paso de intubación a rescate supraglótico, ventilación con mascarilla y acceso cervical de emergencia cuando fracasa la oxigenación. Limitar intentos reduce traumatismo y pérdida de tiempo.",
        keyPoint:
          "El objetivo inmediato es mantener la oxigenación. La capnografía con curva permite confirmar la ventilación a través del tubo.",
      },
      {
        title: "Distrés respiratorio agudo (SDRA), ventilación y prono",
        source: "ESICM 2023",
        url: "https://www.esicm.org/new-webinar-the-2023-esicm-ards-guidelines-paper-release-and-webinar/",
        publication: {
          kind: "open",
          href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10354163/",
        },
        summary:
          "La ventilación protectora limita el volumen corriente y la presión de meseta para reducir lesión pulmonar. En SDRA moderado o grave con hipoxemia persistente se considera el prono precoz y prolongado.",
        keyPoint:
          "Para calcular el volumen corriente se utiliza el peso predicho por talla y sexo. El peso real puede sobrestimar el tamaño pulmonar.",
      },
      {
        title: "Soporte no invasivo, alto flujo y VNI",
        source: "ATS 2026",
        url: "https://pubmed.ncbi.nlm.nih.gov/42371750/",
        publication: {
          kind: "journal",
          href: "https://doi.org/10.1093/ajrccm/aamag302",
        },
        summary:
          "La elección de alto flujo, CPAP o ventilación no invasiva depende del mecanismo del fallo respiratorio. La respuesta se sigue mediante trabajo respiratorio, intercambio gaseoso y nivel de conciencia.",
        keyPoint:
          "Diferencia hipoxemia de insuficiencia ventilatoria con acidosis hipercápnica. La saturación puede mejorar mientras persiste la fatiga.",
      },
      {
        title: "Destete y pruebas de respiración espontánea",
        source: "AARC 2024",
        url: "https://pubmed.ncbi.nlm.nih.gov/38443142/",
        publication: {
          kind: "open",
          href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11285503/",
        },
        summary:
          "La prueba de respiración espontánea evalúa la capacidad de mantener la ventilación con asistencia mínima o ausente. La valoración previa considera estabilidad y mejoría de la causa inicial.",
        keyPoint:
          "Superar la prueba no garantiza una extubación segura. También importan la tos, las secreciones y la protección de la vía aérea.",
      },
      {
        title: "EPOC y exacerbaciones",
        source: "Informe GOLD 2027",
        url: "https://goldcopd.org/2027-gold-report-and-pocket-guide/",
        publication: { kind: "portal" },
        summary:
          "GOLD integra obstrucción espirométrica, carga de síntomas y antecedentes de exacerbaciones. En el empeoramiento agudo se evalúan intercambio gaseoso y posibles diagnósticos alternativos, como neumonía, TEP o fallo cardíaco.",
        keyPoint:
          "La hipercapnia acompañada de acidosis orienta a fallo ventilatorio agudo. Interpreta el pH junto con la situación basal.",
      },
      {
        title: "Asma y crisis graves",
        source: "Estrategia GINA 2026",
        url: "https://ginasthma.org/2026-gina-strategy-report/",
        publication: { kind: "portal" },
        summary:
          "GINA relaciona síntomas variables con limitación espiratoria variable. En la crisis se valoran habla, esfuerzo, saturación, flujo espiratorio y respuesta al tratamiento. El control posterior incluye prevención de nuevas exacerbaciones.",
        keyPoint:
          "El silencio auscultatorio con esfuerzo intenso o somnolencia puede indicar obstrucción extrema y agotamiento.",
      },
      {
        title: "Recuperación tras cirugía pulmonar",
        source: "ERAS/ESTS 2019",
        url: "https://pubmed.ncbi.nlm.nih.gov/30304509/",
        publication: {
          kind: "journal",
          href: "https://doi.org/10.1093/ejcts/ezy301",
        },
        summary:
          "La recuperación tras resección pulmonar combina preparación preoperatoria, analgesia multimodal, manejo de fluidos y movilización temprana. El control de drenajes forma parte del seguimiento.",
        keyPoint:
          "El dolor limita inspiración profunda y tos. Una analgesia que preserve la ventilación favorece la eliminación de secreciones.",
      },
    ],
  },
  {
    name: "Neurocríticos e ictus",
    topics: "50–56, 59–60, 82",
    entries: [
      {
        title: "Traumatismo craneoencefálico grave (TCE)",
        source: "BTF 4.ª edición",
        url: "https://braintrauma.org/coma/guidelines/severe-tbi",
        publication: { kind: "portal" },
        summary:
          "La prevención de lesión cerebral secundaria exige evitar hipoxemia e hipotensión y valorar presión intracraneal (PIC), perfusión cerebral y hallazgos de TC en conjunto.",
        keyPoint:
          "La BTF señala una PIC superior a 22 mmHg como umbral de tratamiento. La presión de perfusión cerebral se calcula restando la PIC a la presión arterial media.",
      },
      {
        title: "Hemorragia subaracnoidea aneurismática (HSA)",
        source: "AHA/ASA 2023",
        url: "https://professional.heart.org/en/science-news/2023-guideline-for-the-management-of-patients-with-aneurysmal-subarachnoid-hemorrhage",
        publication: {
          kind: "journal",
          href: "https://www.ahajournals.org/doi/10.1161/STR.0000000000000436",
        },
        summary:
          "Tras confirmar la hemorragia se busca el aneurisma responsable para excluirlo de la circulación y reducir el resangrado. La vigilancia posterior incluye hidrocefalia, alteraciones del sodio e isquemia cerebral tardía.",
        keyPoint:
          "El vasoespasmo angiográfico y la isquemia cerebral tardía son fenómenos relacionados pero distintos. Esta última exige valorar el deterioro clínico y descartar otras causas.",
      },
      {
        title: "Ictus hemorrágico intracerebral espontáneo",
        source: "AHA/ASA 2022",
        url: "https://professional.heart.org/en/science-news/2022-guideline-for-the-management-of-patients-with-spontaneous-intracerebral-hemorrhage/",
        publication: {
          kind: "journal",
          href: "https://www.ahajournals.org/doi/10.1161/STR.0000000000000407",
        },
        summary:
          "La evaluación inicial define localización, volumen, extensión ventricular y riesgo de expansión del hematoma. Importan el control sostenido de la presión y la reversión específica de la anticoagulación cuando corresponda.",
        keyPoint:
          "La conducta depende del anticoagulante y de la última dosis. La presencia de hidrocefalia con deterioro de conciencia cambia la valoración neuroquirúrgica.",
      },
      {
        title: "Ictus isquémico agudo y reperfusión",
        source: "AHA/ASA 2026",
        url: "https://professional.heart.org/en/science-news/2026-guideline-for-the-early-management-of-patients-with-acute-ischemic-stroke",
        publication: {
          kind: "journal",
          href: "https://www.ahajournals.org/doi/10.1161/STR.0000000000000513",
        },
        summary:
          "El inicio de síntomas o la última vez visto bien, el déficit funcional y la neuroimagen orientan la reperfusión. La imagen vascular identifica oclusiones susceptibles de trombectomía.",
        keyPoint:
          "La elegibilidad para trombólisis y para trombectomía se evalúa por separado. En pacientes seleccionados la imagen permite ampliar la ventana de tratamiento.",
      },
      {
        title: "Edema cerebral e hipertensión intracraneal",
        source: "NCS 2020",
        url: "https://pubmed.ncbi.nlm.nih.gov/32227294/",
        publication: {
          kind: "open",
          href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7272487/",
        },
        summary:
          "La elección de solución salina hipertónica o manitol depende de la causa del edema y del estado hemodinámico, renal y electrolítico. La respuesta se valora con exploración y monitorización.",
        keyPoint:
          "Una intervención puede reducir la PIC sin haber demostrado una mejoría funcional a largo plazo.",
      },
      {
        title: "Estatus epiléptico en adultos y EEG",
        source: "Recomendaciones británicas 2025",
        url: "https://pubmed.ncbi.nlm.nih.gov/40352678/",
        publication: {
          kind: "open",
          href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12062632/",
        },
        summary:
          "El abordaje combina estabilización, tratamiento anticonvulsivo escalonado y búsqueda de una causa corregible. Si persiste alteración de conciencia tras cesar las convulsiones, el EEG ayuda a detectar actividad ictal residual.",
        keyPoint:
          "El estatus puede continuar sin manifestaciones motoras. El EEG continuo es especialmente útil en formas refractarias bajo sedación.",
      },
      {
        title: "Síndrome de Guillain-Barré",
        source: "EAN/PNS 2023",
        url: "https://pubmed.ncbi.nlm.nih.gov/37814552/",
        publication: {
          kind: "journal",
          href: "https://doi.org/10.1111/ene.16073",
        },
        summary:
          "La debilidad progresiva con hiporreflexia obliga a vigilar función respiratoria, deglución y disautonomía. El estudio incluye líquido cefalorraquídeo y neurofisiología. Las opciones inmunomoduladoras son inmunoglobulina intravenosa o intercambio plasmático.",
        keyPoint:
          "La disociación albuminocitológica puede faltar al inicio. Una punción lumbar precoz normal no excluye el diagnóstico.",
      },
      {
        title: "Meningitis, diagnóstico y tratamiento",
        source: "OMS 2025",
        url: "https://www.who.int/publications/i/item/9789240108042",
        publication: {
          kind: "pdf",
          href: "https://iris.who.int/bitstream/handle/10665/381006/9789240108042-eng.pdf",
        },
        summary:
          "La sospecha de meningitis bacteriana requiere evaluación urgente, hemocultivos y estudio del líquido cefalorraquídeo si es seguro. Las pruebas previas a la punción dependen de signos de riesgo neurológico.",
        keyPoint:
          "Si hay que aplazar la punción lumbar, evita que la espera retrase el inicio del tratamiento antimicrobiano indicado.",
      },
    ],
  },
  {
    name: "Sedoanalgesia, delirio y movilidad",
    topics: "54, 89–90",
    entries: [
      {
        title: "Dolor, sedación, delirium, movilidad y sueño",
        source: "PADIS 2018",
        url: "https://pubmed.ncbi.nlm.nih.gov/30113379/",
        publication: {
          kind: "journal",
          href: "https://doi.org/10.1097/ccm.0000000000003299",
        },
        summary:
          "PADIS organiza la evaluación del dolor antes de ajustar la sedación. Combina objetivos de sedación, cribado de delirium, movilización y medidas de higiene del sueño.",
        keyPoint:
          "CPOT y BPS ayudan a evaluar dolor cuando el paciente no puede comunicarlo. RASS mide agitación y sedación. CAM-ICU detecta delirium en pacientes evaluables.",
      },
      {
        title: "Ansiedad, sedación y delirio en UCI",
        source: "Actualización parcial SCCM 2025",
        url: "https://www.sccm.org/clinical-resources/guidelines/guidelines/focused-update-padis-guideline",
        publication: {
          kind: "journal",
          href: "https://doi.org/10.1097/ccm.0000000000006574",
        },
        summary:
          "La revisión de 2025 aborda preguntas concretas sobre ansiedad, sedación, delirium, movilidad y sueño. En adultos ventilados sugiere dexmedetomidina sobre propofol cuando se prioriza sedación ligera o reducir delirium.",
        keyPoint:
          "La recomendación es condicional. Diferencia la elección del sedante de la evidencia sobre antipsicóticos para tratar delirium ya establecido.",
      },
    ],
  },
  {
    name: "Infecciones, sepsis y antibióticos",
    topics: "28, 65, 71, 77–80",
    entries: [
      {
        title: "Sepsis y shock séptico en adultos",
        source: "Surviving Sepsis Campaign (SSC) 2026",
        url: "https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026",
        publication: {
          kind: "journal",
          href: "https://doi.org/10.1097/ccm.0000000000007075",
        },
        summary:
          "La SSC integra reconocimiento de disfunción orgánica, obtención de muestras, antimicrobianos según probabilidad y gravedad, y control del foco. En shock se reevalúan perfusión y respuesta a fluidos y se emplean vasopresores cuando están indicados.",
        keyPoint:
          "El lactato se interpreta junto a otros signos de perfusión. Su persistencia aislada no demuestra que falte volumen.",
      },
      {
        title: "Neumonía comunitaria grave",
        source: "ERS/ESICM/ESCMID/ALAT 2023",
        url: "https://pubmed.ncbi.nlm.nih.gov/37012484/",
        publication: {
          kind: "open",
          href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10069946/",
        },
        summary:
          "El manejo de neumonía comunitaria grave combina soporte respiratorio, microbiología temprana y tratamiento empírico combinado. Los antecedentes y la epidemiología local orientan si ampliar cobertura frente a patógenos resistentes.",
        keyPoint:
          "La gravedad y el riesgo de resistencia son dimensiones distintas. Revisa los resultados microbiológicos para ajustar el espectro.",
      },
      {
        title: "Neumonía hospitalaria y asociada a ventilación",
        source: "ATS/IDSA 2016",
        url: "https://www.idsociety.org/practice-guideline/hap_vap/",
        publication: { kind: "web" },
        summary:
          "La neumonía hospitalaria y la asociada a ventilación se distinguen por el contexto y el momento de aparición. La selección empírica considera antibiograma local, exposición previa y riesgo de mortalidad.",
        keyPoint:
          "Un cultivo respiratorio positivo puede reflejar colonización. Hay que integrarlo con infiltrados y signos clínicos de infección.",
      },
      {
        title: "Gramnegativos resistentes",
        source: "Orientación IDSA 2026",
        url: "https://www.idsociety.org/practice-guideline/amr-guidance/",
        publication: { kind: "web" },
        summary:
          "La orientación de IDSA clasifica las infecciones por especie y mecanismo de resistencia, como BLEE, AmpC o carbapenemasas. La actividad microbiológica se interpreta junto con el foco y la penetración del fármaco.",
        keyPoint:
          "Identificar la carbapenemasa ayuda a anticipar qué combinaciones de betalactámico e inhibidor pueden conservar actividad.",
      },
      {
        title: "Infección intraabdominal complicada, imagen y cultivos",
        source: "IDSA 2024",
        url: "https://www.idsociety.org/practice-guideline/intra-abdominal-infections/",
        publication: { kind: "web" },
        summary:
          "La actualización estudia estratificación del riesgo, selección de imagen y utilidad de los cultivos. La localización sospechada, la edad y el embarazo modifican la prueba inicial.",
        keyPoint:
          "Distingue los hemocultivos de las muestras intraabdominales obtenidas durante el control del foco. Aportan información complementaria.",
      },
      {
        title: "Infecciones urinarias y urosepsis",
        source: "EAU",
        url: "https://uroweb.org/guidelines/urological-infections/chapter/the-guideline",
        publication: { kind: "web" },
        summary:
          "La EAU diferencia infección localizada y sistémica. En la urosepsis se buscan obstrucción, absceso o dispositivos infectados que puedan mantener el foco pese al antibiótico.",
        keyPoint:
          "Una vía urinaria infectada y obstruida requiere valorar drenaje urgente además del tratamiento antimicrobiano.",
      },
    ],
  },
  {
    name: "Proyectos Zero y prevención de infecciones",
    topics: "77, 79, 105",
    entries: [
      {
        title: "Formación de los Proyectos Zero",
        source: "SEMICYUC",
        url: "https://proyectoszero.semicyuc.org/?redirect=0",
        publication: { kind: "es" },
        summary:
          "El portal agrupa la formación de los programas de prevención en UCI. Cada proyecto combina medidas clínicas, formación del equipo, vigilancia de resultados y revisión de la adherencia.",
        keyPoint:
          "Relaciona Bacteriemia, Neumonía e ITU con sus dispositivos. Resistencia Zero aborda la transmisión y selección de microorganismos multirresistentes.",
      },
      {
        title: "Bacteriemia Zero y catéter venoso central",
        source: "Protocolo 2022",
        url: "https://seguridaddelpaciente.sanidad.gob.es/en/proyectos/financiacionEstudios/colaboracionSSCC/semicyuc/docs/Protocolo_BZ_version_2022_REWDEF.pdf",
        publication: { kind: "es" },
        summary:
          "La prevención empieza al decidir si el catéter es necesario y seleccionar el lugar de inserción. Incluye higiene de manos, barrera estéril amplia, antisepsia cutánea y manipulación aséptica de conexiones.",
        keyPoint:
          "Distingue las medidas de inserción de las de mantenimiento. Revisar la necesidad cada día reduce la exposición al catéter.",
      },
      {
        title: "Neumonía Zero y ventilación mecánica",
        source: "Protocolo 2022",
        url: "https://seguridaddelpaciente.sanidad.gob.es/proyectos/financiacionEstudios/colaboracionSSCC/semicyuc/docs/PROTOCOLO_NZ_V4_2.pdf",
        publication: { kind: "es" },
        summary:
          "El programa combina higiene de manos y cuidados orales con prevención de microaspiración, vigilancia del neumotaponamiento y reducción del tiempo de ventilación invasiva cuando sea posible.",
        keyPoint:
          "Relaciona cada medida con su mecanismo. La posición del paciente limita aspiraciones y la evaluación del destete reduce días de exposición.",
      },
      {
        title: "ITU-Zero y sonda uretral",
        source: "Ministerio de Sanidad",
        url: "https://seguridaddelpaciente.sanidad.gob.es/practicasSeguras/seguridadPacienteCritico/ituZero.htm",
        publication: { kind: "es" },
        summary:
          "El programa restringe el sondaje a indicaciones justificadas y promueve inserción aséptica, drenaje cerrado y flujo libre. La revisión diaria permite retirar precozmente la sonda.",
        keyPoint:
          "La bolsa debe permanecer por debajo de la vejiga. La bacteriuria aislada en un portador de sonda no demuestra infección sintomática.",
      },
      {
        title: "Resistencia Zero 2.0 y multirresistentes",
        source: "Presentación de actualización 2026",
        url: "https://seguridaddelpaciente.sanidad.gob.es/informacion/eventos/jornadas/2026/docs/Actualizacion_proyecto_Resistencia_Zero.pdf",
        publication: { kind: "es" },
        summary:
          "La actualización revisa identificación de portadores, uso prudente de antimicrobianos, precauciones de transmisión y limpieza ambiental. La vigilancia distingue importación de microorganismos y adquisición en UCI.",
        keyPoint:
          "La colonización puede requerir medidas preventivas sin constituir una infección que precise antibióticos.",
      },
      {
        title: "Prevención de infecciones por dispositivos invasivos",
        source: "Sanidad 2025",
        url: "https://seguridaddelpaciente.sanidad.gob.es/informacion/publicaciones/2025/docs/prevencion_infecciones_dispositivos_invasivos_pendiente_NIPO.pdf",
        publication: { kind: "es" },
        summary:
          "El documento reúne medidas frente a infecciones vinculadas a catéteres, ventilación y sondas. La vigilancia combina frecuencia de uso del dispositivo, cumplimiento de prácticas y episodios de infección.",
        keyPoint:
          "La densidad de incidencia relaciona episodios con días de exposición al dispositivo. El número bruto de casos dificulta comparar unidades.",
      },
    ],
  },
  {
    name: "Trauma, quemados y emergencias colectivas",
    topics: "81–88, 94",
    entries: [
      {
        title: "Valoración inicial del politraumatizado",
        source: "ATLS 11.ª edición (curso)",
        url: "https://www.facs.org/quality-programs/trauma/education/advanced-trauma-life-support/atls-11/",
        publication: { kind: "portal" },
        summary:
          "ATLS 11 introduce xABCDE en la evaluación inicial. La x prioriza la hemorragia externa exanguinante antes de continuar con vía aérea, respiración, circulación, valoración neurológica y exposición.",
        keyPoint:
          "Tras cada intervención se reevalúa la respuesta. El deterioro durante la evaluación secundaria obliga a volver a las amenazas vitales inmediatas.",
      },
      {
        title: "Hemorragia y coagulopatía traumática",
        source: "Guía europea 6.ª edición 2023",
        url: "https://pubmed.ncbi.nlm.nih.gov/36859355/",
        publication: {
          kind: "open",
          href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9977110/",
        },
        summary:
          "El control anatómico de la hemorragia se realiza en paralelo con la reanimación hemostática. Temperatura, calcio, fibrinógeno y pruebas de coagulación ayudan a identificar factores que perpetúan el sangrado.",
        keyPoint:
          "Los objetivos de presión cambian si existe TCE grave, porque la hipotensión puede agravar la lesión cerebral secundaria.",
      },
      {
        title: "Quemados, shock y reanimación con fluidos",
        source: "ABA 2024",
        url: "https://pubmed.ncbi.nlm.nih.gov/38051821/",
        publication: {
          kind: "journal",
          href: "https://doi.org/10.1093/jbcr/irad125",
        },
        summary:
          "En adultos con quemaduras extensas se estima la reposición inicial a partir del peso y la superficie quemada. El ajuste posterior depende de diuresis, perfusión y evolución del edema.",
        keyPoint:
          "El tiempo se cuenta desde la quemadura. La fórmula ofrece una estimación inicial y el exceso de fluidos puede favorecer síndromes compartimentales.",
      },
      {
        title: "Traumatismo de pared torácica",
        source: "ACS 2025",
        url: "https://www.facs.org/media/qdgliayt/2025_tr_bestpracticesguidelines_chest-wall.pdf",
        publication: { kind: "pdf" },
        summary:
          "La gravedad de las fracturas costales depende de la mecánica ventilatoria, la reserva previa y las lesiones asociadas. El manejo combina analgesia, fisioterapia respiratoria y selección para estabilización quirúrgica.",
        keyPoint:
          "Distingue el segmento costal inestable en la imagen del movimiento paradójico observado durante la respiración.",
      },
      {
        title: "Trauma vertebral, ortopédico y craneal",
        source: "Protocolos ACS",
        url: "https://www.facs.org/quality-programs/trauma/quality/best-practices-guidelines/",
        publication: { kind: "portal" },
        summary:
          "El repositorio ACS reúne documentos por región anatómica y tipo de lesión. Tras la evaluación primaria, orienta la búsqueda de lesiones vertebrales, intracraneales y ortopédicas y la coordinación entre especialidades.",
        keyPoint:
          "Selecciona el protocolo según la lesión predominante y revisa cómo condiciona la movilización, las pruebas de imagen y el traslado.",
      },
      {
        title: "Catástrofes y múltiples víctimas",
        source: "Listas de activación OMS",
        url: "https://cdn.who.int/media/docs/default-source/integrated-health-services-%28ihs%29/csy/preparedness-and-activation-checklists.pdf",
        publication: { kind: "pdf" },
        summary:
          "Las listas de la OMS organizan la activación del plan hospitalario, el reparto de responsabilidades, los circuitos de triaje y la reevaluación de capacidad y recursos.",
        keyPoint:
          "El triaje es dinámico. Un cambio clínico o de disponibilidad de recursos puede modificar la prioridad y el destino asistencial.",
      },
    ],
  },
  {
    name: "Coordinación, muerte encefálica y donación",
    topics: "57–58, 92, 101",
    entries: [
      {
        title: "Diagnóstico de muerte y extracción de órganos, anexo I",
        source: "RD 1723/2012 consolidado",
        url: "https://www.boe.es/buscar/act.php?id=BOE-A-2012-15715",
        publication: { kind: "es" },
        summary:
          "El anexo I regula la certificación de muerte por criterios neurológicos o circulatorios y respiratorios. En muerte encefálica exige causa conocida, exclusión de confusores y una exploración con requisitos definidos.",
        keyPoint:
          "En la vía circulatoria se exige constatar inequívocamente ausencia de circulación y respiración espontánea durante al menos cinco minutos.",
      },
      {
        title: "Mantenimiento del donante en muerte encefálica",
        source: "Protocolo ONT 2020",
        url: "https://www.ont.es/wp-content/uploads/2023/06/Protocolo-Nacional-de-Mantenimiento-del-Donante-de-Organos.-Febrero-2020.pdf",
        publication: { kind: "es" },
        summary:
          "La pérdida de regulación autonómica y hormonal puede provocar inestabilidad circulatoria, hipotermia y diabetes insípida. El mantenimiento busca preservar la función de los órganos mediante vigilancia hemodinámica, respiratoria y metabólica.",
        keyPoint:
          "Ante poliuria y aumento de sodio, valora la capacidad de concentración urinaria y otras posibles causas de diuresis.",
      },
      {
        title: "Asistolia Maastricht I y II no controlada y III controlada",
        source: "Consenso ONT 2012",
        url: "https://www.ont.es/wp-content/uploads/2023/06/Doc-de-Consenso-Nacional-sobre-Donacion-en-Asistolia.-Ano-2012.pdf",
        publication: { kind: "es" },
        summary:
          "La clasificación de Maastricht distingue la situación en que ocurre la parada. El tipo I corresponde a la persona hallada fallecida, el II a reanimación infructuosa y el III a parada esperada tras retirada de soporte.",
        keyPoint:
          "I y II son categorías no controladas. En el III la decisión de retirar soporte debe ser independiente de la posible donación.",
      },
      {
        title: "Clasificación de donantes y coordinación",
        source: "Manual ABC de la ONT",
        url: "https://www.ont.es/wp-content/uploads/2024/05/ABC-de-la-Donacion-y-Trasplante-de-Organos-Humanos-2023.pdf",
        publication: { kind: "es" },
        summary:
          "El manual explica la identificación del posible donante, comunicación con coordinación, evaluación de riesgos, entrevista familiar y logística de extracción y asignación.",
        keyPoint:
          "Distingue el potencial de donación de la idoneidad concreta de cada órgano y de la selección del receptor.",
      },
      {
        title: "Donación cardíaca en asistolia controlada",
        source: "Protocolo ONT 2022",
        url: "https://www.ont.es/wp-content/uploads/2023/06/Protocolo-Nacional-Trasplante-Cardiaco-Donante-en-Asistolia-Controlada.-Diciembre-2022.pdf",
        publication: { kind: "es" },
        summary:
          "El protocolo ordena la selección del donante y receptor, la retirada del soporte, la certificación de muerte y la valoración del corazón para trasplante. La coordinación permite registrar tiempos de isquemia.",
        keyPoint:
          "Diferencia el inicio de la retirada de soporte, el de la hipoperfusión funcional y la parada circulatoria. Representan momentos distintos.",
      },
    ],
  },
  {
    name: "Nefrología, depuración y trasplante renal",
    topics: "63–66, 92",
    entries: [
      {
        title: "Lesión renal aguda (LRA), AKI/AKD y terapia renal sustitutiva",
        source: "KDIGO 2012 y revisión en borrador",
        url: "https://kdigo.org/guidelines/acute-kidney-injury/",
        publication: {
          kind: "pdf",
          href: "https://kdigo.org/wp-content/uploads/2019/01/KDIGO-2012-AKI-Guideline-English.pdf",
        },
        summary:
          "La lesión renal aguda se reconoce por cambios de creatinina o diuresis. Se investigan causas reversibles y complicaciones de volumen, electrolitos y equilibrio ácido-base. La ficha distingue la guía publicada de la revisión en borrador.",
        keyPoint:
          "La necesidad urgente de depuración depende de complicaciones potencialmente mortales y del contexto. Una creatinina aislada no decide el inicio.",
      },
      {
        title: "Enfermedad renal crónica",
        source: "KDIGO 2024",
        url: "https://kdigo.org/guidelines/ckd-evaluation-and-management/",
        publication: {
          kind: "pdf",
          href: "https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf",
        },
        summary:
          "KDIGO define enfermedad renal crónica por anomalías de estructura o función con repercusión para la salud mantenidas al menos tres meses. La clasificación CGA combina causa, filtrado glomerular y albuminuria.",
        keyPoint:
          "Dos personas con igual filtrado pueden tener distinto riesgo de progresión según su albuminuria. Confirma la cronicidad antes de clasificar.",
      },
      {
        title: "Hiponatremia y corrección del sodio",
        source: "Guía europea 2014",
        url: "https://pubmed.ncbi.nlm.nih.gov/24569125/",
        publication: {
          kind: "journal",
          href: "https://doi.org/10.1530/eje-13-1020",
        },
        summary:
          "El primer paso es establecer tonicidad y gravedad clínica. En hiponatremia hipotónica, la osmolalidad y el sodio urinarios ayudan a distinguir exceso de agua, pérdidas y alteración de la excreción.",
        keyPoint:
          "Separa el objetivo inicial de aliviar síntomas neurológicos graves del límite de corrección acumulada para evitar desmielinización osmótica.",
      },
      {
        title:
          "Postoperatorio inmediato del trasplante renal y función retardada del injerto",
        source: "Renal Association 2017",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5455080/",
        publication: { kind: "open" },
        summary:
          "La vigilancia inmediata del injerto incluye diuresis, creatinina, perfusión y balance hídrico. Ante disfunción precoz se investigan causas vasculares, obstrucción, lesión isquémica y rechazo.",
        keyPoint:
          "La función retardada describe una evolución clínica. La ecografía Doppler y, cuando procede, la biopsia ayudan a identificar su causa.",
      },
      {
        title: "Inmunosupresión, rechazo y seguimiento del receptor renal",
        source: "KDIGO 2009",
        url: "https://kdigo.org/guidelines/transplant-recipient/",
        publication: {
          kind: "pdf",
          href: "https://kdigo.org/wp-content/uploads/2017/02/KDIGO-2009-Transplant-Recipient-Guideline-English.pdf",
        },
        summary:
          "El seguimiento del receptor renal combina monitorización de función del injerto, niveles de inmunosupresores y prevención de infecciones oportunistas. El deterioro puede responder a rechazo, toxicidad o infección.",
        keyPoint:
          "Una subida de creatinina es inespecífica. Revisar interacciones y exposición a inhibidores de calcineurina ayuda al diagnóstico diferencial.",
      },
    ],
  },
  {
    name: "Digestivo, hepatología y cirugía abdominal",
    topics: "70–74",
    entries: [
      {
        title: "Hemorragia digestiva alta (HDA) por úlcera péptica",
        source: "ESGE 2026",
        url: "https://www.esge.com/assets/downloads/pdfs/guidelines/2026_a-2863-8314.pdf",
        publication: { kind: "pdf" },
        summary:
          "La hemorragia ulcerosa requiere estabilización, estratificación del riesgo y endoscopia. Los estigmas de Forrest guían la hemostasia y el tratamiento antisecretor posterior. La prevención de recurrencia incluye estudiar Helicobacter pylori.",
        keyPoint:
          "Diferencia sangrado activo y vaso visible de una úlcera con base limpia. El riesgo de resangrado modifica la conducta endoscópica.",
      },
      {
        title: "Hipertensión portal y hemorragia varicosa",
        source: "Consenso Baveno VII",
        url: "https://pubmed.ncbi.nlm.nih.gov/35120736/",
        publication: {
          kind: "open",
          href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11090185/",
        },
        summary:
          "Baveno VII aborda la detección de hipertensión portal clínicamente significativa y la prevención de descompensación. En sangrado varicoso se combinan tratamiento vasoactivo, profilaxis antibiótica y hemostasia endoscópica.",
        keyPoint:
          "El TIPS precoz se plantea en perfiles de alto riesgo seleccionados. El TIPS de rescate responde al fracaso del control hemorrágico.",
      },
      {
        title: "Cirrosis descompensada, ascitis y peritonitis",
        source: "EASL 2018",
        url: "https://easl.eu/wp-content/uploads/2018/10/decompensated-cirrhosis-English-report.pdf",
        publication: { kind: "pdf" },
        summary:
          "La ascitis, la infección y la disfunción renal son complicaciones relacionadas de la cirrosis. La paracentesis diagnóstica permite analizar celularidad y cultivar el líquido ascítico ante una descompensación.",
        keyPoint:
          "Un recuento de al menos 250 neutrófilos por mm³ en ascitis obliga a considerar peritonitis bacteriana espontánea y excluir un foco secundario.",
      },
      {
        title: "Síndrome hepatorrenal (SHR) y lesión renal en cirrosis",
        source: "Consenso ADQI/ICA 2024",
        url: "https://pubmed.ncbi.nlm.nih.gov/38527522/",
        publication: {
          kind: "open",
          href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11193657/",
        },
        summary:
          "El consenso revisa el SHR con lesión renal aguda en cirrosis con ascitis. Valora cambios de creatinina o diuresis, respuesta a reposición cuando esté indicada y evidencia de otras causas predominantes.",
        keyPoint:
          "Se abandona la administración sistemática de albúmina durante 48 horas como requisito diagnóstico. La valoración del volumen guía la reposición.",
      },
      {
        title: "Fallo hepático agudo sobre crónico (ACLF)",
        source: "EASL 2023",
        url: "https://pubmed.ncbi.nlm.nih.gov/37364789/",
        publication: {
          kind: "journal",
          href: "https://doi.org/10.1016/j.jhep.2023.04.021",
        },
        summary:
          "El ACLF se caracteriza por descompensación aguda de cirrosis con fallos orgánicos y alto riesgo de muerte a corto plazo. El abordaje combina búsqueda del precipitante, soporte de órganos y valoración de trasplante.",
        keyPoint:
          "La gravedad incluye fallos extrahepáticos, como renal, respiratorio o circulatorio. La evolución seriada aporta información pronóstica.",
      },
      {
        title: "Insuficiencia hepática aguda fulminante",
        source: "EASL 2017",
        url: "https://pubmed.ncbi.nlm.nih.gov/28417882/",
        publication: {
          kind: "journal",
          href: "https://doi.org/10.1016/j.jhep.2016.12.003",
        },
        summary:
          "La insuficiencia hepática aguda combina coagulopatía y encefalopatía de aparición rápida, habitualmente sin hepatopatía crónica previa. Se busca la causa mientras se vigilan edema cerebral, hipoglucemia y fracaso multiorgánico.",
        keyPoint:
          "La evaluación temprana por un centro de trasplante debe avanzar en paralelo al estudio etiológico. Distingue este síndrome del ACLF.",
      },
      {
        title: "Pancreatitis aguda",
        source: "IAP 2025",
        url: "https://pubmed.ncbi.nlm.nih.gov/40651900/",
        publication: {
          kind: "journal",
          href: "https://doi.org/10.1016/j.pan.2025.04.020",
        },
        summary:
          "La gravedad se relaciona con la persistencia del fallo orgánico. El manejo incluye reevaluación de fluidos, analgesia, nutrición digestiva según tolerancia y detección de complicaciones locales.",
        keyPoint:
          "La necrosis pancreática puede ser estéril. Sospechar infección cambia la indicación de antibióticos y la planificación del drenaje escalonado.",
      },
      {
        title: "Isquemia mesentérica aguda",
        source: "WSES 2022",
        url: "https://pubmed.ncbi.nlm.nih.gov/36261857/",
        publication: {
          kind: "open",
          href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9580452/",
        },
        summary:
          "La isquemia mesentérica puede ser arterial, venosa o no oclusiva por hipoperfusión. La angio-TC urgente orienta el mecanismo y la necesidad de revascularización o exploración quirúrgica.",
        keyPoint:
          "Un lactato normal al inicio no excluye isquemia intestinal. La aparición de peritonismo sugiere lesión avanzada.",
      },
    ],
  },
  {
    name: "Endocrinología, metabolismo y nutrición",
    topics: "61–62, 75–76",
    entries: [
      {
        title: "Cetoacidosis diabética y estado hiperosmolar",
        source: "Consenso internacional 2024",
        url: "https://pubmed.ncbi.nlm.nih.gov/38907161/",
        publication: {
          kind: "open",
          href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11343900/",
        },
        summary:
          "La cetoacidosis combina cetosis y acidosis metabólica en contexto de diabetes o hiperglucemia. En el estado hiperosmolar predominan deshidratación e hiperosmolalidad. Se monitorizan líquidos, potasio, glucosa y respuesta metabólica.",
        keyPoint:
          "Puede existir cetoacidosis con glucemia poco elevada, especialmente con inhibidores de SGLT2. La normalización de glucosa no equivale a resolución de la cetosis.",
      },
      {
        title: "Insuficiencia suprarrenal primaria y crisis adrenal",
        source: "Endocrine Society 2016",
        url: "https://www.endocrine.org/clinical-practice-guidelines/primary-adrenal-insufficiency",
        publication: {
          kind: "open",
          href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4880116/",
        },
        summary:
          "La crisis adrenal puede presentarse con hipotensión, síntomas digestivos, hiponatremia e hipoglucemia. La sospecha grave exige tratamiento inmediato con glucocorticoide parenteral y reposición de volumen sin esperar confirmación.",
        keyPoint:
          "En insuficiencia primaria, el déficit de aldosterona favorece hiperpotasemia. La secreción mineralocorticoide suele conservarse en la forma central.",
      },
      {
        title: "Nutrición enteral y parenteral en UCI",
        source: "ESPEN 2023",
        url: "https://lms.espen.org/files/ESPEN-Guidelines/ESPEN_practical_and_partially_revised_guideline_Clinical_nutrition_in_the_intensive_care_unit.pdf",
        publication: { kind: "pdf" },
        summary:
          "La estrategia nutricional se adapta a la fase de enfermedad, estabilidad circulatoria y función digestiva. Se favorece la vía enteral si es viable y se progresa evitando sobrealimentación precoz.",
        keyPoint:
          "Distingue iniciar nutrición de alcanzar el objetivo completo. Considera el aporte energético de otras fuentes y el riesgo de realimentación.",
      },
    ],
  },
  {
    name: "Hematología, transfusión y oncología",
    topics: "67–69, 93",
    entries: [
      {
        title: "Transfusión de hematíes",
        source: "AABB 2023",
        url: "https://pubmed.ncbi.nlm.nih.gov/37824153/",
        publication: {
          kind: "journal",
          href: "https://doi.org/10.1001/jama.2023.12914",
        },
        summary:
          "AABB compara estrategias transfusionales en pacientes hospitalizados. En la mayoría de adultos hemodinámicamente estables favorece una estrategia restrictiva, integrada con síntomas, comorbilidad y contexto.",
        keyPoint:
          "Los umbrales de pacientes estables no se extrapolan automáticamente a hemorragia activa grave o isquemia miocárdica aguda.",
      },
      {
        title: "Trombocitopenia inducida por heparina",
        source: "ASH",
        url: "https://www.hematology.org/resources/clinical-practice-guidelines/venous-thromboembolism-guidelines/heparin-induced-thrombocytopenia",
        publication: {
          kind: "open",
          href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6258919/",
        },
        summary:
          "La trombocitopenia inmune inducida por heparina es protrombótica. La puntuación 4T estima probabilidad previa según descenso plaquetario, cronología, trombosis y causas alternativas, y orienta las pruebas posteriores.",
        keyPoint:
          "Interpreta el descenso relativo desde el máximo de plaquetas. Un recuento todavía dentro del intervalo normal puede ocultar una caída significativa.",
      },
      {
        title: "Sepsis neutropénica en pacientes con cáncer",
        source: "NICE CG151",
        url: "https://www.nice.org.uk/guidance/cg151/resources/neutropenic-sepsis-prevention-and-management-in-people-with-cancer-pdf-35109626262469",
        publication: {
          kind: "web",
          href: "https://www.nice.org.uk/guidance/cg151/chapter/Recommendations",
        },
        summary:
          "En un paciente bajo tratamiento antineoplásico, el deterioro clínico puede indicar sepsis neutropénica incluso con signos inflamatorios discretos. La valoración y el antibiótico empírico urgente avanzan junto a los cultivos.",
        keyPoint:
          "La clasificación de riesgo posterior orienta el lugar de tratamiento. La espera del recuento de neutrófilos no debe demorar la asistencia urgente.",
      },
    ],
  },
  {
    name: "Toxicología y antídotos",
    topics: "86, 91",
    entries: [
      {
        title: "Intoxicaciones graves, antídotos y reanimación",
        source: "Actualización AHA 2023",
        url: "https://professional.heart.org/en/science-news/2023-american-heart-association-focused-update-on-the-management-of-patients-with-cardiac-arrest/",
        publication: {
          kind: "journal",
          href: "https://www.ahajournals.org/doi/10.1161/CIR.0000000000001161",
        },
        summary:
          "La reanimación en intoxicaciones combina soporte vital y medidas dirigidas al mecanismo del tóxico. El ECG, el patrón hemodinámico y los antecedentes ayudan a seleccionar antídotos y soporte avanzado.",
        keyPoint:
          "Distingue depresión respiratoria por opioides de parada ya establecida. En la parada se mantienen las prioridades de RCP y ventilación.",
      },
      {
        title: "Depuración extracorpórea por tóxico",
        source: "Recomendaciones EXTRIP",
        url: "https://www.extrip-workgroup.org/recommendations",
        publication: { kind: "portal" },
        summary:
          "EXTRIP publica recomendaciones por sustancia sobre cuándo iniciar y suspender depuración extracorpórea y qué técnica elegir. Integra gravedad, cinética, función renal y disponibilidad de antídoto.",
        keyPoint:
          "La capacidad de un filtro para extraer un tóxico y la indicación clínica de depurarlo son cuestiones distintas.",
      },
    ],
  },
  {
    name: "Emergencias obstétricas",
    topics: "95",
    entries: [
      {
        title: "Hipertensión gestacional, preeclampsia, eclampsia y HELLP",
        source: "NICE NG133",
        url: "https://www.nice.org.uk/guidance/ng133/resources/hypertension-in-pregnancy-diagnosis-and-management-pdf-66141717671365",
        publication: {
          kind: "web",
          href: "https://www.nice.org.uk/guidance/ng133/chapter/Recommendations",
        },
        summary:
          "La preeclampsia puede diagnosticarse por hipertensión de nueva aparición con afectación orgánica aunque falte proteinuria. Se vigilan síntomas neurológicos, plaquetas, función hepática y renal y bienestar fetal.",
        keyPoint:
          "El sulfato de magnesio se emplea para prevenir o tratar convulsiones en situaciones indicadas. El control de la hipertensión grave requiere tratamiento específico.",
      },
      {
        title: "Hemorragia posparto",
        source: "OMS 2025",
        url: "https://www.who.int/publications/i/item/9789240115637/",
        publication: { kind: "portal" },
        summary:
          "La guía integra prevención, medición objetiva de pérdidas y respuesta coordinada ante sangrado posparto. La reanimación y el tratamiento inicial se realizan mientras se identifica el origen de la hemorragia.",
        keyPoint:
          "Las cuatro T ordenan el diagnóstico diferencial en tono uterino, trauma, tejido retenido y trombina o alteración de la coagulación.",
      },
    ],
  },
  {
    name: "Bioética, final de vida y familias",
    topics: "23–24, 101, 103–104",
    entries: [
      {
        title:
          "Adecuación del esfuerzo terapéutico y limitación del soporte vital (LET)",
        source: "SEMICYUC",
        url: "https://pubmed.ncbi.nlm.nih.gov/31472947/",
        publication: {
          kind: "journal",
          href: "https://doi.org/10.1016/j.medin.2019.07.006",
        },
        summary:
          "La adecuación del soporte vital pondera pronóstico, proporcionalidad, preferencias y objetivos del paciente. La deliberación se comparte, se documenta y se acompaña de un plan de confort.",
        keyPoint:
          "No iniciar o retirar una medida desproporcionada mantiene intacta la obligación de aliviar sufrimiento y acompañar.",
      },
      {
        title: "Cuidados paliativos y final de vida en UCI",
        source: "ESICM 2024",
        url: "https://pubmed.ncbi.nlm.nih.gov/39361081/",
        publication: {
          kind: "open",
          href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11541285/",
        },
        summary:
          "La atención paliativa puede integrarse durante el tratamiento intensivo. Incluye evaluación del dolor, disnea y angustia, revisión de objetivos y apoyo a familiares y profesionales.",
        keyPoint:
          "Cuando el pronóstico es incierto, una prueba terapéutica limitada en el tiempo requiere acordar objetivos y momento de reevaluación.",
      },
      {
        title: "Comunicación y atención centrada en la familia",
        source: "SCCM 2024",
        url: "https://www.sccm.org/clinical-resources/guidelines/guidelines/guidelines-on-family-centered-care-for-adult-icus-2024",
        publication: {
          kind: "open",
          href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13537439/",
        },
        summary:
          "La atención centrada en la familia facilita presencia, participación adaptada, reuniones estructuradas y apoyo emocional. El equipo debe identificar quién representa al paciente y cómo prefiere recibir información.",
        keyPoint:
          "Distingue comunicar información, comprender los valores del paciente y compartir decisiones. Comprobar la comprensión forma parte de la entrevista.",
      },
    ],
  },
  {
    name: "Organización sanitaria, calidad y seguridad",
    topics: "11–18, 96–98, 100, 105",
    entries: [
      {
        title: "Estructura y funciones del SAS",
        source: "Junta de Andalucía",
        url: "https://www.sspa.juntadeandalucia.es/servicioandaluzdesalud/el-sas/el-servicio-andaluz-de-salud",
        publication: { kind: "es" },
        summary:
          "El SAS organiza y gestiona la prestación sanitaria pública andaluza a través de centros, servicios y recursos asistenciales. Su estructura conecta atención primaria, hospitalaria y dispositivos de gestión territorial.",
        keyPoint:
          "Distingue las funciones de planificación y dirección de la Consejería de las funciones de gestión y asistencia del SAS.",
      },
      {
        title: "Legislación sanitaria y autonomía del paciente",
        source: "Código del BOE",
        url: "https://www.boe.es/biblioteca_juridica/codigos/codigo.php?id=88&lang=es&modo=1&tipo=L",
        publication: { kind: "es" },
        summary:
          "El código reúne normas sanitarias. Para autonomía del paciente, la Ley 41/2002 regula información, consentimiento, representación, intimidad y documentación clínica.",
        keyPoint:
          "El consentimiento es verbal por regla general. La ley exige forma escrita en supuestos como cirugía y procedimientos invasivos, y prevé excepciones específicas.",
      },
      {
        title: "Indicadores de calidad del enfermo crítico",
        source: "SEMICYUC",
        url: "https://semicyuc.org/indicadores-de-calidad/",
        publication: { kind: "es" },
        summary:
          "Los indicadores permiten evaluar estructura, procesos y resultados mediante definiciones reproducibles. Cada ficha concreta qué se mide, población incluida, periodo, fuente y estándar de comparación.",
        keyPoint:
          "Antes de comparar UCI, comprueba denominadores, exclusiones y diferencias en gravedad. Un indicador de proceso mide cumplimiento y uno de resultado mide efectos.",
      },
      {
        title: "Seguridad del paciente en Andalucía",
        source: "Estrategia del SSPA",
        url: "https://www.juntadeandalucia.es/export/drupaljda/EstrategiaISeguridadPaciente_v5.pdf",
        publication: { kind: "es" },
        summary:
          "La estrategia andaluza promueve identificación de riesgos, prácticas seguras, participación del paciente y aprendizaje a partir de incidentes. La revisión de causas busca barreras que eviten recurrencias.",
        keyPoint:
          "Diferencia incidente sin daño y evento adverso. La notificación voluntaria ayuda a detectar problemas, pero por sí sola no determina su incidencia real.",
      },
    ],
  },
  {
    name: "Investigación y medicina basada en la evidencia",
    topics: "19–22, 25, 102",
    entries: [
      {
        title: "Elaboración y evaluación de guías, metodología GRADE",
        source: "GuíaSalud",
        url: "https://portal.guiasalud.es/metodologia/?_sft_tipo-mat-metod=manuales",
        publication: { kind: "es" },
        summary:
          "GuíaSalud organiza el desarrollo de guías desde la pregunta clínica y la búsqueda sistemática hasta la formulación de recomendaciones. GRADE valora la certeza por desenlace y considera beneficios, daños, preferencias y recursos.",
        keyPoint:
          "La certeza de la evidencia y la fuerza de la recomendación son conceptos distintos. Una decisión puede ser condicional pese a disponer de estudios sólidos.",
      },
      {
        title: "Diseño y comunicación de estudios, CONSORT y STROBE",
        source: "EQUATOR",
        url: "https://equator-network.org/library/",
        publication: { kind: "portal" },
        summary:
          "EQUATOR agrupa listas para comunicar estudios de forma transparente. CONSORT corresponde a ensayos aleatorizados, STROBE a estudios observacionales y PRISMA a revisiones sistemáticas.",
        keyPoint:
          "Selecciona la lista según el diseño. Informar todos sus elementos facilita la lectura crítica, pero no garantiza por sí solo un riesgo de sesgo bajo.",
      },
    ],
  },
];
