import type { BlogCategory } from '../store/uiSlice';

export interface BlogItemPoint {
  title: string;
  description: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: Exclude<BlogCategory, 'Todos'>;
  readTime: string;
  image: string;
  excerpt: string;
  outro?: string;
  points: BlogItemPoint[];
}

export const COMPANY_INFO = {
  name: 'GestiMedical',
  legalName: 'Gestión de Medicamentos GESTIMEDICAL S.A.S.',
  nit: '900.644.246-3',
  slogan: 'Autorizado hoy, entregado hoy',
  addressMadelena: 'Calle 62 Bis Sur # 68a - 38, Piso 1 - Madelena, Bogotá D.C.',
  addressPrincipal: 'Transversal 33 N° 59 B 57 Sur, Piso 1 - Bogotá D.C.',
  email: 'gerencia@gestimedical.com',
  phoneLandline: '601 7163742',
  phoneMobile: '312 784 6215',
  whatsappRaw: '573127846215',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61551427767196',
  instagramUrl: 'https://www.instagram.com/gestimedical/',
  googleMapsOpenUrl:
    'https://www.google.com/maps/search/?api=1&query=Calle+62+Bis+Sur+%23+68a-38+Madelena+Bogota+Colombia',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Cl.%2062%20Bis%20Sur%20%2368a-38,%20Bogot%C3%A1,%20Colombia&t=&z=14&ie=UTF8&iwloc=&output=embed',
};

export const IMPACT_STATS = [
  {
    id: 'meds',
    value: 11546,
    suffix: '+',
    label: 'Medicamentos Entregados',
    description: 'Con trazabilidad completa y conservación óptima',
  },
  {
    id: 'clients',
    value: 3852,
    suffix: '+',
    label: 'Clientes Atendidos',
    description: 'Pacientes acompañados con calidez humana',
  },
  {
    id: 'experts',
    value: 12,
    suffix: '',
    label: 'Expertos Disponibles',
    description: 'Talento farmacéutico y logístico especializado',
  },
  {
    id: 'cities',
    value: 24,
    suffix: '',
    label: 'Ciudades en Colombia',
    description: 'Cobertura nacional ágil y oportuna',
  },
];

export const CLIENT_LOGOS = [
  {
    name: 'Seguros Bolívar',
    logo: '/images/clients/seguros-bolivar.png',
    tag: 'Aliado Asegurador',
  },
  {
    name: 'Seguros Alfa',
    logo: '/images/clients/seguros-alfa.png',
    tag: 'Aliado en Salud y Vida',
  },
  {
    name: 'Aurora Seguros de Vida',
    logo: '/images/clients/aurora.png',
    tag: 'Cobertura Especializada',
  },
];

