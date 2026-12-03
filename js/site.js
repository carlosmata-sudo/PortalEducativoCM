/*
 * Portal Educativo Historia
 * Registro central de temas, páginas y glosario.
 *
 * Para añadir un tema nuevo:
 *   1. Crea su carpeta (por ejemplo, "salud/").
 *   2. Agrega una entrada en SITE.topics con sus páginas.
 *   3. El menú, el footer, la portada, el buscador y el glosario se actualizan solos.
 */

window.SITE = {
  name: "Portal Educativo Historia",
  shortName: "Portal Historia",
  tagline: "Historia clara, fuentes verificadas",
  description:
    "Un portal para entender procesos históricos con información breve, contextualizada y verificada.",
  author: "Carlos Eduardo Mata Jáquez",
  authorRole: "5.º de Historia",
  updated: "2 de diciembre de 2026",
  updatedISO: "2026-12-02",

  topics: [
    {
      id: "historia",
      name: "Historia",
      title: "China: del imperio a la actualidad",
      dir: "historia/",
      color: "#8a2f2b",
      colorSoft: "#f7e9e5",
      colorDark: "#5e1f1c",
      icon: "scroll",
      description:
        "De las dinastías imperiales a la China contemporánea: revolución, socialismo, reformas y actualidad.",
      longDescription:
        "Un recorrido por la China imperial, la revolución de 1949, la construcción del socialismo, el Gran Salto Adelante, la Revolución Cultural, las reformas que transformaron el país desde 1978 y los desafíos de la China actual.",
      image: "img/revol.banner.jpg",
      imageAlt:
        "Cartel de propaganda chino con Mao Zedong, banderas rojas y una multitud.",
      pages: [
        {
          id: "dinastias",
          title: "China durante las dinastías",
          navTitle: "Dinastías",
          file: "dinastias.html",
          description:
            "Cómo funcionaba la China imperial: el Mandato del Cielo, la sociedad, la economía y la caída de los Qing.",
          readingTime: "8 min",
          level: "Básico",
          image: "img/dinastia.jpg",
          imageAlt:
            "Ilustración de la arquitectura imperial china y la Ciudad Prohibida.",
          keywords: [
            "dinastía",
            "dinastías",
            "Qing",
            "Ming",
            "Han",
            "Qin",
            "Tang",
            "Mandato del Cielo",
            "emperador",
            "confucianismo",
            "Puyi",
            "Xinhai",
            "imperio",
            "China imperial",
            "vida cotidiana",
            "campesinos",
            "mandarines",
            "pies de loto",
            "coleta manchú",
            "Guerras del Opio",
          ],
        },
        {
          id: "mao",
          title: "Mao Tse Tung y la Revolución China",
          navTitle: "Mao Tse Tung",
          file: "mao.html",
          description:
            "Quién fue Mao Zedong, cómo llegó al poder y qué transformaciones impulsó en China.",
          readingTime: "10 min",
          level: "Intermedio",
          image: "img/mao-inicio.jpg",
          imageAlt: "Retrato de Mao Zedong.",
          keywords: [
            "Mao",
            "Mao Zedong",
            "Mao Tse Tung",
            "Larga Marcha",
            "Partido Comunista",
            "Gran Salto Adelante",
            "Revolución Cultural",
            "comunismo",
            "maoísmo",
            "reforma agraria",
            "Deng Xiaoping",
            "Libro Rojo",
            "Cien Flores",
            "colectivización",
          ],
        },
        {
          id: "revolucion",
          title: "La Revolución China",
          navTitle: "La Revolución",
          file: "revolucion.html",
          description:
            "La guerra civil entre nacionalistas y comunistas, la invasión japonesa, los cambios del territorio y el nacimiento de la República Popular China.",
          readingTime: "12 min",
          level: "Intermedio",
          image: "img/comunvsnac.jpg",
          imageAlt:
            "Ilustración de Mao Zedong y Chiang Kai-shek ante las banderas de la Unión Soviética y de la República de China.",
          keywords: [
            "guerra civil",
            "Kuomintang",
            "Chiang Kai-shek",
            "Partido Comunista",
            "1949",
            "Tiananmén",
            "Taiwán",
            "Larga Marcha",
            "invasión japonesa",
            "Segunda Guerra Mundial",
            "Liaoshen",
            "Huaihai",
            "Pingjin",
            "República Popular China",
            "Señores de la Guerra",
            "Sun Yat-sen",
          ],
        },
        {
          id: "republica",
          title: "La República Popular China",
          navTitle: "La República Popular",
          file: "republica.html",
          description:
            "Cómo se construyó el Estado socialista, qué fueron las reformas de Deng Xiaoping y cómo cambió China desde 1949.",
          readingTime: "12 min",
          level: "Intermedio",
          image: "img/banderachina4.jpg",
          imageAlt:
            "Bandera de la República Popular China: una estrella grande y cuatro pequeñas sobre fondo rojo.",
          keywords: [
            "República Popular China",
            "1949",
            "reformas",
            "Deng Xiaoping",
            "apertura",
            "economía socialista de mercado",
            "zonas económicas especiales",
            "Primer Plan Quinquenal",
            "colectivización",
            "comunas",
            "hukou",
            "danwei",
            "cuatro modernizaciones",
            "Hong Kong",
            "Macao",
            "OMC",
            "socialismo",
            "China contemporánea",
            "bandera",
            "bandera nacional",
            "bandera del Partido",
            "símbolos del Estado",
          ],
        },
        {
          id: "gran-salto",
          title: "El Gran Salto Adelante",
          navTitle: "Gran Salto Adelante",
          file: "gran-salto.html",
          description:
            "La campaña de industrialización acelerada y colectivización agrícola que terminó en una hambruna masiva (1958–1961).",
          readingTime: "10 min",
          level: "Intermedio",
          image: "img/banner-revol.jpg",
          imageAlt:
            "Cartel de propaganda con Mao Zedong saludando a una multitud con banderas rojas.",
          keywords: [
            "Gran Salto Adelante",
            "comuna popular",
            "hambruna",
            "Peng Dehuai",
            "Lushan",
            "acero",
            "colectivización",
            "plan quinquenal",
            "Mao",
            "1958",
            "1961",
            "movilización de masas",
            "producción agrícola",
          ],
        },
        {
          id: "revolucion-cultural",
          title: "La Revolución Cultural",
          navTitle: "Revolución Cultural",
          file: "revolucion-cultural.html",
          description:
            "Movilización de masas, guardias rojos y purgas políticas, con el caso de Liu Shaoqi como ejemplo central (1966–1976).",
          readingTime: "12 min",
          level: "Avanzado",
          image: "img/revol-cult2.jpg",
          imageAlt:
            "Cartel de propaganda de la Revolución Cultural con jóvenes guardias rojos sosteniendo el Libro Rojo de Mao.",
          keywords: [
            "Revolución Cultural",
            "Guardias Rojos",
            "Liu Shaoqi",
            "Lin Biao",
            "Banda de los Cuatro",
            "culto a la personalidad",
            "Libro Rojo",
            "Mao",
            "1966",
            "1976",
            "purga",
            "Wang Guangmei",
            "Jiang Qing",
            "rehabilitación",
            "violencia política",
          ],
        },
        {
          id: "actualidad",
          title: "China en la actualidad",
          navTitle: "China actual",
          file: "actualidad.html",
          description:
            "Cómo China pasó de la planificación maoísta a ser una potencia comercial y qué tensiones definen su modelo económico actual.",
          readingTime: "14 min",
          level: "Avanzado",
          image: "img/china-act1.jpg",
          imageAlt:
            "Delegados reunidos en un congreso del Partido Comunista de China bajo el emblema de la hoz y el martillo.",
          keywords: [
            "China actual",
            "reforma y apertura",
            "Deng Xiaoping",
            "Xi Jinping",
            "OMC",
            "economía socialista de mercado",
            "empresas estatales",
            "sector privado",
            "sector no estatal",
            "exportaciones",
            "PIB",
            "mercantilización",
            "doble circulación",
            "guerra comercial",
            "desigualdad",
            "envejecimiento",
            "censura",
            "capitalismo de Estado",
            "Cato",
            "James Dorn",
          ],
        },
        {
          id: "quiz-final",
          title: "Quiz final: historia de China",
          navTitle: "Quiz final",
          file: "quiz-final.html",
          description:
            "Quince preguntas de opción múltiple para repasar los siete temas, de las dinastías imperiales a la China actual.",
          readingTime: "6 min",
          level: "Repaso",
          image: "img/china-act4.jpg",
          imageAlt:
            "Espectáculo de masas con el emblema del Partido Comunista de China y miles de participantes vestidos de rojo.",
          keywords: [
            "quiz",
            "preguntas",
            "repaso",
            "evaluación",
            "calificación",
            "dinastías",
            "Mandato del Cielo",
            "Revolución China",
            "Mao Zedong",
            "República Popular China",
            "Gran Salto Adelante",
            "Revolución Cultural",
            "China actual",
            "OMC",
            "empresas estatales",
            "Deng Xiaoping",
            "Xi Jinping",
            "doble circulación",
          ],
        },
      ],
    },
  ],

  global: [
    {
      id: "inicio",
      title: "Inicio",
      file: "index.html",
      description: "Portada del portal.",
    },
    {
      id: "glosario",
      title: "Glosario",
      file: "glosario.html",
      description:
        "Términos clave de historia explicados en una frase, con enlaces a las páginas donde aparecen.",
    },
    {
      id: "buscar",
      title: "Buscar",
      file: "buscar.html",
      description: "Buscador global del portal.",
    },
    {
      id: "acerca",
      title: "Acerca del portal",
      file: "acerca.html",
      description:
        "Qué es este portal, cómo se organiza y cómo se revisan sus contenidos.",
    },
  ],

  glossary: [
    {
      id: "dinastia",
      term: "Dinastía",
      definition:
        "Forma de organización política en la que el poder supremo se transmite dentro de una misma familia durante varias generaciones. En China, cada dinastía marcó una época con sus propias leyes, cultura y estructura social.",
      page: "dinastias",
    },
    {
      id: "mandato-del-cielo",
      term: "Mandato del Cielo",
      definition:
        "Idea política china que legitimaba al emperador como gobernante elegido por el Cielo. Si el orden y la prosperidad se perdían, se interpretaba que el mandato había sido retirado.",
      page: "dinastias",
    },
    {
      id: "hijo-del-cielo",
      term: "Hijo del Cielo",
      definition:
        "Título del emperador de China. Expresaba su papel como intermediario entre el Cielo y el mundo terrenal.",
      page: "dinastias",
    },
    {
      id: "confucianismo",
      term: "Confucianismo",
      definition:
        "Tradición filosófica y moral basada en las ideas de Confucio. Orden, jerarquía, respeto y piedad filial fueron principios centrales de la sociedad imperial china.",
      page: "dinastias",
    },
    {
      id: "taoismo",
      term: "Taoísmo",
      definition:
        "Tradición religiosa y filosófica china que busca la armonía con el Tao, el orden natural del universo. Influyó en la medicina tradicional y en la vida espiritual.",
      page: "dinastias",
    },
    {
      id: "budismo",
      term: "Budismo",
      definition:
        "Religión originada en la India que se expandió por China. Sus ideas sobre el karma, el sufrimiento y la vida después de la muerte se integraron en la cultura china.",
      page: "dinastias",
    },
    {
      id: "mandarin",
      term: "Mandarín",
      definition:
        "Funcionario letrado del imperio chino. Accedía al cargo tras aprobar exámenes imperiales sobre literatura y filosofía clásica, y administraba el territorio en nombre del emperador.",
      page: "dinastias",
    },
    {
      id: "campesinado",
      term: "Campesinado",
      definition:
        "Conjunto de personas que trabajan la tierra. En la China imperial fue la mayoría de la población y sostuvo con su trabajo e impuestos al Estado y a las élites.",
      page: "dinastias",
    },
    {
      id: "terrateniente",
      term: "Terrateniente",
      definition:
        "Persona que posee grandes extensiones de tierra y las arrienda o explota con trabajo ajeno. En la China imperial concentraba buena parte de la riqueza agraria.",
      page: "dinastias",
    },
    {
      id: "feudalismo",
      term: "Feudalismo",
      definition:
        "Sistema social y económico basado en la posesión de la tierra y en relaciones de dependencia entre quienes la trabajan y quienes la controlan. Se usa con cautela para describir la China imperial, que tuvo formas propias.",
      page: "dinastias",
    },
    {
      id: "kuomintang",
      term: "Kuomintang (KMT)",
      definition:
        "Partido Nacionalista Chino, fundado en 1912 y reorganizado en 1919. Gobernó China continental hasta 1949 y luego se estableció en Taiwán.",
      page: "revolucion",
    },
    {
      id: "partido-comunista-chino",
      term: "Partido Comunista Chino (PCCh)",
      definition:
        "Partido fundado en 1921. Bajo el liderazgo de Mao Zedong ganó la guerra civil y gobierna China desde la fundación de la República Popular China en 1949.",
      page: "revolucion",
    },
    {
      id: "maoismo",
      term: "Maoísmo",
      definition:
        "Adaptación del marxismo-leninismo a las condiciones de China. Su rasgo distintivo fue considerar al campesinado, y no solo al proletariado urbano, como fuerza central de la revolución.",
      page: "mao",
    },
    {
      id: "larga-marcha",
      term: "Larga Marcha",
      definition:
        "Retirada militar del Ejército Rojo chino entre 1934 y 1935. Recorrió unos 9,600 kilómetros y permitió a los comunistas sobrevivir y reconstruir sus fuerzas.",
      page: "mao",
    },
    {
      id: "guerra-civil-china",
      term: "Guerra Civil China",
      definition:
        "Conflicto entre el Kuomintang y el Partido Comunista Chino. Comenzó en 1927, se interrumpió por la invasión japonesa y se reanudó en 1946 hasta la victoria comunista de 1949.",
      page: "revolucion",
    },
    {
      id: "republica-popular-china",
      term: "República Popular China",
      definition:
        "Estado proclamado por Mao Zedong el 1 de octubre de 1949 en la Plaza de Tiananmén, Pekín. Es el nombre oficial de China continental desde entonces.",
      page: "republica",
    },
    {
      id: "republica-de-china",
      term: "República de China",
      definition:
        "Nombre del Estado fundado en 1912 tras la caída del imperio Qing. Tras la guerra civil, el gobierno nacionalista se trasladó a Taiwán y mantuvo ese nombre.",
      page: "revolucion",
    },
    {
      id: "senores-de-la-guerra",
      term: "Señores de la Guerra",
      definition:
        "Caudillos militares que controlaron distintas regiones de China entre 1916 y 1928, con ejércitos propios e impuestos arbitrarios, tras la fragmentación del poder central.",
      page: "revolucion",
    },
    {
      id: "segunda-guerra-sino-japonesa",
      term: "Segunda Guerra Sino-Japonesa",
      definition:
        "Invasión japonesa a gran escala de China entre 1937 y 1945. Se integró en la Segunda Guerra Mundial y obligó a nacionalistas y comunistas a formar un frente común temporal.",
      page: "revolucion",
    },
    {
      id: "reforma-agraria",
      term: "Reforma agraria",
      definition:
        "Política de redistribución de tierras. En la China comunista se aplicó entre 1950 y 1952: se confiscaron tierras a terratenientes y se repartieron entre campesinos.",
      page: "republica",
    },
    {
      id: "gran-salto-adelante",
      term: "Gran Salto Adelante",
      definition:
        "Campaña de industrialización acelerada y colectivización agrícola impulsada por Mao entre 1958 y 1961. Buscaba superar rápidamente a las potencias industriales, pero provocó una grave crisis alimentaria.",
      page: "gran-salto",
    },
    {
      id: "revolucion-cultural",
      term: "Revolución Cultural",
      definition:
        "Campaña política y social lanzada por Mao en 1966 y prolongada hasta 1976. Movilizó a jóvenes contra las élites y la tradición, y generó persecuciones, violencia e interrupciones educativas.",
      page: "revolucion-cultural",
    },
    {
      id: "colectivizacion",
      term: "Colectivización",
      definition:
        "Proceso por el cual la propiedad privada de la tierra y de los medios de producción se transforma en propiedad colectiva. En China se impulsó especialmente desde 1955.",
      page: "republica",
    },
    {
      id: "comuna-popular",
      term: "Comuna popular",
      definition:
        "Unidad administrativa y agrícola creada durante el Gran Salto Adelante. Agrupaba varias aldeas y concentraba la producción, el trabajo y buena parte de la vida social.",
      page: "gran-salto",
    },
    {
      id: "tratados-desiguales",
      term: "Tratados desiguales",
      definition:
        "Acuerdos impuestos a China por potencias extranjeras durante el siglo XIX y principios del XX. Incluyeron indemnizaciones, apertura de puertos y cesión de territorios.",
      page: "dinastias",
    },
    {
      id: "guerras-del-opio",
      term: "Guerras del Opio",
      definition:
        "Dos conflictos entre China y potencias occidentales (1839-1842 y 1856-1860). La derrota china abrió el país al comercio exterior y debilitó al imperio Qing.",
      page: "dinastias",
    },
    {
      id: "revolucion-de-xinhai",
      term: "Revolución de Xinhai",
      definition:
        "Levantamiento iniciado en 1911 que puso fin a la dinastía Qing. En 1912 se proclamó la República de China y abdicó el último emperador, Puyi.",
      page: "dinastias",
    },
    {
      id: "taiwan",
      term: "Taiwán",
      definition:
        "Isla frente a la costa sureste de China. Tras la guerra civil, el gobierno nacionalista de Chiang Kai-shek se estableció allí en 1949 y mantuvo el nombre de República de China.",
      page: "revolucion",
    },
    {
      id: "guerra-fria",
      term: "Guerra Fría",
      definition:
        "Rivalidad política, económica y militar entre Estados Unidos y la Unión Soviética tras la Segunda Guerra Mundial. La Revolución China redefinió el equilibrio de poder en Asia.",
      page: "revolucion",
    },
    {
      id: "deng-xiaoping",
      term: "Deng Xiaoping",
      definition:
        "Dirigente comunista chino que impulsó las reformas económicas desde 1978. Abrió China al comercio y a la inversión extranjera sin abandonar el control del Partido Comunista.",
      page: "republica",
    },
    {
      id: "pinyin",
      term: "Pinyin",
      definition:
        "Sistema oficial de transcripción del chino mandarín al alfabeto latino, adoptado en China en 1958. Por eso se escribe Mao Zedong y no Mao Tse Tung.",
      page: "mao",
    },
    {
      id: "semifeudal",
      term: "Semifeudal",
      definition:
        "Término usado por el Partido Comunista Chino para describir la sociedad china anterior a 1949: combinaba estructuras agrarias tradicionales con dependencia de potencias extranjeras.",
      page: "revolucion",
    },
    {
      id: "liu-shaoqi",
      term: "Liu Shaoqi",
      definition:
        "Dirigente comunista chino (1898–1969) y jefe de Estado de la República Popular China. Fue señalado como «seguidor del camino capitalista» durante la Revolución Cultural, expulsado del Partido en 1968 y rehabilitado póstumamente en 1980.",
      page: "revolucion-cultural",
    },
    {
      id: "guardias-rojos",
      term: "Guardias Rojos",
      definition:
        "Organizaciones de estudiantes y jóvenes movilizadas por Mao al inicio de la Revolución Cultural. Atacaron a profesores, funcionarios y «cuatro viejos», y participaron en mítines y purgas.",
      page: "revolucion-cultural",
    },
    {
      id: "lin-biao",
      term: "Lin Biao",
      definition:
        "Mariscal y ministro de Defensa chino, impulsor del culto a Mao y designado su sucesor en 1969. Murió en 1971 al estrellarse el avión en el que intentaba huir tras un supuesto intento de golpe.",
      page: "revolucion-cultural",
    },
    {
      id: "banda-de-los-cuatro",
      term: "Banda de los Cuatro",
      definition:
        "Grupo radical formado por Jiang Qing, Zhang Chunqiao, Yao Wenyuan y Wang Hongwen. Fue arrestado en octubre de 1976, poco después de la muerte de Mao, y juzgado en 1980–1981.",
      page: "revolucion-cultural",
    },
    {
      id: "jiang-qing",
      term: "Jiang Qing",
      definition:
        "Actriz y política china, esposa de Mao Zedong. Dirigió el Grupo Central de la Revolución Cultural y fue una de las figuras más poderosas del radicalismo hasta su arresto en 1976.",
      page: "revolucion-cultural",
    },
    {
      id: "wang-guangmei",
      term: "Wang Guangmei",
      definition:
        "Esposa de Liu Shaoqi. Fue humillada en mítines de la Revolución Cultural, arrestada y encarcelada durante doce años; quedó libre en 1978 y participó en la rehabilitación de su esposo.",
      page: "revolucion-cultural",
    },
    {
      id: "culto-a-la-personalidad",
      term: "Culto a la personalidad",
      definition:
        "Exaltación pública y acrítica de un líder. Durante la Revolución Cultural, la imagen de Mao se difundió en carteles, canciones, insignias y el Libro Rojo, hasta presentarlo como guía infalible.",
      page: "revolucion-cultural",
    },
    {
      id: "libro-rojo",
      term: "Libro Rojo",
      definition:
        "Recopilación de citas de Mao Zedong, editada por Lin Biao y distribuida desde 1964. Se convirtió en un objeto simbólico de la Revolución Cultural y en lectura obligatoria para muchos jóvenes.",
      page: "revolucion-cultural",
    },
    {
      id: "gran-timonel",
      term: "Gran Timonel",
      definition:
        "Uno de los títulos honoríficos con los que se exaltó a Mao Zedong, junto a «gran líder» y «gran maestro». Resumía la idea de que el país debía seguirlo sin discusión.",
      page: "revolucion-cultural",
    },
    {
      id: "cien-flores",
      term: "Campaña de las Cien Flores",
      definition:
        "Apertura breve impulsada por Mao en 1956–1957 para que intelectuales y científicos criticaran al Partido. Las críticas fueron seguidas por la campaña antiderechista y por la persecución de quienes habían hablado.",
      page: "republica",
    },
    {
      id: "plan-quinquenal",
      term: "Plan Quinquenal",
      definition:
        "Instrumento de planificación económica que fija metas para cinco años. El Primer Plan Quinquenal chino (1953–1957) siguió el modelo soviético y priorizó la industria pesada.",
      page: "republica",
    },
    {
      id: "reforma-y-apertura",
      term: "Reforma y apertura",
      definition:
        "Conjunto de políticas económicas impulsadas por Deng Xiaoping desde 1978: responsabilidad familiar en el campo, apertura a la inversión extranjera, zonas económicas especiales y mayor espacio al mercado.",
      page: "republica",
    },
    {
      id: "zonas-economicas-especiales",
      term: "Zonas Económicas Especiales",
      definition:
        "Áreas costeras abiertas a la inversión y al comercio exterior desde los años ochenta, como Shenzhen, Zhuhai, Shantou y Xiamen. Sirvieron de laboratorio para las reformas económicas chinas.",
      page: "republica",
    },
    {
      id: "economia-socialista-de-mercado",
      term: "Economía socialista de mercado",
      definition:
        "Modelo adoptado en China en la década de 1990: mantiene la propiedad estatal en sectores estratégicos y el control político del Partido, pero permite mercados, empresas privadas e inversión extranjera.",
      page: "republica",
    },
    {
      id: "cuatro-modernizaciones",
      term: "Cuatro modernizaciones",
      definition:
        "Objetivo formulado por Zhou Enlai en 1964 y retomado por Deng Xiaoping: modernizar la agricultura, la industria, la ciencia y la tecnología, y la defensa nacional.",
      page: "republica",
    },
    {
      id: "hambruna-del-gran-salto",
      term: "Hambruna del Gran Salto",
      definition:
        "Crisis alimentaria de 1959–1961 provocada por la combinación de malas cosechas, metas de producción irreales, requisas excesivas y fallos de gestión. Causó decenas de millones de muertes.",
      page: "gran-salto",
    },
    {
      id: "peng-dehuai",
      term: "Peng Dehuai",
      definition:
        "Mariscal y ministro de Defensa chino. En 1959 criticó el Gran Salto Adelante en la reunión de Lushan y fue destituido; más tarde sufrió persecución durante la Revolución Cultural.",
      page: "gran-salto",
    },
    {
      id: "hukou",
      term: "Hukou",
      definition:
        "Sistema chino de registro de residencia que vincula a cada persona con su lugar de origen y con el acceso a servicios. Se reforzó en los años cincuenta para controlar la migración rural.",
      page: "republica",
    },
    {
      id: "danwei",
      term: "Danwei",
      definition:
        "Unidad de trabajo o de pertenencia en la China urbana socialista. Además del empleo, podía administrar vivienda, atención médica y permisos, y servía como mecanismo de control social.",
      page: "republica",
    },
    {
      id: "socialismo-con-caracteristicas-chinas",
      term: "Socialismo con características chinas",
      definition:
        "Fórmula oficial que combina la dirección del Partido Comunista y la propiedad pública estratégica con mercados, inversión privada y apertura exterior. Justifica el modelo económico chino desde las reformas.",
      page: "republica",
    },
    {
      id: "xi-jinping",
      term: "Xi Jinping",
      definition:
        "Secretario general del Partido Comunista Chino desde 2012 y presidente de la República Popular desde 2013. Ha concentrado poder y ha reforzado el papel del Estado y del Partido en la economía.",
      page: "actualidad",
    },
    {
      id: "ingreso-omc",
      term: "Ingreso en la OMC",
      definition:
        "Entrada de China en la Organización Mundial del Comercio el 11 de diciembre de 2001, tras años de negociación. Impulsó la reducción de aranceles y la integración del país en las cadenas globales de suministro.",
      page: "actualidad",
    },
    {
      id: "empresas-estatales",
      term: "Empresas estatales",
      definition:
        "Empresas propiedad del Estado o controladas por él. En China siguen siendo centrales en energía, finanzas, telecomunicaciones y transporte; su peso en la producción industrial cayó del 77,6 % en 1978 al 20 % en 2016.",
      page: "actualidad",
    },
    {
      id: "sector-no-estatal",
      term: "Sector no estatal",
      definition:
        "Conjunto de empresas privadas, colectivas, mixtas y extranjeras que no pertenecen directamente al Estado. Fue el sector más dinámico del crecimiento chino desde 1978.",
      page: "actualidad",
    },
    {
      id: "indice-mercantilizacion",
      term: "Índice de mercantilización",
      definition:
        "Indicador del National Economic Research Institute que mide el avance relativo de las provincias chinas hacia una economía de mercado en una escala de 0 a 10. Pasó de 3,78 en 1997 a 8,19 en 2019.",
      page: "actualidad",
    },
    {
      id: "relacion-comercio-pib",
      term: "Relación comercio-PIB",
      definition:
        "Suma de exportaciones e importaciones dividida por el PIB. Mide el peso del comercio exterior en una economía; en China subió de 9,65 % en 1978 a un máximo de 64,48 % en 2006.",
      page: "actualidad",
    },
    {
      id: "doble-circulacion",
      term: "Doble circulación",
      definition:
        "Estrategia anunciada en 2020 que busca impulsar la demanda interna como motor principal de la economía sin renunciar al comercio y la inversión exteriores.",
      page: "actualidad",
    },
    {
      id: "guerra-comercial",
      term: "Guerra comercial",
      definition:
        "Conflicto de aranceles y restricciones comerciales entre Estados Unidos y China iniciado en 2018. Se amplió después a la tecnología, los semiconductores y el control de inversiones.",
      page: "actualidad",
    },
  ],
};