export const INSTAGRAM_REELS = [
  {
    id: 'reel-1',
    title: 'Atención cercana y dispensación confiable',
    subtitle: 'Conoce cómo acompañamos cada fórmula médica paso a paso.',
    image: '/images/reels/reel-1.png',
    url: 'https://www.instagram.com/reel/DQ6pcDOD8Sy/',
    badge: 'Reel Destacado',
  },
  {
    id: 'reel-2',
    title: 'Tu salud merece lo mejor',
    subtitle: 'Entregamos tranquilidad para ti y tus seres queridos.',
    image: '/images/reels/reel-2.png',
    url: 'https://www.instagram.com/reel/DRPu-JpD3vh/',
    badge: 'Bienestar Integral',
  },
  {
    id: 'reel-3',
    title: 'Equipo humano GestiMedical',
    subtitle: 'Profesionales comprometidos con tu tratamiento a tiempo.',
    image: '/images/reels/reel-3.png',
    url: 'https://www.instagram.com/reel/DT0vRmCCLrL/',
    badge: 'Nuestro Equipo',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'mama-canguro',
    slug: 'mama-canguro',
    title: 'Mamá Canguro: Guía de contacto piel con piel',
    category: 'Maternidad y Bebés',
    readTime: '4 min de lectura',
    image: '/images/blog/mama-canguro.png',
    excerpt:
      'Descubre cómo el método canguro fortalece el vínculo afectivo, regula la temperatura del recién nacido y favorece su desarrollo emocional.',
    outro:
      'Recuerda que cada bebé es único, y lo que funciona para uno puede no funcionar para otro. Adaptarte a las necesidades específicas de tu bebé y confiar en tus instintos como madre son aspectos clave en la crianza.',
    points: [
      {
        title: 'Establece un Vínculo Fuerte',
        description:
          'Aprovecha el contacto piel con piel para fortalecer el vínculo emocional con tu bebé. Esto ayuda de forma directa en su desarrollo emocional y social.',
      },
      {
        title: 'Método Canguro para Recién Nacidos',
        description:
          'Practica el método canguro llevando al bebé en contacto directo con tu piel, preferiblemente en el pecho, ayudando a regular su temperatura y promover el sueño.',
      },
      {
        title: 'Sigue las Señales del Bebé',
        description:
          'Observa las señales de tu bebé. Al estar cerca podrás responder rápidamente a sus necesidades, ya sea hambre, sueño o confort.',
      },
      {
        title: 'Amamantamiento a Demanda',
        description:
          'Si estás amamantando, sigue el principio de alimentar a demanda. El contacto cercano facilita la lactancia materna y promueve la conexión entre madre e hijo.',
      },
      {
        title: 'Usa Portabebés Adecuados',
        description:
          'Investiga y elige portabebés seguros y ergonómicos. Asegúrate de que el bebé esté correctamente colocado para evitar problemas de espalda o cadera.',
      },
      {
        title: 'Crea un Entorno Cómodo',
        description:
          'Asegúrate de que tanto tú como tu bebé estén cómodos durante el tiempo juntos. Usa almohadas de apoyo si es necesario y mantén una temperatura agradable.',
      },
      {
        title: 'Tiempo de Descanso para Mamá',
        description:
          'Aunque el método canguro es muy beneficioso, también es fundamental que la madre tenga tiempo para descansar y cuidar de sí misma. Pide ayuda cuando sea necesario.',
      },
      {
        title: 'Practica la Paciencia',
        description:
          'Algunos bebés necesitan más tiempo que otros para adaptarse a este método. Ten paciencia y sigue ofreciendo ese contacto cercano gradualmente.',
      },
      {
        title: 'Habla con Profesionales de la Salud',
        description:
          'Consulta con tu pediatra o profesional de la salud para asegurarte de que el método sea ideal para tu bebé, especialmente si hubo complicaciones en el parto.',
      },
      {
        title: 'Socialización con Otros Padres',
        description:
          'Busca grupos de apoyo de padres que practiquen el método canguro. Compartir experiencias y consejos prácticos resulta sumamente enriquecedor.',
      },
    ],
  },
  {
    id: 'mitos-menstruacion',
    slug: 'mitos-sobre-la-menstruacion',
    title: '10 Mitos sobre la Menstruación desmentidos por la ciencia',
    category: 'Salud Femenina',
    readTime: '5 min de lectura',
    image: '/images/blog/menstruacion.png',
    excerpt:
      'La menstruación ha estado rodeada de creencias erróneas en diversas culturas. Aclaramos con evidencia médica los 10 mitos más frecuentes.',
    outro:
      'Es esencial abordar estos mitos para eliminar la desinformación y promover una comprensión más precisa, libre de estigmas y saludable sobre la menstruación.',
    points: [
      {
        title: 'Mito 1: No debes bañarte durante la menstruación',
        description:
          'Falso. Este mito sugiere que bañarse puede causar problemas de salud, cuando en realidad la higiene diaria y el baño son completamente seguros y saludables.',
      },
      {
        title: 'Mito 2: No puedes hacer ejercicio durante el período',
        description:
          'Aunque algunas mujeres experimentan molestias, realizar ejercicio moderado es beneficioso, libera endorfinas y ayuda a aliviar los cólicos.',
      },
      {
        title: 'Mito 3: Es imposible quedar embarazada durante la menstruación',
        description:
          'Aunque es menos probable, sí es posible concebir durante la menstruación dependiendo de la duración del ciclo menstrual y la ovulación temprana.',
      },
      {
        title: 'Mito 4: Afecta siempre de forma negativa el rendimiento deportivo',
        description:
          'No existe evidencia sólida de que afecte negativamente a todas las atletas. Cada organismo responde distinto a las fases hormonales.',
      },
      {
        title: 'Mito 5: La menstruación es sucia o impura',
        description:
          'Este mito ha estigmatizado históricamente a las mujeres. La menstruación es una función fisiológica natural y saludable.',
      },
      {
        title: 'Mito 6: Las mujeres no deben cocinar durante su período',
        description:
          'No existe absolutamente ninguna base científica ni sanitaria para restringir actividades cotidianas o culinarias.',
      },
      {
        title: 'Mito 7: La sincronización menstrual obligatoria',
        description:
          'La investigación científica moderna no respalda de manera consistente que convivir sincronice automáticamente los ciclos menstruales.',
      },
      {
        title: 'Mito 8: Los baños de asiento detienen la menstruación',
        description:
          'No hay evidencia que respalde esta afirmación; el ciclo menstrual sigue su curso fisiológico natural.',
      },
      {
        title: 'Mito 9: El dolor menstrual severo es normal y no puede aliviarse',
        description:
          'Si bien cierto malestar leve es común, el dolor incapacitante no es normal y debe valorarse médicamente con opciones terapéuticas adecuadas.',
      },
      {
        title: 'Mito 10: No se puede donar sangre durante la menstruación',
        description:
          'Siempre que tus niveles de hemoglobina estén en rango óptimo y te sientas bien, puedes consultar los criterios del banco de sangre sin estigma.',
      },
    ],
  },
  {
    id: 'beneficios-hablarle-bebe',
    slug: 'beneficios-de-hablarle-a-tu-bebe',
    title: '10 Beneficios de hablarle a tu bebé desde temprana edad',
    category: 'Maternidad y Bebés',
    readTime: '4 min de lectura',
    image: '/images/blog/hablarle-bebe.png',
    excerpt:
      'Tu voz es fuente de seguridad, conexión neuronal y aprendizaje. Conoce cómo la comunicación temprana impulsa su desarrollo cognitivo y emocional.',
    outro:
      'Hablarle a tu bebé, incluso cuando aún no pueda responder con palabras, construye la base de habilidades comunicativas, cognitivas y afectivas para toda su vida.',
    points: [
      {
        title: '1. Desarrollo del Lenguaje',
        description:
          'La exposición temprana al habla estimula el reconocimiento de sonidos, sílabas y estructuras lingüísticas fundamentales.',
      },
      {
        title: '2. Vínculo Afectivo Profundo',
        description:
          'Tu voz se convierte en fuente primaria de seguridad, calma y consuelo emocional para el bebé.',
      },
      {
        title: '3. Estimulación Cognitiva',
        description:
          'A medida que escuchan palabras y frases, se fortalecen conexiones neuronales clave para el pensamiento y la comprensión.',
      },
      {
        title: '4. Desarrollo Auditivo',
        description:
          'Les ayuda a distinguir diferentes tonos, ritmos y patrones de voz esenciales para la percepción auditiva.',
      },
      {
        title: '5. Aprendizaje Social y Emocional',
        description:
          'Aprenden sobre turnos de interacción social, tonos emocionales, gestos y expresiones faciales.',
      },
      {
        title: '6. Ampliación del Vocabulario',
        description:
          'Sienta las bases para el lenguaje receptivo y expresivo mucho antes de pronunciar sus primeras palabras.',
      },
      {
        title: '7. Preparación para la Lectura',
        description:
          'Los bebés que escuchan vocabulario variado desarrollan mejores habilidades lectoras en la infancia.',
      },
      {
        title: '8. Estímulo Sensorial',
        description:
          'Desarrolla la capacidad de procesar e integrar información auditiva con el entorno visual.',
      },
      {
        title: '9. Mejora del Desarrollo Motor',
        description:
          'Hablarle durante el juego diario motiva movimientos de orientación, alcance e interacción activa.',
      },
      {
        title: '10. Fomento de la Autoestima',
        description:
          'Sentirse escuchado y atendido con cariño nutre su bienestar emocional desde los primeros meses.',
      },
    ],
  },
  {
    id: 'datos-curiosos-cuerpo',
    slug: 'datos-curiosos-del-cuerpo-humano',
    title: '12 Datos curiosos y sorprendentes del cuerpo humano',
    category: 'Bienestar y Ciencia',
    readTime: '4 min de lectura',
    image: '/images/blog/datos-curiosos.png',
    excerpt:
      'Desde vasos sanguíneos que darían la vuelta al mundo hasta impulsos nerviosos a 160 km/h: explora la fascinante biología humana.',
    outro:
      'La biología humana es extraordinaria. Cuidar tus hábitos diarios protege cada uno de estos sistemas vitales.',
    points: [
      {
        title: 'Longitud de los Vasos Sanguíneos',
        description:
          'Si colocaras todos los vasos sanguíneos de tu cuerpo en línea recta, darían la vuelta al mundo más de dos veces.',
      },
      {
        title: 'Renovación Constante de la Piel',
        description:
          'La piel es el órgano más grande del cuerpo humano y se renueva de manera continua a lo largo de toda tu vida.',
      },
      {
        title: 'Longitud del Intestino Delgado',
        description:
          'Desempeña un rol esencial en la absorción de nutrientes y alcanza alrededor de 6 metros de longitud en promedio.',
      },
      {
        title: 'Billones de Células',
        description:
          'El organismo humano está compuesto por decenas de billones de células trabajando en perfecta sincronía.',
      },
      {
        title: 'Huesos al Nacer vs. Adultez',
        description:
          'Los bebés nacen con cerca de 270 huesos; varios se fusionan durante el crecimiento hasta llegar a 206 en el adulto.',
      },
      {
        title: 'Velocidad de un Estornudo',
        description:
          'Puede alcanzar cerca de 160 km/h, razón por la cual cubrir nariz y boca evita la propagación de microorganismos.',
      },
      {
        title: 'Latidos del Corazón',
        description:
          'El corazón humano late aproximadamente 100,000 veces cada día para oxigenar cada tejido.',
      },
      {
        title: 'Mito del Cabello y las Uñas',
        description:
          'No continúan creciendo tras fallecer; es la deshidratación y retracción de la piel lo que genera esa apariencia.',
      },
      {
        title: 'Velocidad del Impulso Nervioso',
        description:
          'Las fibras nerviosas mielinizadas transmiten señales eléctricas a velocidades superiores a 160 km/h.',
      },
      {
        title: 'Energía del Cerebro',
        description:
          'Aunque representa solo el 2% del peso corporal, consume cerca del 20% del oxígeno y la energía total del cuerpo.',
      },
      {
        title: 'Estabilidad del Tejido Adiposo',
        description:
          'El número de células adiposas tiende a estabilizarse tras la adolescencia, variando principalmente su volumen con dieta y actividad física.',
      },
      {
        title: 'Percepción del Color',
        description:
          'El ojo humano sano es capaz de distinguir hasta 10 millones de matices cromáticos diferentes.',
      },
    ],
  },
  {
    id: 'consejos-recien-nacidos',
    slug: 'consejos-para-bebes-recien-nacidos',
    title: '12 Consejos esenciales para cuidar a tu bebé recién nacido',
    category: 'Maternidad y Bebés',
    readTime: '5 min de lectura',
    image: '/images/blog/recien-nacidos.png',
    excerpt:
      'Una guía práctica sobre alimentación, sueño seguro, higiene suave, control pediátrico y bienestar para padres primerizos.',
    outro:
      'Presta atención a las señales de tu bebé y no dudes en apoyarte siempre en tu pediatra de confianza.',
    points: [
      {
        title: 'Alimentación Responsiva',
        description:
          'Establece una rutina flexible guiada por el pediatra, ya sea mediante lactancia materna exclusiva o fórmula indicada.',
      },
      {
        title: 'Cambios de Pañal Frecuentes',
        description:
          'Limpia suavemente con productos libres de fragancias irritantes para proteger su delicada barrera cutánea.',
      },
      {
        title: 'Ambiente de Sueño Tranquilo',
        description:
          'Fomenta iluminación tenue por la noche para ayudarle progresivamente a diferenciar el día de la noche.',
      },
      {
        title: 'Temperatura Adecuada',
        description:
          'Viste al bebé con capas cómodas acorde al clima, evitando tanto el enfriamiento como el sobrecalentamiento.',
      },
      {
        title: 'Tiempo Boca Abajo Supervisado',
        description:
          'Cuando esté despierto y bajo supervisión directa, colócalo brevemente boca abajo para fortalecer cuello y espalda.',
      },
      {
        title: 'Interacción y Canto',
        description:
          'Háblale, cántale y ofrece estímulos suaves que nutran su desarrollo sensorial y afectivo.',
      },
      {
        title: 'Controles Pediátricos Puntuales',
        description:
          'Asiste cumplidamente al esquema de valoración de crecimiento, desarrollo y vacunación.',
      },
      {
        title: 'Descanso Materno',
        description:
          'Aprovecha las siestas del bebé para recuperar energía y priorizar tu recuperación posparto.',
      },
      {
        title: 'Sueño Seguro',
        description:
          'Acuesta siempre al bebé boca arriba sobre un colchón firme, libre de almohadas, cobijas sueltas o peluches.',
      },
      {
        title: 'Señales de Hambre y Saciedad',
        description:
          'Aprende a reconocer gestos tempranos de apetito y respeta cuando muestre saciedad.',
      },
      {
        title: 'Baño Suave',
        description:
          'Dos o tres baños tibios y breves por semana con limpiadores syndet suaves suelen ser suficientes al inicio.',
      },
      {
        title: 'Red de Apoyo Emocional',
        description:
          'Habla abiertamente de cómo te sientes y apóyate en tu familia y equipo de salud.',
      },
    ],
  },
  {
    id: 'mitos-embarazo',
    slug: 'mitos-sobre-el-embarazo',
    title: '10 Mitos comunes sobre el embarazo frente a la evidencia médica',
    category: 'Salud Femenina',
    readTime: '5 min de lectura',
    image: '/images/blog/embarazo.png',
    excerpt:
      '¿Comer por dos? ¿La forma de la barriga revela el sexo del bebé? Aclaramos las dudas más frecuentes durante la gestación.',
    outro:
      'Basa cada decisión durante el embarazo en recomendaciones médicas respaldadas por tu obstetra.',
    points: [
      {
        title: 'Mito: El corazón del bebé late al mismo ritmo que el de la madre',
        description:
          'El corazón fetal tiene su propio ritmo independiente, habitualmente mucho más rápido que el de un adulto.',
      },
      {
        title: 'Mito: Está prohibido por completo cuidar o teñir el cabello',
        description:
          'La absorción cutánea suele ser mínima, aunque muchos especialistas sugieren esperar al segundo trimestre y usar opciones sin amoníaco.',
      },
      {
        title: 'Mito: No se puede hacer ejercicio en el embarazo',
        description:
          'El ejercicio moderado y supervisado mejora la circulación, el ánimo y la preparación física para el parto.',
      },
      {
        title: 'Mito: Debes comer exactamente por dos',
        description:
          'No se trata de duplicar calorías, sino de priorizar micronutrientes esenciales y una alimentación balanceada.',
      },
      {
        title: 'Mito: Tener acidez significa que el bebé nacerá con mucho cabello',
        description:
          'La acidez responde a cambios hormonales digestivos; la cantidad de cabello depende principalmente de la genética.',
      },
      {
        title: 'Mito: Debes alejarte de todas las mascotas',
        description:
          'Con buena higiene veterinaria y precauciones al limpiar areneros de gatos (para prevenir toxoplasmosis), convivir suele ser seguro.',
      },
      {
        title: 'Mito: Barriga alta es niña y barriga baja es niño',
        description:
          'La altura depende del tono muscular abdominal materno y la posición fetal, nunca del sexo del bebé.',
      },
      {
        title: 'Mito: Nunca se puede viajar en avión en el primer trimestre',
        description:
          'En embarazos sin factores de riesgo suele ser seguro, previa autorización de tu ginecobstetra.',
      },
      {
        title: 'Mito: Cualquier baño tibio está prohibido',
        description:
          'Lo que debe evitarse son saunas o inmersiones muy calientes que eleven la temperatura corporal central; las duchas tibias son seguras.',
      },
      {
        title: 'Mito: La forma del vientre confirma el sexo con certeza',
        description:
          'Solo la ecografía obstétrica o pruebas prenatales médicas permiten determinarlo con rigor.',
      },
    ],
  },
  {
    id: 'mitos-sexualidad',
    slug: 'mitos-sobre-la-sexualidad',
    title: 'Mitos frecuentes sobre la salud sexual y el bienestar afectivo',
    category: 'Bienestar y Ciencia',
    readTime: '3 min de lectura',
    image: '/images/blog/sexualidad.png',
    excerpt:
      'Abordamos con respeto, claridad y sustento clínico cuatro creencias extendidas sobre comunicación, etapas de vida e inclusión.',
    points: [
      {
        title: 'Comunicación vs. espontaneidad absoluta',
        description:
          'El diálogo abierto, la confianza y los acuerdos saludables enriquecen el bienestar afectivo y sexual.',
      },
      {
        title: 'Salud sexual en adultos mayores',
        description:
          'El afecto, la intimidad y el interés sexual continúan siendo parte valiosa de la calidad de vida en la adultez mayor.',
      },
      {
        title: 'El dolor no debe normalizarse',
        description:
          'Cada experiencia es distinta; ante molestias persistentes siempre es recomendable consultar orientación médica profesional.',
      },
      {
        title: 'Inclusión y bienestar integral',
        description:
          'Las personas con discapacidad tienen pleno derecho a una salud sexual informada, respetada y satisfactoria.',
      },
    ],
  },
  {
    id: 'enfermedades-neurologicas',
    slug: 'enfermedades-neurologicas-y-sintomas',
    title: 'Principales enfermedades neurológicas y señales de alerta temprana',
    category: 'Neurología',
    readTime: '5 min de lectura',
    image: '/images/blog/neurologicas.png',
    excerpt:
      'Conoce los síntomas característicos de patologías neurológicas frecuentes como migraña, Alzheimer, Parkinson, esclerosis múltiple y ACV.',
    outro:
      'Ante cualquiera de estos síntomas, acude oportunamente a valoración médica especializada para recibir diagnóstico preciso y acompañamiento farmacológico seguro.',
    points: [
      {
        title: 'Migraña',
        description:
          'Cefalea pulsátil moderada a intensa, frecuentemente acompañada de náuseas e hipersensibilidad a la luz o al sonido.',
      },
      {
        title: 'Enfermedad de Alzheimer',
        description:
          'Pérdida progresiva de memoria reciente, desorientación, dificultad en tareas cotidianas y cambios conductuales.',
      },
      {
        title: 'Enfermedad de Parkinson',
        description:
          'Temblor en reposo, rigidez muscular, lentitud de movimientos (bradicinesia) y alteraciones posturales.',
      },
      {
        title: 'Esclerosis Múltiple',
        description:
          'Fatiga marcada, alteraciones visuales, debilidad muscular, trastornos de equilibrio y coordinación.',
      },
      {
        title: 'Epilepsia',
        description:
          'Episodios recurrentes de actividad eléctrica cerebral anormal que pueden manifestarse con crisis motoras o ausencias.',
      },
      {
        title: 'Enfermedad de Huntington',
        description:
          'Trastorno hereditario caracterizado por movimientos involuntarios, cambios emocionales y deterioro cognitivo progresivo.',
      },
      {
        title: 'Accidente Cerebrovascular (ACV) — Urgencia vital',
        description:
          'Pérdida súbita de fuerza o sensibilidad en un lado del cuerpo, dificultad para hablar, alteración visual o cefalea súbita severa.',
      },
      {
        title: 'Esclerosis Lateral Amiotrófica (ELA / Lou Gehrig)',
        description:
          'Debilidad muscular progresiva, fasciculaciones y compromiso gradual del habla y la deglución.',
      },
      {
        title: 'Trastorno del Espectro Autista (TEA)',
        description:
          'Condición del neurodesarrollo vinculada a formas particulares de comunicación social, procesamiento sensorial e intereses focalizados.',
      },
    ],
  },
];

export const POLICIES_SECTIONS = [
  {
    id: 'objetivo',
    number: '01',
    title: 'Objetivo',
    content: [
      'Asegurar la preservación y confidencialidad de la información de los usuarios, familiares, empleados, clientes y proveedores que GESTIMEDICAL S.A.S. recolecta con objeto de la prestación del servicio farmacéutico, de conformidad con lo establecido en la Ley 1581 de 2012 y el Decreto Reglamentario 1074 de 2015.',
      'Nuestra política de tratamiento de información define los criterios para recolectar, almacenar, usar y suprimir los datos personales, actuando con responsabilidad al recopilar información personal, proteger su privacidad y garantizar su confidencialidad conforme a la normatividad vigente.',
    ],
  },
  {
    id: 'alcance',
    number: '02',
    title: 'Alcance y Datos Tratados',
    content: [
      'Esta política aplica para toda la información personal registrada en las bases de datos de GESTIMEDICAL S.A.S., quien actúa en calidad de responsable del tratamiento de datos personales.',
    ],
    bullets: [
      'Nombres y apellidos del paciente',
      'Documento de identidad',
      'Edad y datos demográficos básicos',
      'Diagnóstico e información clínica asociada a la prescripción',
      'Números de teléfono celular y/o fijo',
      'Ciudad y dirección de residencia para entregas',
      'Direcciones de correo electrónico',
    ],
  },
  {
    id: 'responsable',
    number: '03',
    title: 'Identificación del Responsable',
    content: [
      'GESTIMEDICAL S.A.S. es responsable directo del tratamiento y protección de los datos obtenidos bajo los siguientes datos institucionales:',
    ],
    bullets: [
      'Razón Social: Gestión de Medicamentos GESTIMEDICAL S.A.S.',
      'NIT: 900.644.246-3',
      'Sede Principal: Transversal 33 N° 59 B 57 Sur (1 piso), Bogotá D.C.',
      'Sede Atención: Calle 62 Bis Sur # 68a - 38, Piso 1 - Madelena, Bogotá D.C.',
      'Correo Electrónico: gerencia@gestimedical.com',
      'Teléfono: (601) 716 3742 | 312 784 6215',
      'Sitio Web: www.gestimedical.com',
    ],
  },
  {
    id: 'metodologia-finalidad',
    number: '04',
    title: 'Metodología de Tratamiento y Finalidad',
    content: [
      'Al momento de establecer una relación comercial o asistencial con el paciente y/o usuario, este es ingresado en el sistema de información para desarrollar las siguientes finalidades:',
    ],
    bullets: [
      'Administrar los datos recibidos por la aseguradora con la finalidad de prestar el servicio.',
      'Realizar el registro y almacenamiento seguro de la información.',
      'Gestionar las autorizaciones de servicios ante las aseguradoras.',
      'Coordinar el alistamiento y despacho oportuno de medicamentos.',
      'Gestionar órdenes médicas y seguimiento farmacoterapéutico.',
      'Cumplir y adelantar programas de buenas prácticas de uso seguro de medicamentos.',
      'Mantener una comunicación eficiente relacionada con nuestros servicios.',
      'Realizar encuestas de satisfacción sobre las atenciones prestadas.',
      'Atender, gestionar y dar seguimiento a PQRS (Peticiones, Quejas, Reclamos, Sugerencias y Agradecimientos).',
      'Contactar a los pacientes por medios telefónicos, físicos o electrónicos (SMS, WhatsApp, correo) para asesoría en administración de medicamentos y acompañamiento integral.',
    ],
  },
  {
    id: 'autorizacion',
    number: '05',
    title: 'Autorización y Datos de Menores',
    content: [
      'Al recibir los datos personales remitidos por la aseguradora, se informa al paciente que con la recepción de la fórmula médica (incluidos canales digitales como WhatsApp) autoriza el tratamiento de dicha información exclusivamente para la dispensación efectiva de sus medicamentos.',
      'Tratamiento de datos de niños, niñas y adolescentes: GESTIMEDICAL S.A.S. recolecta datos de menores únicamente para fines administrativos, legales y la prestación oportuna del servicio de salud, garantizando siempre el interés superior y los derechos prevalentes de los menores.',
    ],
  },
  {
    id: 'usos',
    number: '06',
    title: 'Usos de la Información Retenida',
    content: [
      'El uso de la información está estrictamente restringido a actividades de carácter institucional, asistencial y administrativo orientadas a la dispensación de medicamentos, siempre bajo autorización previa de su titular o habilitación legal.',
    ],
  },
  {
    id: 'custodia',
    number: '07',
    title: 'Custodia y Almacenamiento',
    content: [
      'Toda información recolectada es almacenada de forma digital y electrónica en servidores institucionales ubicados en la sede principal (Transversal 33 # 59 B 57 Sur, Piso 1, Bogotá D.C.), bajo custodia técnica del área de sistemas y estrictas directrices administrativas de acceso restringido.',
    ],
  },
  {
    id: 'encargados',
    number: '08',
    title: 'Área Responsable y Encargados',
    content: [
      'El Departamento Administrativo y Comercial de GESTIMEDICAL S.A.S. actúa como área responsable de velar por el almacenamiento, custodia, integridad y seguridad de la información personal.',
    ],
  },
  {
    id: 'derechos',
    number: '09',
    title: 'Derechos de los Titulares (Ley 1581 de 2012)',
    content: [
      'De acuerdo con la legislación colombiana vigente, los titulares de los datos personales tienen derecho en todo momento a:',
    ],
    bullets: [
      'Acceder en forma gratuita a sus datos personales que hayan sido objeto de tratamiento.',
      'Conocer, actualizar y rectificar datos parciales, inexactos, incompletos o fraccionados.',
      'Solicitar prueba de la autorización otorgada al responsable del tratamiento (salvo excepciones del Art. 10 de la Ley 1581 de 2012).',
      'Ser informado, previa solicitud, respecto del uso que se le ha dado a sus datos personales.',
      'Presentar ante la Superintendencia de Industria y Comercio (SIC) quejas por infracciones a la ley.',
      'Revocar la autorización y/o solicitar la supresión del dato cuando no exista un deber legal o contractual que impida eliminarlo.',
    ],
  },
  {
    id: 'deberes',
    number: '10',
    title: 'Deberes de GESTIMEDICAL S.A.S.',
    content: [
      'Como responsable del tratamiento, nuestra organización asume el compromiso permanente de:',
    ],
    bullets: [
      'Atender oportunamente las consultas y reclamos presentados por los titulares.',
      'Actualizar, modificar, suprimir o revocar el tratamiento bajo solicitud formal procedente.',
      'Velar por la seguridad, veracidad, confidencialidad y acceso restringido de los registros.',
      'Ofrecer canales de comunicación dedicados para el ejercicio del Habeas Data.',
      'Mantener controles de seguridad informática y física alineados con la Ley 1581 de 2012.',
    ],
  },
];
