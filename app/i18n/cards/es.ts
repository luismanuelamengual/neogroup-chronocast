import { CardTranslation } from '@/app/i18n/cards'

/** The Spanish texts of every card, by id (docs/PLAN.md, section 7.6). */
export const CARDS_ES: Record<string, CardTranslation> = {
  'abyssal-glutton': {
    name: 'Glotón del Abismo',
    text: 'Cuando muere cualquier otro aliado: gana +1 de ataque y +1 de vida. Su habilidad se paga con energía (⚡).',
    flavor: 'Siempre tiene hambre. Siempre.',
    ability: { name: 'Devorar', text: 'Destruye un aliado enemigo cuyo costo sea menor que la mitad de su ataque.' }
  },
  'acolyte-of-spirits': {
    name: 'Acólito de los Espíritus',
    text: 'Al entrar: los otros aliados ganan +1 de vida por cada aliado en la pila (hasta +6).'
  },
  'acolyte-of-the-senate': {
    name: 'Acólito del Senado',
    text: 'Al entrar: gana +1 de ataque y +1 de vida por cada otro Oráculo propio. Al empezar cada fase: los otros Oráculos se curan 2.'
  },
  'ada-copperwick': {
    name: 'Ada Copperwick',
    text: 'Plano Maestro (4): pone en juego un artefacto del mazo a elección, sin pagar su costo, y mezcla el mazo. Cuando entra otro aliado propio, gana +1 de ataque.',
    flavor: 'La magia es ingeniería que nadie explicó todavía.',
    ability: {
      name: 'Plano Maestro',
      text: 'Pone en juego un artefacto del mazo a elección, sin pagar su costo, y mezcla el mazo.'
    }
  },
  'adas-blueprint-vault': {
    name: 'Bóveda de Planos de Ada',
    text: 'Al empezar cada fase: los artefactos con usos ganan 1 uso. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Planos', text: 'Roba el primer artefacto del mazo.' }
  },
  'adas-strike': {
    name: 'Golpe de Ada',
    text: 'Hace 3 de daño a un slot enemigo por cada artefacto propio.',
    flavor: 'Medido dos veces, golpeado una.'
  },
  'adrenal-pump': {
    name: 'Bomba de Adrenalina',
    text: 'Se adjunta a un aliado propio: gana +2 de ataque. Cuando muere, el héroe gana 2 de energía.'
  },
  'aegis-of-rage': {
    name: 'Égida de la Ira',
    text: 'Los aliados se curan 2 por cada aliado enemigo. Instantánea.',
    flavor: 'Cuanto más furioso el golpe, más fuerte el escudo.'
  },
  'aegis-of-the-first-fire': {
    name: 'Égida del Primer Fuego',
    text: 'El arma gana +3 de durabilidad.',
    flavor: 'El primer fuego todavía protege a sus hijos.'
  },
  'airship-of-brass': {
    name: 'Dirigible de Latón',
    text: 'Al empezar cada fase: las otras Aeronaves se curan 2.'
  },
  'alchemist-of-the-clocktower': {
    name: 'Alquimista de la Torre del Reloj',
    text: 'Al entrar: hace 1 de daño al héroe enemigo por cada Inventor propio.'
  },
  'aldrics-beacon': {
    name: 'Faro de Aldric',
    text: 'Al empezar cada fase: los Magos se curan 2 y ganan +1 de ataque. (3 usos)'
  },
  'altar-of-lost-time': {
    name: 'Altar del Tiempo Perdido',
    text: 'Todo daño que reciben las Aeronaves es 2 menor. Su habilidad se paga con energía (⚡).',
    flavor: 'Ofrendas a horas que nunca existieron.',
    ability: { name: 'Hangar', text: 'Roba la primera Aeronave del mazo.' }
  },
  'altar-of-pistons': {
    name: 'Altar de Pistones',
    text: 'Al empezar cada fase: si hay 3 artefactos propios o más, el héroe gana 2 de energía.',
    flavor: 'Ofrendas de aceite al dios de las máquinas.'
  },
  'altar-of-the-hawk': {
    name: 'Altar del Halcón',
    text: 'Al empezar cada fase: el héroe gana 1 de energía.',
    flavor: 'Las plumas que se dejan acá nunca se pierden.'
  },
  'altar-of-the-shieldwall': {
    name: 'Altar del Muro de Escudos',
    text: 'Cuando el ataque de un aliado enemigo golpea al héroe propio: ese aliado recibe 3 de daño. (3 usos)'
  },
  'altar-of-the-sun-temple': {
    name: 'Altar del Templo del Sol',
    text: 'Al empezar cada fase: hace 2 de daño de luz al héroe enemigo. (4 usos)',
    ability: { name: 'Luz Solar', text: 'El héroe propio se cura 4.' }
  },
  'amber-eyed-blessing': {
    name: 'Bendición de Ojos de Ámbar',
    text: 'Los aliados ganan +2 de vida.',
    flavor: 'Los viejos espíritus miran con ojos de ámbar.'
  },
  'amber-eyed-wolf-pup': {
    name: 'Lobezno de Ojos de Ámbar',
    text: 'Al entrar: un aliado enemigo al azar queda como Presa.',
    flavor: 'Sus ojos brillan antes que sus dientes.'
  },
  'ancestral-sap': {
    name: 'Savia Ancestral',
    text: 'Un aliado propio gana +10 de vida.',
    flavor: 'Los árboles más viejos todavía comparten.'
  },
  'apex-netrunner': {
    name: 'Netrunner Suprema',
    text: 'Al entrar: roba 3 cartas.',
    flavor: 'Para cuando la ves, ya tiene tus archivos.'
  },
  'arcane-familiar': { name: 'Familiar Arcano', flavor: 'Un amigo hecho de pura luz de estrellas.' },
  'arcane-mine': {
    name: 'Mina Arcana',
    text: 'Cuando se invoca un aliado enemigo: le hace 3 de daño arcano y lo congela.',
    flavor: 'Pisá suave. Leé las runas. Tarde.'
  },
  'arcane-runecarver': {
    name: 'Tallarrunas Arcano',
    text: 'Al empezar cada fase: hace 1 de daño arcano, más el poder mágico, a un aliado enemigo al azar. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Runa', text: 'Hace 3 de daño de arcano a un slot enemigo.' }
  },
  'archmage-of-the-final-hour': {
    name: 'Archimaga de la Hora Final',
    text: 'Al entrar: hace 4 de daño de arcano a cada aliado enemigo y roba una carta.',
    flavor: 'Leyó todos los hechizos jamás escritos. Esta noche escribe el último.'
  },
  'archmages-staff': {
    name: 'Bastón del Archimago',
    text: 'Poder mágico +2. Al equiparlo: roba el primer hechizo del mazo.'
  },
  'argos-the-silver-hound': {
    name: 'Argos, el Sabueso Plateado',
    text: 'Al entrar: el arma gana +1 de ataque y +1 de durabilidad.'
  },
  'armored-dune-worm': {
    name: 'Gusano Acorazado de las Dunas',
    text: 'Al entrar: destruye una trampa del rival.',
    flavor: 'Las lanzas se doblan en sus anillos.'
  },
  'armored-fortune-teller': {
    name: 'Adivina Acorazada',
    text: 'Después de recibir daño: hace 1 de daño a un aliado enemigo al azar.',
    flavor: 'Leyó el futuro y se compró una armadura.'
  },
  'armored-fury': {
    name: 'Furia Acorazada',
    text: 'Un aliado propio gana +3 de ataque y +4 de vida. Instantánea.',
    flavor: 'Furia, ahora blindada.'
  },
  'armored-mace': {
    name: 'Maza Acorazada',
    text: 'Con Panoplia, los ataques del héroe con ella aturden al aliado que golpean.',
    flavor: 'Sutil, no es.'
  },
  'armored-sabotage': {
    name: 'Sabotaje Acorazado',
    text: 'Destruye un arma, una armadura o un adjunto enemigo, a elección. Rápida.',
    flavor: 'Toda armadura tiene una correa floja.'
  },
  'armored-tower-shield': {
    name: 'Escudo Torre Acorazado',
    text: 'Todo daño que reciben los aliados con Protector es 1 menor.',
    flavor: 'Un muro que se puede llevar.'
  },
  'ash-covered-stonethrower': {
    name: 'Lanzapiedras Cubierto de Ceniza',
    text: 'Al empezar cada fase: hace 2 de daño de tierra a cada aliado enemigo que sea Presa.',
    flavor: 'El volcán le enseñó a lanzar.'
  },
  'ash-terror': {
    name: 'Bestia de Ceniza',
    text: 'Al entrar: hace 4 de daño de fuego a cada otro aliado, también a los propios.',
    flavor: 'Nace gritando, y todo lo que está cerca también.'
  },
  'ashen-hierophant': {
    name: 'Hierofante Ceniciento',
    text: 'Al morir: los Cultistas ganan +1 de ataque y +1 de vida. Al entrar: envenena al héroe enemigo (3).'
  },
  'ashen-pyromancer': {
    name: 'Piromante Ceniciento',
    text: 'Al entrar: quema a todos los aliados enemigos (2) y al héroe propio (2).'
  },
  'ashen-skeleton': {
    name: 'Esqueleto Ceniciento',
    text: 'Cuando entra otro No-muerto propio: gana +2 de ataque y +2 de vida. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Inspirar', text: 'Un aliado propio gana +1 de ataque y +2 de vida.' }
  },
  'ashen-stasis': {
    name: 'Estasis Cenicienta',
    text: 'Destruye a un aliado enemigo con 4 de vida o menos. Rápida.',
    flavor: 'Congelado en ceniza, como las ciudades antiguas.'
  },
  'astral-bolt': {
    name: 'Rayo Astral',
    text: 'Hace 6 de daño de arcano a un slot enemigo. Rápida.',
    flavor: 'Una estrella fugaz, con puntería.'
  },
  'astral-daze': { name: 'Aturdimiento Astral', text: 'Congela a todos los aliados enemigos con 5 de ataque o más.' },
  'astral-robe': {
    name: 'Túnica Astral',
    text: 'Al equiparla: devuelve a un aliado enemigo al azar a la mano de su dueño.',
    flavor: 'Tejida con el cielo nocturno, cosida con estrellas.'
  },
  'augmented-brute': {
    name: 'Bruto Aumentado',
    text: 'Sus ataques hacen 3 de daño más mientras está Mejorado.',
    ability: { name: 'Sobrecarga', text: 'Gana +3 de ataque en esta fase. Igual puede atacar en esta fase.' }
  },
  'augmented-thug': {
    name: 'Matón Aumentado',
    text: 'Al entrar: los otros Sicarios ganan Sigilo.',
    flavor: 'Más cromo que cerebro.'
  },
  'augur-of-the-laurel': {
    name: 'Augur del Laurel',
    text: 'Al empezar cada fase: los aliados a su lado se curan 2.',
    ability: { name: 'Augurio', text: 'El héroe propio se cura 4.' }
  },
  'axe-of-the-vanguard': {
    name: 'Hacha de la Vanguardia',
    text: 'Cuando el héroe ataca a un aliado con ella: cada aliado a su lado recibe 2 de daño.',
    flavor: 'La primera en golpear, la última en mellarse.'
  },
  'back-alley-clinic': {
    name: 'Clínica Clandestina',
    text: 'Roba el primer implante del mazo.'
  },
  'back-alley-ripper': {
    name: 'Destripador del Callejón',
    text: 'Al atacar a un aliado con un adjunto: destruye ese adjunto.'
  },
  'balloon-scout-of-pistons': {
    name: 'Globo Explorador de Pistones',
    text: 'Cuando entra otra Aeronave propia: gana +1 de ataque y +1 de vida. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Golpe', text: 'Hace 5 de daño a un slot enemigo.' }
  },
  'balloon-scout-of-the-foundry': {
    name: 'Globo Explorador de la Fundición',
    text: 'Al entrar: hace 7 de daño a un aliado enemigo al azar. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Golpe', text: 'Hace 8 de daño a un slot enemigo.' }
  },
  'banshee-of-grace': { name: 'Banshee del Pesar', text: 'Al morir: los aliados se curan 6.' },
  'banshee-of-light': {
    name: 'Banshee de las Cenizas',
    text: 'Cuando entra otro No-muerto propio: gana +1 de ataque y +1 de vida.'
  },
  'banshee-of-shadows': {
    name: 'Banshee de las Sombras',
    text: 'Al entrar: destierra las últimas 3 cartas de la pila de descarte enemiga.'
  },
  'banshee-of-the-last-hour': {
    name: 'Banshee de la Última Hora',
    text: 'Al entrar: hace 1 de daño de sombra al héroe enemigo por cada 3 cartas de la pila.'
  },
  'barrage-of-chrome': {
    name: 'Andanada de Cromo',
    text: 'Hace 3 de daño de rayo a un slot enemigo por cada aliado Mejorado propio.',
    flavor: 'Las balas cuestan plata. El cromo, más.'
  },
  'barrage-of-the-ambush': {
    name: 'Andanada de la Emboscada',
    text: 'Hace 6 de daño a un aliado enemigo y 3 a cada aliado a su lado.',
    flavor: 'Los propios árboles disparan.'
  },
  'barrage-of-the-comet': {
    name: 'Andanada del Cometa',
    text: 'Hace 5 de daño arcano a un slot enemigo, +2 si hay poder mágico.',
    flavor: 'Pedirle deseos a una estrella fugaz rara vez termina así.'
  },
  'barrage-of-the-hawk': {
    name: 'Andanada del Halcón',
    text: 'Hace 6 de daño de viento a un aliado enemigo. Rápida. Si muere, el héroe gana 1 de energía.',
    flavor: 'El halcón llama y las flechas lo siguen.'
  },
  'battle-scarred-disarm': {
    name: 'Desarme Curtido',
    text: 'La armadura enemiga pierde 2 de durabilidad y el héroe enemigo recibe 3 de daño. Rápida.'
  },
  'battle-scarred-helm': {
    name: 'Yelmo Curtido',
    text: 'Todo daño que recibe el héroe es 1 menor, pero los aliados reciben 1 más.',
    flavor: 'Cada abolladura es una historia que sobrevivió.'
  },
  'battle-scarred-sentinel': { name: 'Centinela Curtido', text: 'Cuando recibe daño: gana +2 de ataque.' },
  'battle-scarred-warplate': {
    name: 'Armadura de Guerra Curtida',
    text: 'Al equiparla: los aliados se curan 2.',
    flavor: 'Recuerda cada espada que fracasó.'
  },
  'beacon-of-mercy': {
    name: 'Faro de la Piedad',
    text: 'Cuando muere un aliado propio: los otros aliados se curan 3. (4 usos)'
  },
  'binding-of-flame': {
    name: 'Atadura de Llamas',
    text: 'Congela a un aliado enemigo y le hace 2 de daño de hielo.',
    flavor: 'Cadenas que queman mientras atan.'
  },
  'binding-of-lightning': {
    name: 'Atadura del Relámpago',
    text: 'Aturde a un aliado enemigo por dos fases. Rápida.',
    flavor: 'Cadenas que chispean y pican.'
  },
  'binding-of-ruin': {
    name: 'Atadura de la Ruina',
    text: 'Devuelve a un aliado propio a la mano. Rápida.',
    flavor: 'Cadenas forjadas con cosas rotas.'
  },
  'binding-of-the-legion': {
    name: 'Atadura de la Legión',
    text: 'Aturde a un aliado enemigo. Los Legionarios ganan +1 de ataque y +1 de vida. Rápida.',
    flavor: 'Los escudos se cierran. No hay salida.'
  },
  'binding-of-the-moon': {
    name: 'Atadura de la Luna',
    text: 'Aturde a todos los aliados enemigos congelados. Rápida.',
    flavor: 'La luz de luna es más suave que las cadenas, y más fuerte.'
  },
  'binding-of-the-pack': { name: 'Atadura de la Jauría', text: 'Congela a un aliado enemigo durante 3 fases.' },
  'blast-of-lightning': {
    name: 'Estallido del Relámpago',
    text: 'Hace 4 de daño de rayo a un aliado enemigo. Rápida.',
    flavor: 'El trueno llega un poco tarde.'
  },
  'blast-of-the-arcanum': {
    name: 'Estallido del Arcano',
    text: 'Hace 9 de daño arcano a un slot enemigo. Si el aliado de ahí está congelado, hace 18.',
    flavor: 'La biblioteca tenía una estricta regla de silencio.'
  },
  'blast-of-the-jungle': {
    name: 'Estallido de la Jungla',
    text: 'Hace 10 de daño de tierra a un slot enemigo, +2 por cada Fiera propia.'
  },
  'blast-of-thorns': {
    name: 'Estallido de Espinas',
    text: 'Hace 2 de daño a un slot enemigo por cada punto de durabilidad de la armadura (hasta 10).',
    flavor: 'El bosque devuelve los golpes.'
  },
  'blazing-daze': {
    name: 'Aturdimiento Ardiente',
    text: 'Aturde a un aliado enemigo por dos fases. El héroe enemigo pierde 2 de energía. Rápida.',
    flavor: 'Demasiado brillante para pensar.'
  },
  'blazing-dragon': {
    name: 'Dragón Ardiente',
    text: 'Al entrar: hace 1 de daño de fuego al héroe enemigo por cada Draco propio. Al morir: hace 1 de daño de fuego a todos los aliados enemigos.'
  },
  'blazing-fireball': {
    name: 'Bola de Fuego Ardiente',
    text: 'Quema un slot enemigo (4).',
    flavor: 'La sutileza nunca fue la idea.'
  },
  'blazing-strike': {
    name: 'Golpe Ardiente',
    text: 'Hace 4 de daño de fuego a un slot enemigo y lo quema (2).',
    flavor: 'Primero el fuego, preguntas nunca.'
  },
  'blessed-deserter': {
    name: 'Desertora Bendita',
    text: 'Al empezar cada fase: los aliados a su lado ganan +1 de vida.'
  },
  'blessed-halo': {
    name: 'Halo Bendito',
    text: 'Al equiparlo: los aliados ganan +1 de vida.',
    flavor: 'Más pesado de lo que parece, más liviano de lo que se siente.'
  },
  'blessed-idol': {
    name: 'Ídolo Bendito',
    text: 'Al empezar cada fase: los aliados ganan +1 de vida. (3 usos)',
    flavor: 'Tocado por mil peregrinos.'
  },
  'blessed-secret': {
    name: 'Secreto Cromado',
    text: 'Los aliados Mejorados se curan 5 y ganan +1 de vida.',
    flavor: 'Los dioses también guardan secretos.'
  },
  bloodclock: {
    name: 'Reloj de Sangre',
    text: 'Al empezar cada fase: el héroe propio recibe 2 de daño de sombra y roba una carta.',
    flavor: 'Cada tic cuesta una gota. Cada gota compra un secreto.'
  },
  'blood-pact': {
    name: 'Pacto de Sangre',
    text: 'El héroe propio recibe 5 de daño de sombra. Se ganan 3 Chronos en esta fase. Instantánea.'
  },
  'bloodied-echo': {
    name: 'Eco Ensangrentado',
    text: 'El último aliado propio que murió vuelve al juego. Lenta.',
    flavor: 'La batalla resuena mucho después de terminar.'
  },
  'bloodied-glaive': {
    name: 'Guja Ensangrentada',
    text: 'Cuando el héroe ataca con ella: si la pila tiene 10 cartas o más, hace 2 de daño de sombra al héroe enemigo.',
    flavor: 'La limpiaron una vez. Nunca más.'
  },
  'bloodied-helm': {
    name: 'Yelmo Ensangrentado',
    text: 'Al equiparlo: los Colosos se curan 4 y ganan +1 de ataque.',
    flavor: 'No toda la sangre es de quien lo lleva.'
  },
  'bloodied-hitman': {
    name: 'Asesino a Sueldo Ensangrentado',
    text: 'Al entrar: el héroe propio recibe 4 de daño de sombra y gana +4 de ataque.',
    flavor: 'Cobra por cicatriz.'
  },
  'bloodsworn-cutthroat': {
    name: 'Degollador Juramentado',
    text: 'Cuando mata a un aliado: gana +2 de ataque. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Puñal', text: 'Hace 3 de daño a un slot enemigo.' }
  },
  'bodyguard-of-the-vanguard': {
    name: 'Guardaespaldas de la Vanguardia',
    text: 'Cuando entra otro Sicario propio: gana Protector.',
    flavor: 'Cada golpe que te apuntan le llega primero a ella.',
    ability: { name: 'Escudar', text: 'Gana Protector.' }
  },
  'bog-warden': {
    name: 'Vigía de la Ciénaga',
    text: 'Su habilidad se paga con energía (⚡).',
    flavor: 'El pantano se queda con lo que toma.',
    ability: { name: 'Hundir', text: 'Un aliado enemigo pierde todo su ataque.' }
  },
  'boilerguard-of-gears': {
    name: 'Guardacalderas de Engranajes',
    text: 'Al empezar cada fase: los otros Autómatas se curan 2. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Aturdir', text: 'Aturde a un aliado enemigo.' }
  },
  'bold-blessing': {
    name: 'Bendición Audaz',
    text: 'Los aliados se curan 5. Los aliados Protectores ganan +3 de vida.',
    flavor: 'La fortuna favorece a los ruidosos.'
  },
  'bold-gust': { name: 'Ráfaga Audaz', text: 'Al entrar: devuelve un aliado enemigo al azar a la mano de su dueño.' },
  'bold-rust': {
    name: 'Herrumbre Audaz',
    text: 'El arma y la armadura enemigas pierden 2 de durabilidad cada una. El héroe propio recibe 3 de daño de sombra. Rápida.'
  },
  'bold-traveler-cloak': {
    name: 'Capa de Viajero Audaz',
    text: 'Cuando se activa una trampa propia: la armadura gana +2 de durabilidad.',
    flavor: 'Vio todas las eras y se quejó en cada una.'
  },
  'bone-collector': {
    name: 'Coleccionista de Huesos',
    text: 'Al entrar: el último aliado de la pila vuelve a la mano.'
  },
  'bone-knight-of-dying-stars': {
    name: 'Caballero de Hueso de las Estrellas Moribundas',
    text: 'Cuando entra otro No-muerto propio: hace 2 de daño de sombra a un aliado enemigo al azar.'
  },
  'bone-knight-of-the-void': {
    name: 'Caballero de Hueso del Vacío',
    text: 'Al morir: si la pila tiene 8 cartas o más, invoca un Esqueleto Alzado.',
    flavor: 'Juró lealtad a un reino que ya no existe.'
  },
  'bone-rattler': {
    name: 'Sonajero de Huesos',
    text: 'Al morir: envenena al héroe enemigo (3). Su habilidad se paga con energía (⚡).',
    ability: { name: 'Traqueteo', text: 'Envenena a un aliado enemigo (2).' }
  },
  'bone-shards': {
    name: 'Esquirlas de Hueso',
    text: 'Consumir 3 (destierra 3 cartas de la pila). Hace 6 de daño de sombra a un slot enemigo.'
  },
  'bone-snare': {
    name: 'Cepo de Hueso',
    text: 'Adjunta a un aliado enemigo: no puede atacar ni usar su habilidad.',
    flavor: 'Cuanto más se resiste, más aprieta.'
  },
  'borrowed-hour-of-grace': {
    name: 'Hora Prestada de la Gracia',
    text: 'El héroe gana 1 de energía por cada artefacto propio. Instantánea.',
    flavor: 'Una hora que no tenías, regalada.'
  },
  'borrowed-hour-of-lost-time': {
    name: 'Hora Prestada del Tiempo Perdido',
    text: 'El héroe gana 3 de energía. Instantánea.',
    flavor: 'Prestada de un día que nunca llegó.'
  },
  'bounty-hunter-of-borrowed-hours': {
    name: 'Cazarrecompensas de las Horas Prestadas',
    text: 'Al entrar: si hay más aliados enemigos que propios, gana +2 de ataque.',
    flavor: 'Cobra deudas en minutos y segundos.'
  },
  'bounty-hunter-of-flame': {
    name: 'Cazarrecompensas de Llamas',
    text: 'Al entrar: quema a todos los aliados enemigos (1).',
    flavor: 'Se busca: cualquiera que arda.'
  },
  'bounty-hunter-of-the-long-road': {
    name: 'Cazarrecompensas del Largo Camino',
    text: 'Al entrar: destruye la armadura enemiga.'
  },
  'bounty-hunter-of-the-rift': {
    name: 'Cazarrecompensas de la Grieta',
    text: 'Al entrar: hace 3 de daño de tiempo al héroe enemigo. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Golpe', text: 'Hace 5 de daño de tiempo a un slot enemigo.' }
  },
  'bounty-hunter-of-the-silent-trail': {
    name: 'Cazarrecompensas del Rastro Silencioso',
    text: 'Al morir: envenena a un aliado enemigo al azar (3).'
  },
  'bracers-of-the-ambush': {
    name: 'Brazales de la Emboscada',
    text: 'Cuando el ataque de un aliado enemigo golpea al héroe propio: ese aliado pierde 2 de ataque.',
    flavor: 'Silenciosos en la muñeca, ruidosos en la cacería.'
  },
  'bramble-of-the-wanderer': {
    name: 'Zarza del Errante',
    text: 'Al morir: pone el primer Elemental del mazo arriba de todo.'
  },
  'brand-of-the-comet': {
    name: 'Estigma del Cometa',
    text: 'Se adjunta a un aliado enemigo: no puede usar su habilidad y tiene -1 de ataque.'
  },
  'brass-bulwark': {
    name: 'Baluarte de Latón',
    text: 'Al empezar cada fase: si hay 3 artefactos propios o más, gana +1 de durabilidad.'
  },
  'brass-golem-of-coal': {
    name: 'Gólem de Latón del Carbón',
    text: 'Cuando entra otro Autómata propio: gana +1 de ataque y +1 de vida.'
  },
  'brass-golem-of-gears': {
    name: 'Gólem de Latón de Engranajes',
    text: 'Al entrar: si hay 2 artefactos propios o más, gana Protector y +3 de vida.',
    flavor: 'Diez mil engranajes, un propósito.'
  },
  'brass-steam-knight': {
    name: 'Caballero de Vapor de Latón',
    text: 'Al entrar: se gana 1 Cronos en esta fase.',
    ability: { name: 'Vapor', text: 'Gana +1 de ataque y +1 de vida.' }
  },
  'brassmaws-bolt': {
    name: 'Rayo de Bocabronce',
    text: 'Hace 6 de daño sónico a un slot enemigo, y los artefactos con usos ganan 1 uso.'
  },
  'brassmaws-gadgeteer': {
    name: 'Artilugista de Bocabronce',
    text: 'Cuando entra otro Inventor propio: gana +1 de ataque y +1 de vida. Al morir: invoca un Dron de Engranajes.'
  },
  'brave-fortune-teller': {
    name: 'Adivino Valiente',
    text: 'Después de recibir daño: los aliados se curan 2.',
    flavor: 'Leyó su propia muerte y se rió.'
  },
  'brave-secret': {
    name: 'Secreto Valiente',
    text: 'Toma una carta al azar de la mano del rival. El héroe gana 2 de energía.',
    flavor: 'El coraje es más fácil cuando nadie sabe.'
  },
  'brave-squire': {
    name: 'Escudera Valiente',
    text: 'Al entrar: el arma gana +2 de ataque.',
    flavor: 'Demasiado joven para conocer el miedo, lo bastante grande para enfrentarlo.'
  },

  'brazier-of-the-wanderer': {
    name: 'Brasero del Errante',
    text: 'Al empezar cada fase: hace 1 de daño al héroe enemigo. (3 usos)'
  },
  'breastplate-of-rage': {
    name: 'Peto de la Ira',
    text: 'Al equiparla: los aliados ganan +1 de ataque esta fase.',
    flavor: 'Forjado al rojo, llevado más al rojo todavía.'
  },
  'brother-ossian': {
    name: 'Hermano Osián',
    text: 'Al terminar cada fase: hace 3 de daño de sombra a un aliado enemigo al azar.',
    flavor: 'Siguió rezando después de morir. Por costumbre.'
  },
  'caelus-the-usurper': {
    name: 'Taurus el Usurpador',
    text: 'Tributo (5): el rival pierde 1 de capacidad de Cronos y el jugador la gana. Al empezar cada fase, si el héroe tiene un arma, los aliados ganan +1 de ataque.',
    flavor: 'Una bestia que robó una corona de una Roma que nunca existió, y quiere la verdadera.',
    ability: { name: 'Tributo', text: 'El rival pierde 1 de capacidad de Cronos y el jugador la gana.' }
  },
  'caeluss-axe': {
    name: 'Hacha de Taurus',
    text: 'Cuando un ataque del héroe con ella mata a un aliado: los Colosos ganan +1 de ataque y +1 de vida.',
    flavor: 'Arrebatada a un rey. Conservada por un usurpador.'
  },
  'caeluss-chimera': {
    name: 'Quimera de Taurus',
    text: 'Cuando entra otro Coloso propio: gana +2 de ataque y +2 de vida. Al atacar: gana +2 de vida.'
  },
  'camouflaged-brontosaur': {
    name: 'Brontosaurio Camuflado',
    text: 'Al atacar a un aliado: hace 2 de daño a los aliados a su lado.'
  },
  'campfire-tales': {
    name: 'Relatos de Fogata',
    text: 'Los aliados se curan 6 y el héroe gana 1 de energía.',
    flavor: 'Cada cicatriz tiene una historia que vale contar.'
  },
  'carrion-feaster': {
    name: 'Devorador de Carroña',
    text: 'Cuando muere un aliado enemigo: se gana 1 Cronos esta fase.',
    ability: { name: 'Carroña', text: 'Mezcla el último aliado de la pila en el mazo.' }
  },
  'cave-bear-of-the-hunt-moon': {
    name: 'Oso Cavernario de la Luna de Caza',
    text: 'Sus ataques a una Presa hacen 4 de daño más.',
    flavor: 'Solo se despierta bajo la luna de caza.'
  },
  'centurion-of-steel': {
    name: 'Centurión de Acero',
    text: 'Cuando entra otro Legionario propio: gana +1 de ataque y +1 de vida. Al atacar: gana +1 de ataque.'
  },
  'centurions-gladius': {
    name: 'Gladius del Centurión',
    text: 'Panoplia (el héroe tiene arma y armadura): sus ataques hacen 2 de daño más.'
  },
  'centurions-resolve': {
    name: 'Temple del Centurión',
    text: 'Adjunta a un aliado propio: gana +1 de ataque y +2 de vida, y todo daño que recibe es 2 menor.',
    flavor: 'Aguanten. Aguanten. Aguanten.'
  },
  'chancellor-brassmaw': {
    name: 'Canciller Bocabronce',
    text: 'Contrato Forzoso (4): toma el control de un aliado enemigo hasta el final de la próxima fase; después vuelve a su dueño. Cuando muere un aliado bajo contrato, gana 2 de energía.',
    flavor: 'Lo construyeron para contar el dinero. Ahora el dinero es suyo.',
    ability: {
      name: 'Contrato Forzoso',
      text: 'Toma el control de un aliado enemigo hasta el final de la próxima fase; después vuelve a su dueño.'
    }
  },
  'charm-of-the-vanguard': {
    name: 'Dije de la Vanguardia',
    text: 'Se adjunta a un aliado propio: gana +1 de ataque, +4 de vida y Protector. Cuando muere, los aliados ganan +1 de vida.'
  },
  'chief-mechanic': {
    name: 'Jefe de Mecánicos',
    text: 'Al entrar: los artefactos con usos ganan 1 uso.',
    ability: { name: 'Ajustar', text: 'Un artefacto propio al azar con usos gana 1 uso.' }
  },
  'chimera-of-the-shieldwall': { name: 'Quimera del Muro de Escudos', text: 'Al morir: los aliados ganan +3 de vida.' },
  'chimera-of-the-sun-temple': {
    name: 'Quimera del Templo del Sol',
    text: 'Al morir: los otros aliados ganan +1 de ataque y +2 de vida.'
  },
  'chrome-medic': { name: 'Médica de Cromo', text: 'Al entrar: los aliados Mejorados ganan Represalia.' },
  'chrome-skeleton': {
    name: 'Esqueleto de Cromo',
    text: 'Se adjunta a un aliado propio: gana +3 de ataque, +6 de vida y Protector.'
  },
  chronometer: {
    name: 'Cronómetro',
    text: 'Al empezar cada fase: si hay 4 artefactos propios o más, hace 2 de daño al héroe enemigo y los aliados se curan 2.'
  },
  'circlet-of-flame': {
    name: 'Diadema de Llamas',
    text: 'Al equiparla: los Dracos ganan Volador.',
    flavor: 'Bajo ella, las ideas arden más fuerte.'
  },
  'circlet-of-mana': {
    name: 'Diadema de Maná',
    text: 'Poder mágico +1. Canalizar: cuando se lanza un hechizo propio, los aliados se curan 2.',
    flavor: 'Zumba cuando hay hechizos cerca.'
  },
  'clan-moon': {
    name: 'Luna del Clan',
    text: 'Hasta el final de la fase siguiente: hace 3 de daño más al héroe y a los aliados enemigos, y los aliados reciben 3 menos.',
    flavor: 'Con luna llena, el clan caza como uno solo.'
  },
  'cleaver-of-the-vanguard': {
    name: 'Cuchilla de la Vanguardia',
    text: 'Cuando el héroe ataca con ella: la armadura gana +1 de durabilidad.',
    flavor: 'Primera en entrar al combate, primera en salir con trofeos.'
  },
  'cleaver-of-valor': {
    name: 'Cuchilla del Valor',
    text: 'Al equiparla: pone la primera armadura del mazo arriba de todo.',
    flavor: 'Coraje afilado hasta el filo.'
  },
  'clever-chrononaut': {
    name: 'Crononauta Astuta',
    text: 'Al empezar cada fase: los otros Errantes se curan 3. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Aturdir', text: 'Aturde a un aliado enemigo.' }
  },
  'clever-fortune-teller': { name: 'Adivino Astuto', flavor: 'Te vio venir. Te cobró de más.' },
  'clever-merchant': {
    name: 'Mercader Astuta',
    text: 'Al entrar: destruye el artefacto enemigo más caro. Su habilidad se paga con energía (⚡).',
    flavor: 'Todo tiene precio. Incluso el tiempo.',
    ability: { name: 'Trueque', text: 'Roba una carta.' }
  },
  'clever-scroll': {
    name: 'Pergamino Astuto',
    text: 'Destruye el arma o la armadura enemiga, a elección. Rápida.',
    flavor: 'Leelo al revés para el hechizo de verdad.'
  },
  'cloak-of-the-quarry': {
    name: 'Capa de la Presa',
    text: 'Todo daño que reciben los Cavernarios es 1 menor.',
    flavor: 'La presa nunca la ve venir.'
  },
  'cloaking-module': {
    name: 'Módulo de Camuflaje',
    text: 'Se adjunta a un aliado propio: gana Sigilo, y lo recupera al empezar cada fase.'
  },
  'clock-of-dusk': {
    name: 'Reloj del Ocaso',
    text: 'Su habilidad se paga con energía (⚡). Al empezar cada fase: el héroe enemigo pierde 1 de energía. (3 usos)',
    ability: { name: 'Adelantar', text: 'El héroe enemigo pierde 1 de energía. Gasta 1 uso.' }
  },
  'clock-of-embers': {
    name: 'Reloj de Brasas',
    text: 'Al empezar cada fase: el arma y la armadura enemigas pierden 1 de durabilidad cada una. (3 usos)'
  },
  'clockwork-assembler': {
    name: 'Ensamblador de Relojería',
    text: 'Al entrar: gana +1 de ataque y +1 de vida por cada artefacto propio.'
  },
  'clockwork-deluge': {
    name: 'Diluvio del Reloj',
    text: 'Ningún aliado, propio ni del rival, puede atacar hasta el final de la fase siguiente.',
    flavor: 'Cuando llueve en la Grieta, todos esperan.'
  },
  'clockwork-hound-of-coal': {
    name: 'Sabueso Mecánico del Carbón',
    text: 'Al morir: pone el primer artefacto del mazo arriba de todo.'
  },
  'cobraskin-shroud': {
    name: 'Vendas de Piel de Cobra',
    text: 'Al equiparla: los dos jugadores pierden 1 de capacidad de Cronos, y se roba una carta.',
    flavor: 'El veneno está en el tejido.'
  },
  'codebreaker-of-neon': {
    name: 'Descifradora de Neón',
    text: 'Al morir: los Hackers ganan +1 de ataque y +1 de vida. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Bloqueo', text: 'Un aliado enemigo no puede atacar en esta fase.' }
  },
  'codebreaker-of-the-hawk': {
    name: 'Descifrador del Halcón',
    text: 'Al entrar: pone el primer Hacker del mazo arriba de todo. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Aturdir', text: 'Aturde a un aliado enemigo.' }
  },
  'cog-drone': { name: 'Dron de Engranajes', flavor: 'Chico, leal y un poco humeante.' },
  'cogwork-lectern': {
    name: 'Atril de Engranajes',
    text: 'Su habilidad se paga con energía (⚡).',
    flavor: 'Cada vuelta de manivela, una página nueva.',
    ability: { name: 'Pasar la Página', text: 'Roba una carta.' }
  },
  'coldgaze-serpent': {
    name: 'Sierpe de Mirada Fría',
    text: 'Su habilidad se paga con energía (⚡).',
    flavor: 'Una mirada, y el guardia más valiente se hace a un lado.',
    ability: { name: 'Mirada Fría', text: 'Un aliado enemigo pierde Protector y Represalia en esta fase.' }
  },
  'colossus-of-the-seven-hills': {
    name: 'Coloso de las Siete Colinas',
    text: 'Al entrar: el héroe propio se cura 10.',
    flavor: 'El imperio lo construyó para custodiar una ciudad. Ahora custodia una era.'
  },
  'concussion-maul': {
    name: 'Mazo Conmocionador',
    text: 'Cuando el héroe ataca a un aliado con él: aturde a ese aliado.',
    flavor: 'No necesita matar. Necesita que te detengas.'
  },
  'copper-glider': {
    name: 'Planeador de Cobre',
    text: 'Al entrar: invoca un Dron de Engranajes. Al morir: invoca un Dron de Engranajes.'
  },
  'copper-gyrocopter': {
    name: 'Girocóptero de Cobre',
    text: 'Al entrar: un artefacto propio al azar con usos gana 2 usos.',
    flavor: 'Casi siempre vuela. A veces aterriza a propósito.',
    ability: { name: 'Hélice', text: 'Hace 2 de daño a un slot enemigo.' }
  },
  'counterstrike-mesh': {
    name: 'Malla de Contragolpe',
    text: 'Cuando el ataque de un aliado enemigo le pega al héroe propio: ese aliado es destruido.',
    flavor: 'Tocame y vas a ver.'
  },
  'courage-of-iron': {
    name: 'Coraje de Hierro',
    text: 'Un aliado propio gana +5 de ataque y recibe 3 de daño de sombra.',
    flavor: 'El hierro no se dobla. Vos tampoco.'
  },
  'courage-of-spirits': {
    name: 'Coraje de los Espíritus',
    text: 'Un aliado propio gana +2 de ataque en esta fase por cada aliado propio. Instantánea.',
    flavor: 'Los espíritus susurran: no huyas.'
  },
  'courage-of-the-ancestors': {
    name: 'Coraje de los Ancestros',
    text: 'Un aliado propio gana +3 de ataque y +4 de vida.',
    flavor: 'Ellos fueron valientes. Vos también.'
  },
  'courage-of-the-last-stand': {
    name: 'Coraje de la Última Defensa',
    text: 'Un aliado propio gana +3 de ataque esta fase, o +8 con Panoplia (el héroe tiene arma y armadura). Instantánea.',
    flavor: 'No queda otro lugar adonde ir más que adelante.'
  },
  'courier-of-the-mainframe': {
    name: 'Mensajero del Servidor Central',
    text: 'Al atacar: el héroe enemigo pierde 1 de energía; si no tenía, le hace 3 de daño.'
  },
  'crawler-of-the-grave': {
    name: 'Reptante de la Tumba',
    text: 'Al entrar: si la pila tiene 6 cartas o más, gana Robo de vida.'
  },
  'creeping-shadow': {
    name: 'Sombra Reptante',
    text: 'Al morir: el héroe propio recibe 2 de daño de sombra y roba 2 cartas.'
  },
  'crimson-moon': {
    name: 'Luna Carmesí',
    text: 'Al terminar cada fase: roba una carta. (3 usos)',
    flavor: 'Bajo una luna roja, los secretos sangran solos.'
  },
  'crook-of-the-ancestors': {
    name: 'Báculo de los Ancestros',
    text: 'Cuando el héroe ataca con él: los aliados se curan 1 por cada aliado enemigo congelado.'
  },
  'crooked-moon-wolf': {
    name: 'Lobo de la Luna Torcida',
    text: 'Al empezar cada fase: se cura 2.',
    flavor: 'Bajo una luna torcida, las heridas se cierran.'
  },
  'crystal-cockatrice': {
    name: 'Cocatriz de Cristal',
    text: 'Al entrar: hace 2 de daño arcano a cada aliado enemigo congelado. Al empezar cada fase: hace 1 de daño de arcano al héroe enemigo.'
  },
  'crystal-wisp': {
    name: 'Fuego Fatuo de Cristal',
    text: 'Canalizar: cuando se lanza un hechizo propio, hace 1 de daño de fuego a un aliado enemigo al azar.'
  },
  'curse-of-binding': {
    name: 'Maldición de Atadura',
    text: 'Se adjunta a un aliado enemigo: al empezar cada fase, si la pila tiene 10 cartas o más, lo aturde.'
  },
  'curse-of-frailty': {
    name: 'Maldición de Fragilidad',
    text: 'Se adjunta a un aliado enemigo: pierde todas sus palabras clave.'
  },
  'curse-of-ruin': {
    name: 'Maldición de la Ruina',
    text: 'Se adjunta a un aliado enemigo: cuando muere, el rival descarta una carta al azar.'
  },
  'cursebound-acolyte': {
    name: 'Acólito Maldito',
    text: 'Al entrar: pone la primera maldición del mazo arriba de todo.',
    ability: { name: 'Pacto Oscuro', text: 'El héroe propio recibe 3 de daño de sombra. Roba una carta.' }
  },
  'cursed-idol': {
    name: 'Ídolo Maldito',
    text: 'Al empezar cada fase: cada héroe recibe 2 de daño de sombra. (5 usos)'
  },
  'cursed-lich': {
    name: 'Liche Maldito',
    text: 'Al entrar: si la pila de descarte tiene 6 cartas o más, gana +2 de ataque y +2 de vida.'
  },
  'cursed-trap': {
    name: 'Trampa Maldita',
    text: 'Cuando se invoca un aliado enemigo: lo devuelve a la mano de su dueño.',
    flavor: 'Quien la armó tampoco sobrevivió.'
  },
  'cutlass-of-the-long-road': {
    name: 'Alfanje del Largo Camino',
    text: 'Los ataques del héroe con ella hacen 3 de daño más a los aliados con Protector.',
    flavor: 'Cruzó más fronteras que los mapas.'
  },
  'cyber-hound-of-the-grid': {
    name: 'Cibersabueso de la Red',
    text: 'Al entrar: si hay un aliado propio Mejorado, gana +2 de ataque y +2 de vida.',
    flavor: 'Olfatea los datos como si fueran sangre.'
  },
  'cyber-surgeon': {
    name: 'Cirujana Cibernética',
    text: 'Al entrar: gana +2 de ataque y +2 de vida por cada aliado Mejorado propio.'
  },
  'cyborg-champion': {
    name: 'Campeona Cíborg',
    text: 'Todo daño que recibe es 1 menor por cada aliado Mejorado propio.'
  },
  'cyclops-of-rage': {
    name: 'Cíclope de la Ira',
    text: 'Al entrar: hace 1 de daño al héroe enemigo por cada Coloso propio.'
  },
  'dahlia-thornrose': {
    name: 'Dalia Espinarrosa',
    text: 'Su habilidad se paga con energía (⚡).',
    flavor: 'Cada enredadera del valle le responde.',
    ability: {
      name: 'Atadura de Espinas',
      text: 'Un aliado enemigo no puede atacar hasta el final de la fase siguiente.'
    }
  },
  'dark-whisperer': {
    name: 'Susurradora Oscura',
    text: 'Al entrar: le quita 1 de energía al héroe enemigo y la gana.',
    ability: { name: 'Susurro Oscuro', text: 'Le quita 1 de energía al héroe enemigo y la gana.' }
  },
  'data-siphon': {
    name: 'Sifón de Datos',
    text: 'Se adjunta a un aliado propio: cada vez que ataca, le roba 1 de energía al héroe enemigo.'
  },
  'data-transfer': {
    name: 'Transferencia de Datos',
    text: 'Roba la carta de arriba del mazo del rival.',
    flavor: 'Tus archivos, mi disco.'
  },
  'dawn-almanac': {
    name: 'Almanaque del Amanecer',
    text: '',
    flavor: 'Cada amanecer agrega una página.',
    ability: { name: 'Estudiar', text: 'Roba una carta.' }
  },
  'dawn-sigil': {
    name: 'Sello del Alba',
    text: 'Al empezar cada fase: los aliados se curan 4.',
    flavor: 'Ninguna noche ganó jamás. Este sello se encarga de eso.',
    ability: { name: 'Romper el Eclipse', text: 'Destruye todos los Sellos del Eclipse en juego.' }
  },
  'dawnbell-healer': { name: 'Sanadora de la Campana del Ocaso', text: 'Al atacar: los aliados se curan 1.' },
  'dawnguard-paladin': {
    name: 'Paladín de la Guardia del Alba',
    text: 'Todo daño que reciben los otros aliados Protectores es 1 menor.'
  },
  'dawnlight-sentinel': { name: 'Centinela de la Luz del Alba', text: 'Al terminar cada fase: se cura por completo.' },
  'dawns-hope': {
    name: 'Esperanza del Alba',
    text: 'Roba cartas hasta tener tantas como el rival (hasta 3). Si no roba ninguna, el héroe gana 2 de energía.',
    flavor: 'La hora más oscura es la que llega justo antes de la luz.'
  },
  'dawnwing-griffin': {
    name: 'Grifo Ala del Ocaso',
    text: 'Al entrar: el héroe y los aliados pierden su veneno y su quemadura.'
  },
  'deathless-sentinel': { name: 'Centinela Inmortal', text: 'Al morir: Consumir 3; si lo hace, vuelve al juego.' },
  'decoy-of-the-undercity': {
    name: 'Señuelo de la Ciudad Baja',
    text: 'Cuando el rival usa una habilidad: invoca un Cachorro Dientes de Sable.'
  },
  'devout-bell': {
    name: 'Campana Devota',
    text: 'Al equiparla: congela al aliado enemigo con más ataque.',
    flavor: 'Cada tañido es una promesa cumplida.'
  },
  'devout-fury': {
    name: 'Furia Devota',
    text: 'El arma gana +1 de ataque.',
    flavor: 'Los fieles pegan más fuerte.'
  },
  'devout-haruspex': { name: 'Arúspice Devota', text: 'Al entrar: pone el primer Oráculo del mazo arriba de todo.' },
  'devout-prayer-staff': {
    name: 'Vara de Plegarias Devota',
    text: 'Cuando el héroe ataca con él: devuelve a un aliado enemigo congelado al azar a la mano de su dueño.',
    flavor: 'Fe con una punta pesada.'
  },
  'devout-pythia': { name: 'Oráculo Devoto', text: 'Al entrar: los aliados se curan 4.' },
  'devout-saddle': {
    name: 'Montura Devota',
    text: 'Se adjunta a un aliado propio: gana +1 de ataque y +3 de vida. Cuando ese aliado muere: invoca una Cría de Raptor.'
  },
  'dilophosaur-of-the-silent-trail': {
    name: 'Dilofosaurio del Rastro Silencioso',
    text: 'Al entrar: hace 5 de daño a un aliado enemigo al azar.'
  },
  'dire-wolf-of-amber': {
    name: 'Lobo Terrible de Ámbar',
    text: 'Al morir: las Fieras ganan +1 de ataque y +1 de vida.',
    flavor: 'Su pelaje brilla como resina al sol.',
    ability: { name: 'Olfatear', text: 'Un aliado enemigo queda como Presa.' }
  },
  'dire-wolf-of-the-fang': {
    name: 'Lobo Terrible del Colmillo',
    text: 'Al entrar: gana +1 de ataque y +1 de vida por cada otra Fiera propia.'
  },
  'dire-wolf-of-the-first-fire': {
    name: 'Lobo Terrible del Primer Fuego',
    text: 'Cuando entra otra Fiera propia: gana +1 de ataque y +1 de vida.'
  },
  'disruptor-field': {
    name: 'Campo Disruptor',
    text: 'Cuando entra un Autómata propio: gana Embestida.',
    flavor: 'Un zumbido, una chispa, y nada se mueve.',
    ability: { name: 'Interferir', text: 'Un aliado enemigo no puede atacar en esta fase.' }
  },
  'doomsayer-of-rot': {
    name: 'Agorera de la Podredumbre',
    text: 'Al morir: el rival descarta una carta al azar.',
    ability: {
      name: 'Profecía',
      text: 'El héroe propio recibe 3 de daño de sombra. El rival descarta una carta al azar.'
    }
  },
  'dormant-sentinel': {
    name: 'Centinela Dormido',
    text: '',
    flavor: 'Duerme con un engranaje abierto.',
    ability: {
      name: 'Despertar',
      text: 'Pasa a ser un aliado Centinela Despierto (6/10). Cuando ese aliado muere, vuelve como este artefacto.'
    }
  },
  'dormant-sentinel-awakened': {
    name: 'Centinela Despierto',
    text: 'Al morir: vuelve a los espacios de soporte como Centinela Dormido.',
    flavor: 'Solo estaba descansando.'
  },
  'drake-of-the-tower': {
    name: 'Draco de la Torre',
    text: 'Cuando muere otro Draco propio: gana +3 de ataque.',
    flavor: 'Custodia la torre y se come a las visitas.'
  },
  'dreadnought-of-the-great-forge': {
    name: 'Acorazado de la Gran Forja',
    text: 'Al empezar cada fase: gana +1 de ataque y +1 de vida, y hace 2 de daño al héroe enemigo.',
    flavor: 'Cada fase, la forja le da un poco más de hierro.'
  },
  'dreadnought-of-the-workshop': {
    name: 'Acorazado Volador del Taller',
    text: 'Al empezar cada fase: si hay 3 artefactos propios o más, hace 2 de daño a un aliado enemigo al azar.'
  },
  'dreaming-fury': {
    name: 'Furia Soñadora',
    text: 'Un aliado propio gana +5 de ataque y +7 de vida. El héroe propio recibe 5 de daño de sombra.',
    flavor: 'Una furia nacida en una pesadilla.'
  },
  'dreaming-pyre': {
    name: 'Pira Soñadora',
    text: 'Quema a todos los aliados enemigos (1) durante 3 fases.',
    flavor: 'Arde con los colores de los sueños.'
  },
  'dreaming-pythia': {
    name: 'Pitonisa Soñadora',
    text: 'Al entrar: gana +1 de ataque y +1 de vida por cada otro Oráculo propio.'
  },
  'dreaming-seer': {
    name: 'Vidente Soñador',
    text: 'Al empezar cada fase: si hay menos cartas en la mano que en la del rival, los aliados se curan 2.'
  },
  'drone-of-the-datastream': {
    name: 'Dron del Flujo de Datos',
    text: 'Al morir: los Cíborgs ganan +1 de ataque y +1 de vida. Al atacar: hace 1 de daño de sónico al héroe enemigo.',
    ability: { name: 'Interferencia', text: 'El héroe enemigo pierde 1 de energía.' }
  },
  'dryad-of-the-archmage': { name: 'Dríade del Archimago', text: 'Cuando entra otra Hada propia: gana Escudo.' },
  'dusk-raider': {
    name: 'Saqueador del Ocaso',
    text: 'Al entrar: los dos jugadores descartan una carta al azar.'
  },
  'echo-the-spirit-crow': {
    name: 'Eco, el Cuervo Espiritual',
    text: 'Al morir: un aliado al azar de la pila de descarte vuelve al juego.'
  },
  'echoes-of-the-pile': {
    name: 'Ecos de la Pila',
    text: 'Los últimos 2 aliados de la pila de descarte vuelven arriba del mazo.',
    flavor: 'Los muertos hablan. Al Vacío le alcanza con escuchar.'
  },
  'eclipse-assassin': {
    name: 'Asesino del Gremio',
    text: 'Al entrar: destruye a un aliado enemigo al azar que tenga 4 de vida o menos.'
  },
  'eclipse-sigil': {
    name: 'Sello del Eclipse',
    text: 'Al empezar cada fase: hace 2 de daño de sombra a todos los aliados, también a los propios. Si no hay aliados, se destruye.',
    flavor: 'Por un momento, ninguna hora es de nadie.',
    ability: { name: 'Devorar el Alba', text: 'Destruye todos los Sellos del Alba en juego.' }
  },
  'eclipse-witch': {
    name: 'Bruja de las Brasas',
    text: 'Al entrar: hace 3 de daño de sombra a cada aliado enemigo y 3 al héroe propio.'
  },
  'electric-glitch': {
    name: 'Glitch Eléctrico',
    text: 'Al terminar cada fase: hace 1 de daño de rayo al héroe enemigo.'
  },
  'electric-mech': { name: 'Mecha Eléctrico', text: 'Al entrar: los otros Cíborgs ganan +1 de ataque y +1 de vida.' },
  'elk-of-the-wilds': {
    name: 'Alce de lo Salvaje',
    text: 'Al morir: hace 2 de daño a cada aliado enemigo.',
    flavor: 'Rey del bosque, coronado de astas.'
  },
  'ember-gargoyle': {
    name: 'Gárgola de Brasa',
    text: 'Todo daño que recibe es 2 menor.',
    flavor: 'Piel de piedra, corazón ardiente.'
  },
  'ember-of-the-rift': { name: 'Ascua de la Grieta', text: 'Al entrar: quema al héroe enemigo (3).' },
  'emergency-reboot': {
    name: 'Reinicio de Emergencia',
    text: 'Un aliado propio que tenga un adjunto se cura 8 y gana Sigilo. Rápida.'
  },
  'empowerment-of-the-dawnbell': {
    name: 'Potenciación de la Campana del Alba',
    text: 'Un aliado propio gana +1 de ataque y +1 de vida por cada Bestia propia.',
    flavor: 'Suena la campana y vuelve la fuerza.'
  },
  'empowerment-of-the-last-stand': {
    name: 'Potenciación de la Última Defensa',
    text: 'Un aliado propio gana Barrido, y +2 de ataque esta fase. Instantánea.',
    flavor: 'Cuando todo parece perdido, llega la fuerza.'
  },
  'empowerment-of-the-warlord': {
    name: 'Potenciación del Caudillo',
    text: 'Un aliado propio gana +1 de ataque y +1 de vida (+3 y +3 si es un Cavernario).',
    flavor: 'Su grito vale cien espadas.'
  },
  'enchanted-cryomancer': {
    name: 'Criomante Encantada',
    text: 'Al entrar: hace 3 de daño arcano a un aliado enemigo congelado.'
  },
  'enchanted-shot': {
    name: 'Disparo Encantado',
    text: 'Hace 12 de daño arcano a un aliado enemigo. Si sobrevive, lo congela.',
    flavor: 'La flecha conoce el camino.'
  },
  'enchanted-wyvern': {
    name: 'Guiverno Encantado',
    text: 'Al entrar: pone el primer Draco del mazo arriba de todo.'
  },
  'enchantress-of-runes': {
    name: 'Encantadora de las Runas',
    text: 'Al entrar: congela a un aliado enemigo al azar. Al empezar cada fase: hace 1 de daño de arcano al héroe enemigo.'
  },
  'enchantress-of-the-archmage': {
    name: 'Encantador del Archimago',
    text: 'Al morir: congela a todos los aliados enemigos. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Escarcha', text: 'Congela a un aliado enemigo.' }
  },
  'enchantress-of-the-tower': {
    name: 'Encantadora de la Torre',
    text: 'Al entrar: si hay poder mágico, gana +1 de ataque y +2 de vida.',
    flavor: 'Sus canciones unen piedra y luz de estrellas.'
  },
  'encrypted-mech': {
    name: 'Mecha Encriptado',
    text: 'Al entrar: el héroe enemigo pierde 1 de energía. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Pulso', text: 'Hace 3 de daño de rayo a un slot enemigo.' }
  },
  'encrypted-monolith': {
    name: 'Monolito Encriptado',
    text: 'Al empezar cada fase: pone el primer implante del mazo arriba de todo. (2 usos)'
  },
  'encrypted-street-samurai': {
    name: 'Samurái Callejero Encriptado',
    text: 'Al morir: hace 4 de daño al aliado que lo mató.',
    flavor: 'Su honor tiene contraseña.'
  },
  'encrypted-thug': {
    name: 'Matona Encriptada',
    text: 'Cuando entra otro Sicario propio: hace 2 de daño a un aliado enemigo al azar. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Chispazo', text: 'Hace 3 de daño de rayo a un slot enemigo.' }
  },
  'endless-plan': {
    name: 'Plan Interminable',
    text: 'Hace 2 de daño de sombra al héroe enemigo, o 5 si la pila tiene 10 cartas o más.',
    flavor: 'Paso uno: esperar. Paso dos: esperar más.'
  },
  'endless-tentacle': { name: 'Tentáculo Interminable', text: 'Al morir: hace 5 de daño de sombra al héroe enemigo.' },
  'endless-voidcaller': {
    name: 'Invocadora del Vacío Interminable',
    text: 'Cuando entra otro Cultista propio: gana +1 de ataque y +1 de vida.'
  },
  'eternal-haruspex': {
    name: 'Arúspice Eterno',
    text: 'Al entrar: hace 1 de daño de tiempo al héroe enemigo por cada Oráculo propio. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Aturdir', text: 'Aturde a un aliado enemigo.' }
  },
  'ethereal-apprentice': { name: 'Aprendiz Etéreo', text: 'Al entrar: congela a un aliado enemigo al azar.' },
  'ethereal-basilisk': {
    name: 'Basilisco Etéreo',
    text: 'Al entrar: hace 3 de daño de tierra al aliado enemigo con más vida.',
    flavor: 'Su mirada atraviesa paredes.'
  },
  'ethereal-beacon': {
    name: 'Faro Etéreo',
    text: 'Su habilidad se paga con energía (⚡). Al empezar cada fase: hace 2 de daño arcano, más el poder mágico, a un aliado enemigo al azar. (4 usos)',
    ability: { name: 'Destello Helado', text: 'Congela a un aliado enemigo.' }
  },
  'ethereal-cockatrice': {
    name: 'Cocatriz Etérea',
    text: 'Al atacar: congela al aliado al que ataca.',
    flavor: 'A medias presente, peligrosa por completo.'
  },
  'ethereal-runecarver': {
    name: 'Tallarrunas Etérea',
    text: 'Al entrar: pone el primer Hechicero del mazo arriba de todo.'
  },
  'ethereal-terminal': {
    name: 'Terminal Etérea',
    text: 'Al empezar cada fase: se gana 1 Cronos en esta fase. (2 usos)',
    flavor: 'Se conecta a bibliotecas que ya no existen.',
    ability: { name: 'Descarga', text: 'Hace 3 de daño a un slot enemigo.' }
  },
  'executioners-gauntlets': {
    name: 'Guanteletes del Verdugo',
    text: '',
    flavor: 'Un apretón, y la espada se te cae de la mano.',
    ability: { name: 'Sentencia', text: 'Un aliado enemigo pierde todo su ataque.' }
  },
  'experimental-aeronaut': {
    name: 'Aeronauta Experimental',
    text: 'Al entrar: invoca un Dron de Engranajes.',
    ability: { name: 'Ensamblar', text: 'Invoca un Dron de Engranajes.' }
  },
  'fae-channeler': {
    name: 'Canalizadora Feérica',
    text: 'Canalizar: cuando se lanza un hechizo propio, gana +1 de ataque y +1 de vida.',
    ability: { name: 'Encantar', text: 'Un aliado propio gana +1 de ataque y +1 de vida.' }
  },
  'faithful-amulet': {
    name: 'Amuleto Fiel',
    text: 'Se adjunta a un aliado propio: gana +2 de ataque, y +4 de vida con Panoplia.'
  },
  'faithful-bomb': {
    name: 'Bomba Fiel',
    text: 'Hace 4 de daño a un slot enemigo y 2 a los aliados a su lado.',
    flavor: 'Nunca le falló a su dueño. Todavía.'
  },
  'faithful-cartographer': {
    name: 'Cartógrafo Fiel',
    text: 'Al entrar: pone el primer artefacto y el primer objeto del mazo arriba de todo.',
    flavor: 'Dibuja los caminos que todavía no existen.'
  },
  'faithful-moment': {
    name: 'Instante Fiel',
    text: 'Se gana 1 Cronos esta fase por cada artefacto propio. Instantánea.',
    flavor: 'Un segundo, guardado para siempre.'
  },
  'faithful-wanderer': {
    name: 'Vagabunda Fiel',
    text: 'Al entrar: pone el primer Errante del mazo arriba de todo.',
    flavor: 'Perdido en el tiempo, nunca en su propósito.'
  },
  'fang-the-sabertooth': {
    name: 'Colmillo, el Dientes de Sable',
    text: 'Sus ataques a una Presa hacen 5 de daño más, y se cura 3 cuando ataca a una.',
    flavor: 'La amiga más vieja de Kora, y la más filosa.'
  },
  'feral-healer': {
    name: 'Curandera Salvaje',
    text: 'Al atacar: el aliado al que ataca queda como Presa.',
    ability: { name: 'Hierbas', text: 'Un aliado propio se cura 4.' }
  },
  'firedrake-of-the-arcanum': {
    name: 'Draco de Fuego del Arcano',
    text: 'Al entrar: congela al aliado enemigo con más ataque. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Aliento Helado', text: 'Congela a un aliado enemigo.' }
  },
  'firedrake-of-the-moon': {
    name: 'Draco de Fuego de la Luna',
    text: 'Cuando entra otro Draco propio: hace 2 de daño de fuego a un aliado enemigo al azar.'
  },
  'firedrake-of-the-tower': {
    name: 'Draco de Fuego de la Torre',
    text: 'Al entrar: gana +1 de ataque y +1 de vida por cada otro Draco propio.'
  },
  'firewall-implant': {
    name: 'Implante Cortafuegos',
    text: 'Se adjunta a un aliado propio: gana +2 de vida, y el daño que recibe que no venga de un ataque se reduce a la mitad.'
  },
  'firmware-update': {
    name: 'Actualización de Firmware',
    text: 'Los aliados Mejorados ganan +1 de ataque y +2 de vida.'
  },
  'fixer-of-the-datastream': {
    name: 'Intermediario del Flujo de Datos',
    text: 'Al atacar a un aliado: primero destruye todos los adjuntos que tenga.'
  },
  'fixer-of-the-mainframe': {
    name: 'Intermediaria del Servidor Central',
    text: 'Al entrar: los otros Sicarios ganan +2 de ataque y +2 de vida. Al morir: los Sicarios ganan +1 de ataque.'
  },
  'fixer-of-the-undercity': {
    name: 'Intermediario de la Ciudad Baja',
    text: 'Al morir: los Sicarios ganan +1 de ataque y +1 de vida.'
  },
  'flail-of-the-vanguard': {
    name: 'Mangual de la Vanguardia',
    text: 'Cuando el héroe ataca a un aliado con él: ese aliado pierde Protector esta fase.',
    flavor: 'Cadenas, púas y buenas intenciones.'
  },
  'flaming-oil': { name: 'Aceite Ardiente', text: 'Quema a un aliado enemigo (4). Rápida.' },
  'flask-of-dawn': {
    name: 'Frasco del Vacío',
    text: 'Roba el primer Elemental del mazo.'
  },
  'flask-of-dusk': {
    name: 'Frasco del Ocaso',
    text: 'Un aliado propio gana +6 de ataque en esta fase y el héroe propio recibe 3 de daño de sombra. Instantánea.',
    flavor: 'Sabe al final de un día largo.'
  },
  'flask-of-the-wanderer': {
    name: 'Frasco del Errante',
    text: 'Los aliados se curan 4. Roba el primer artefacto del mazo.',
    flavor: 'Nunca vacía, nunca la misma bebida dos veces.'
  },
  'flickering-bolt': {
    name: 'Rayo Titilante',
    text: 'Hace 3 de daño arcano a un slot enemigo y 3 al héroe enemigo. Rápida.',
    flavor: 'Se apaga, se prende, y atraviesa.'
  },
  'flickering-daze': {
    name: 'Aturdimiento Titilante',
    text: 'Congela a un aliado enemigo. Si ya estaba congelado, lo destruye.'
  },
  'flickering-frost-wyrm': {
    name: 'Sierpe de Escarcha Titilante',
    text: 'Al morir: congela durante 2 fases al aliado enemigo que lo mató.',
    flavor: 'Parpadea entre inviernos.'
  },
  'flickering-mantle': {
    name: 'Manto Titilante',
    text: 'Cuando el ataque de un aliado enemigo golpea al héroe propio: congela a ese aliado.',
    flavor: 'Ahora lo ves, ahora fallás.'
  },
  'flickering-mist': {
    name: 'Neblina Titilante',
    text: 'Al entrar: gana +1 de ataque y +1 de vida por cada otro Elemental propio.'
  },
  'flickering-muster': {
    name: 'Leva Titilante',
    text: 'Invoca un Familiar Arcano.',
    flavor: 'La mitad está acá. La otra mitad casi.'
  },
  'flickering-rust': {
    name: 'Herrumbre Titilante',
    text: 'Se adjunta a un aliado enemigo: cada vez que ataca, recibe 3 de daño de ácido.'
  },
  'flickering-stance': {
    name: 'Postura Titilante',
    text: 'La armadura gana +2 de durabilidad.',
    flavor: 'Acá, allá, en ninguna parte.'
  },
  'flickering-ward': { name: 'Guarda Titilante', flavor: 'Parpadea justo antes de que llegue el golpe.' },
  'focus-of-lightning': { name: 'Foco del Relámpago', flavor: 'Sostenelo fuerte y rezá.' },
  'forbidden-lands-map': {
    name: 'Mapa de Tierras Prohibidas',
    text: 'Si la capacidad de Cronos del rival es igual o mayor que la propia, el rival pierde 1.',
    flavor: 'Aquí hay monstruos. Aquí estás vos.'
  },
  'foreman-of-gears': {
    name: 'Capataz de Engranajes',
    text: 'Al entrar: el arma enemiga pierde 1 de durabilidad. Su habilidad se paga con energía (⚡).',
    flavor: 'Las máquinas trabajan más cuando ella grita.',
    ability: { name: 'Sabotaje', text: 'El arma enemiga pierde 1 de durabilidad.' }
  },
  'forest-wrath-mantle': {
    name: 'Manto de la Ira del Bosque',
    text: 'Cuando muere un aliado propio: roba una carta.',
    flavor: 'El bosque llora, y recuerda.'
  },
  'forgotten-king-crypt': {
    name: 'Cripta del Rey Olvidado',
    text: '',
    flavor: 'El rey duerme. Sus guardias no.',
    ability: { name: 'Exhumar', text: 'El último aliado de la pila va arriba del mazo.' }
  },
  'forked-lightning': {
    name: 'Rayo Bifurcado',
    text: 'Hace 7 de daño de rayo a 2 slots enemigos distintos.',
    flavor: '¿Para qué elegir?'
  },
  'form-ranks': {
    name: 'Llamado a Formación',
    text: 'Roba una carta por cada par de aliados propios que estén uno al lado del otro (hasta 2).',
    flavor: 'Hombro con hombro, la legión piensa como uno.'
  },
  'forsaken-resurrection': {
    name: 'Resurrección Abandonada',
    text: 'Un aliado al azar de la pila de descarte vuelve al juego. Lenta.',
    flavor: 'De vuelta de la muerte, y no muy contento.'
  },
  'forsaken-zombie': {
    name: 'Zombi Abandonado',
    text: 'Al entrar: destierra hasta 2 cartas de la pila; gana +2 de ataque por cada una.',
    flavor: 'Nadie volvió por él, así que él volvió por ellos.'
  },
  'frost-circlet': {
    name: 'Diadema de Escarcha',
    text: 'Poder mágico +1. Los hechizos de hielo también congelan lo que dañan.'
  },
  'frost-of-grace': {
    name: 'Escarcha de la Gracia',
    text: 'Congela a un aliado enemigo. El héroe se cura 3.',
    flavor: 'Un frío suave que calma la fiebre de la guerra.'
  },
  'frost-of-ruin': {
    name: 'Escarcha de la Ruina',
    text: 'Un aliado enemigo no puede atacar durante las próximas 3 fases. Rápida.',
    flavor: 'El frío que llega después del final.'
  },
  'frost-of-the-arcanum': {
    name: 'Escarcha del Arcano',
    text: 'Congela a un aliado enemigo.',
    flavor: 'Hielo escrito en el idioma de la magia.'
  },
  'frost-of-the-hawk': {
    name: 'Escarcha del Halcón',
    text: 'Congela a un aliado enemigo y hace 3 de daño de hielo al héroe enemigo.'
  },
  'frost-of-the-oracle': {
    name: 'Escarcha del Oráculo',
    text: 'Aturde a un aliado enemigo y a un aliado al azar a su lado. Rápida.',
    flavor: 'Vio venir el invierno y lo mandó adelante.'
  },
  'frost-of-the-pack': {
    name: 'Escarcha de la Jauría',
    text: 'Un aliado enemigo pierde Sigilo, Rápido y Represalia durante dos fases.',
    flavor: 'Los lobos corren más rápido sobre suelo helado.'
  },
  'frost-storm': {
    name: 'Tormenta de Escarcha',
    text: 'Hace 2 de daño de hielo a cada aliado enemigo y los congela.'
  },
  'frozen-bolt': {
    name: 'Rayo Helado',
    text: 'Hace 11 de daño de hielo a un slot enemigo.',
    flavor: 'Detiene al blanco, y después al corazón.'
  },
  'frozen-wand': {
    name: 'Varita Helada',
    text: 'Cuando el héroe ataca a un aliado con ella: congela a ese aliado.',
    flavor: 'Apuntala al verano y miralo terminar.'
  },
  'frozen-ward': {
    name: 'Guarda Helada',
    text: 'Al equiparla: congela a un aliado enemigo al azar.',
    flavor: 'Tan fría que frena una espada en el aire.'
  },
  'furious-banner': {
    name: 'Estandarte Furioso',
    text: 'Al empezar cada fase: los aliados con Protector ganan +1 de ataque. (3 usos)',
    ability: { name: 'Arenga', text: 'Un aliado propio gana +2 de ataque en esta fase.' }
  },
  'furious-chrononaut': {
    name: 'Crononauta Furiosa',
    text: 'Al morir: el héroe gana 2 de energía.',
    flavor: 'Está enojada desde la Edad del Bronce.'
  },
  'furious-sabotage': {
    name: 'Sabotaje Furioso',
    text: 'Destruye el arma enemiga. Rápida.',
    flavor: 'Rompelo antes de que te rompa.'
  },
  'gadgeteer-of-steam': {
    name: 'Artilugista de Vapor',
    text: 'Al entrar: el arma y la armadura ganan +2 de durabilidad. Al morir: invoca un Dron de Engranajes.'
  },
  'gathering-of-flame': {
    name: 'Reunión de Llamas',
    text: 'Invoca una Chispa de la Grieta.',
    flavor: 'Chispas pequeñas, un gran fuego.'
  },
  'gathering-of-lightning': {
    name: 'Reunión del Relámpago',
    text: 'Invoca 2 Familiares Arcanos y congela a un aliado enemigo al azar.',
    flavor: 'Toda tormenta empieza con una chispa.'
  },
  'gear-reliquary': {
    name: 'Relicario de Engranajes',
    text: 'Cuando otro artefacto propio sale del juego: roba una carta. (3 usos)',
    ability: { name: 'Reliquia', text: 'Roba una carta. Gasta 1 uso.' }
  },
  'gearwright-artisan': {
    name: 'Artesana del Engranaje',
    text: 'Los artefactos que cuestan 4 o más cuestan 2 menos. Su habilidad se paga con energía (⚡).',
    flavor: 'Máquinas grandes, cuentas chicas.',
    ability: { name: 'Encargo', text: 'Roba el primer artefacto del mazo que cueste 4 o más.' }
  },
  'gentle-balm': {
    name: 'Bálsamo Gentil',
    text: 'El héroe se cura 16 y los aliados ganan +2 de vida.',
    flavor: 'Para rodillas raspadas y corazones rotos.'
  },
  'gentle-banner': {
    name: 'Estandarte Gentil',
    text: 'Cuando entra un Oráculo propio: gana +1 de ataque y +2 de vida.'
  },
  'gentle-bard': {
    name: 'Barda Gentil',
    text: 'Al terminar cada fase: los aliados se curan 2.',
    flavor: 'Sus canciones curan lo que las espadas no.',
    ability: { name: 'Canción de Guerra', text: 'Un aliado propio gana +2 de ataque en esta fase.' }
  },
  'gentle-return': {
    name: 'Regreso Gentil',
    text: 'Los aliados se curan 1 por cada carta de la pila (hasta 8). Lenta.'
  },
  'gentle-ward': {
    name: 'Guarda Gentil',
    text: 'Cuando ataca un aliado enemigo: le hace 7 de daño de luz.',
    flavor: 'Suaviza cada golpe.'
  },
  'ghost-of-the-mainframe': {
    name: 'Fantasma Digital del Servidor Central',
    text: 'Al entrar: un aliado Mejorado propio al azar gana Sigilo.',
    flavor: 'Vive donde el código se olvidó de mirar.'
  },
  'ghoul-of-mercy': {
    name: 'Necrófago de la Cripta',
    text: 'Al morir: los otros No Muertos ganan +2 de ataque.',
    flavor: 'Solo come lo que ya está perdido.'
  },
  'gideons-hammer': {
    name: 'Martillo de Gideon',
    text: 'Cuando el héroe ataca con él: los Inventores ganan +1 de ataque y +1 de vida.',
    flavor: 'A vapor y con opiniones propias.'
  },
  'gleaming-wyvern': {
    name: 'Guiverno Reluciente',
    text: 'Al entrar: gana +1 de ataque y +1 de vida por cada otro Draco propio. Al morir: hace 4 de daño de arcano a un aliado enemigo al azar.'
  },
  'glitched-glitch': {
    name: 'Glitch Corrupto',
    text: 'Al atacar: un aliado Mejorado propio al azar gana +1 de ataque y +1 de vida.'
  },
  'glitched-plan': {
    name: 'Plan Corrupto',
    text: 'Toma una carta al azar de la mano del rival.',
    flavor: 'En la simulación funcionaba.'
  },
  'glyptodon-of-the-volcano': {
    name: 'Gliptodonte del Volcán',
    text: 'Al morir: invoca dos Cachorros Dientes de Sable.',
    flavor: 'Una fortaleza ambulante con el corazón caliente.'
  },
  'gorraks-cave-bear': {
    name: 'Oso Cavernario de Gorrak',
    text: 'Cuando entra otra Fiera propia: gana +1 de ataque y +1 de vida. Al empezar cada fase: gana +1 de ataque y +1 de vida.'
  },
  'gorraks-recurve-bow': {
    name: 'Arco Recurvo de Gorrak',
    text: 'Al equiparlo: los Saurios ganan +1 de ataque y +2 de vida.'
  },
  'grave-hound-of-grace': {
    name: 'Sabueso de Tumba del Ocaso',
    text: 'Cuando muere otro aliado propio: gana +1 de ataque.',
    flavor: 'Cuida a los muertos para que descansen.'
  },
  'grave-pact': {
    name: 'Pacto de la Tumba',
    text: 'Sacrifica a un aliado propio: un aliado enemigo al azar recibe tanto daño de sombra como su ataque.'
  },
  'grave-tyrant': {
    name: 'Tirano de la Tumba',
    text: 'Al entrar: gana +1 de ataque por cada 2 cartas de la pila (hasta +8).'
  },
  'great-cog': {
    name: 'Gran Engranaje',
    text: 'Mientras haya 3 o más artefactos propios: los ataques de los aliados hacen 1 de daño más.',
    ability: { name: 'Girar', text: 'Un artefacto propio al azar con usos gana 1 uso.' }
  },
  'griffin-of-the-last-stand': {
    name: 'Grifo de la Última Defensa',
    text: 'Al entrar: pone el primer Coloso del mazo arriba de todo. Al atacar: gana +1 de ataque.'
  },
  'grim-collector': {
    name: 'Coleccionista Sombrío',
    text: 'Al terminar cada fase: hace 1 de daño de sombra a cada aliado enemigo herido.'
  },
  'grim-shot': {
    name: 'Disparo Sombrío',
    text: 'Hace 2 de daño de sombra a un slot enemigo, +2 por cada Horror propio.'
  },
  'grim-skeleton': {
    name: 'Esqueleto Sombrío',
    text: 'Al atacar: gana +1 de ataque esta fase por cada 5 cartas de la pila.',
    flavor: 'No sonríe. Solo lo parece.'
  },
  'grimoire-of-curses': {
    name: 'Grimorio de Maldiciones',
    text: 'Los ataques de los aliados del rival hacen 2 de daño menos.',
    flavor: 'Cada página es una promesa de desgracia.'
  },
  'guard-of-the-ancestors': {
    name: 'Guardia de los Ancestros',
    text: 'La armadura gana +4 de durabilidad, los aliados se curan 4 y roba una carta.',
    flavor: 'Los muertos montan guardia por los vivos.'
  },
  'guard-of-the-warlord': {
    name: 'Guardia del Caudillo',
    text: 'El arma gana +2 de ataque y +2 de durabilidad.',
    flavor: 'Nadie toca a la gente del señor de la guerra.'
  },
  'guardian-spirit': { name: 'Espíritu Guardián', flavor: 'Protege a quienes no pueden protegerse.' },
  'halberd-of-valor': {
    name: 'Alabarda del Valor',
    text: 'Los ataques del héroe con ella hacen 3 de daño más a los aliados.',
    flavor: 'Largo alcance, leyenda más larga.'
  },
  'hallowed-battle-cry': {
    name: 'Grito de Guerra Consagrado',
    text: 'Un aliado propio gana +2 de ataque, +2 de vida y Represalia.',
    flavor: 'La oyen los vivos y los muertos.'
  },
  'hallowed-deserter': {
    name: 'Desertor Consagrado',
    text: 'Al entrar: los otros aliados se curan 3 y ganan Represalia.'
  },
  'hallowed-dream-reader': {
    name: 'Lectora de Sueños Consagrada',
    text: 'Al entrar: los otros Oráculos ganan +1 de ataque y +2 de vida.'
  },
  'hallowed-revenant': {
    name: 'Aparecido Hueco',
    text: 'Al entrar: hace 1 de daño de sombra al héroe enemigo por cada No-muerto propio.'
  },
  'harpoon-of-the-ambush': {
    name: 'Arpón de la Emboscada',
    text: 'Cuando el héroe ataca a un aliado con él: ese aliado no puede atacar en la próxima fase.',
    flavor: 'Lanzado desde los juncos, sentido en los huesos.'
  },
  'harpoon-of-the-quarry': {
    name: 'Arpón de la Presa',
    text: 'Al equiparla: hace 4 de daño a un aliado enemigo al azar. La Represalia de tu héroe con ella no le gasta durabilidad.',
    flavor: 'Con púas para la presa más grande.'
  },
  'hatchet-of-dawn': {
    name: 'Hachuela del Alba',
    text: 'Cuando el héroe ataca con ella: los aliados se curan 1.',
    flavor: 'Corta las últimas sombras de la noche.'
  },
  'healing-amulet': {
    name: 'Amuleto Sanador',
    text: 'Poder mágico +1. Al empezar cada fase: los aliados se curan 1.',
    flavor: 'Tibio al tacto, incluso en invierno.'
  },
  'healing-muster': {
    name: 'Leva Sanadora',
    text: 'Invoca un Espíritu Guardián.',
    flavor: 'Reuní a los heridos. Devolvé soldados.'
  },
  'healing-prayer': {
    name: 'Plegaria Sanadora',
    text: 'El héroe se cura 10 y gana 1 de energía.',
    flavor: 'Dicha en voz baja, oída en todas partes.'
  },
  'heart-of-the-volcano': {
    name: 'Corazón del Volcán',
    text: 'Hace 3 de daño de fuego a todos los aliados enemigos y 5 de daño de fuego al héroe enemigo.',
    flavor: 'Todavía late, una vez cada cien años.'
  },
  'herald-of-first-light': {
    name: 'Heraldo de la Corte Salvaje',
    text: 'Al entrar: pone en la mano el primer aliado de la pila.'
  },
  'heros-laurel': {
    name: 'Laurel del Héroe',
    text: 'Adjunta a un aliado propio: gana +3 de ataque y +3 de vida, y el rival no le puede adjuntar cartas.',
    flavor: 'Una leyenda empieza cuando la multitud corea.'
  },
  'hex-of-dawn': {
    name: 'Maleficio del Alba',
    text: 'Se adjunta a un aliado enemigo: tiene -3 de ataque. Cuando muere, el héroe se cura 5.',
    flavor: 'Una maldición que solo funciona de día.'
  },
  'hex-of-lightning': {
    name: 'Maleficio del Relámpago',
    text: 'Aturde a un aliado enemigo y le hace 2 de daño de rayo. Rápida.',
    flavor: 'Maldecí al cielo y te maldice de vuelta.'
  },
  'hex-of-runes': {
    name: 'Maleficio de las Runas',
    text: 'Devuelve un aliado enemigo a la mano de su dueño y aturde a un aliado enemigo al azar. Rápida.'
  },
  'hex-of-steel': { name: 'Maleficio de Acero', text: 'Congela a un aliado enemigo y a los aliados a su lado.' },
  'hex-of-the-enchanted-wood': {
    name: 'Maleficio del Bosque Encantado',
    text: 'Devuelve un aliado enemigo que cueste 3 o menos a la mano de su dueño. Rápida.',
    flavor: 'Los árboles recuerdan quién los taló.'
  },
  'hex-of-the-hunt': {
    name: 'Maleficio de la Cacería',
    text: 'Hace 4 de daño de hielo a cada aliado enemigo congelado.'
  },
  'hex-of-the-oracle': {
    name: 'Maleficio del Oráculo',
    text: 'Se adjunta a un aliado enemigo: cuando muere, un aliado al azar de la pila vuelve al juego.',
    flavor: 'Ella vio tu debilidad hace mucho.'
  },
  'hex-of-thorns': {
    name: 'Maleficio de Espinas',
    text: 'Congela a un aliado enemigo al azar.',
    flavor: 'Cada paso cuesta un poco de sangre.'
  },
  'hex-of-weakness': {
    name: 'Maleficio de Debilidad',
    text: 'Un aliado enemigo no puede atacar en la próxima fase. El héroe propio recibe 1 de daño de sombra. Rápida.'
  },
  'hollow-vision': {
    name: 'Visión Hueca',
    text: 'Consumir 2 (destierra 2 cartas de la pila). Roba 2 cartas.',
    flavor: 'Muestra lo que falta.'
  },
  'hollow-void-spawn': {
    name: 'Engendro del Vacío Hueco',
    text: 'Al entrar: si la pila de descarte tiene 6 cartas o más, gana +2 de ataque y +2 de vida. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Curar', text: 'Un aliado propio se cura 6.' }
  },
  'holo-decoy': { name: 'Señuelo Holográfico', flavor: 'Dispárenle. No le molesta.' },
  'holo-mech': { name: 'Mecha Holográfico', text: 'Al atacar: si está Mejorado, gana +3 de ataque esta fase.' },
  'holo-secret': {
    name: 'Secreto Holográfico',
    text: 'Los aliados Mejorados ganan +2 de ataque y se curan 4.',
    flavor: 'Encriptado dos veces, susurrado una.'
  },
  'hoplite-conscript': { name: 'Conscripto Hoplita', flavor: 'Ayer campesino. Hoy, un muro.' },
  'hostile-firmware': {
    name: 'Firmware Hostil',
    text: 'Destruye todos los adjuntos de un aliado enemigo y le hace 3 de daño por cada uno.'
  },
  'hostile-takeover': {
    name: 'Adquisición Hostil',
    text: 'Cuando el rival invoca un aliado: lo aturde y roba 2 cartas.',
    flavor: 'Leé la letra chica. La escribió él.'
  },
  'hour-hand-hammer': {
    name: 'Martillo de la Aguja Horaria',
    text: 'Cuando el héroe ataca con él: se ganan 2 Cronos esta fase.',
    flavor: 'Cada golpe adelanta un poco la hora.'
  },
  'hourglass-of-ice': {
    name: 'Reloj de Arena de Hielo',
    text: 'Se ganan 2 Cronos en esta fase y congela a un aliado enemigo al azar. Instantánea.',
    flavor: 'El tiempo se congela, grano por grano.'
  },
  'hourglass-of-storms': {
    name: 'Reloj de Arena de Tormentas',
    text: 'El héroe gana 1 de energía y se gana 1 Chronos en esta fase. Instantánea.',
    flavor: 'Su arena está hecha de rayos.'
  },
  'hourglass-shard-of-borrowed-hours': {
    name: 'Esquirla de Reloj de las Horas Prestadas',
    text: 'Se gana 1 Chronos en esta fase por cada carta en la mano (hasta 4). Instantánea.',
    flavor: 'Una astilla de tiempo, filosa en las dos puntas.'
  },
  'hungry-banner': {
    name: 'Estandarte Hambriento',
    text: 'Al empezar cada fase: hace 3 de daño de hielo a un aliado enemigo al azar. (3 usos)',
    ability: { name: 'Festín', text: 'Un aliado propio gana +1 de ataque y +2 de vida.' }
  },
  'hungry-blessing': {
    name: 'Bendición Hambrienta',
    text: 'Se adjunta a un aliado propio: gana +1 de ataque y +3 de vida. Cuando se activa una trampa propia: ese aliado gana +1 de ataque y +1 de vida.'
  },
  'hungry-cave-painter': {
    name: 'Pintora de Cuevas Hambrienta',
    text: 'Cuando entra otro Cavernario propio: gana +1 de ataque y +1 de vida. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Pintura Rupestre', text: 'Roba el primer Cavernario del mazo.' }
  },
  'hunters-snare': {
    name: 'Lazo del Cazador',
    text: 'Cuando se invoca un aliado enemigo: queda como Presa.',
    flavor: 'La selva marca a los suyos.'
  },
  huntmistress: {
    name: 'Señora de la Caza',
    text: 'Al entrar: pone la primera trampa del mazo arriba de todo.',
    flavor: 'Sabe dónde está cada lazo de la selva.'
  },
  'hydra-of-the-senate': {
    name: 'Hidra del Senado',
    text: 'Al morir: invoca 2 Conscriptos Hoplitas.',
    ability: { name: 'A las Armas', text: 'Invoca un Conscripto Hoplita.' }
  },
  'ilyra-starweaver': {
    name: 'Ilyra Starweaver',
    text: 'Lluvia de Estrellas (3): hace 4 de daño de arcano a 3 slots enemigos distintos. Poder mágico +1 (los hechizos hacen 1 de daño más).',
    flavor: 'Lee el futuro en las constelaciones, y después lo reescribe.',
    ability: { name: 'Lluvia de Estrellas', text: 'Hace 4 de daño de arcano a 3 slots enemigos distintos.' }
  },
  'ilyras-slash': {
    name: 'Tajo de Ilyra',
    text: 'Hace 6 de daño arcano a un slot enemigo, +2 por cada aliado enemigo congelado.'
  },
  'imperial-arsenal': {
    name: 'Arsenal Imperial',
    text: 'Roba la primera arma o armadura del mazo.'
  },
  'imperial-charioteer': {
    name: 'Auriga Imperial',
    text: 'Al morir: los Legionarios ganan +1 de ataque y +1 de vida.'
  },
  'imperial-haruspex': {
    name: 'Arúspice Imperial',
    text: 'Al atacar: los aliados a su lado ganan +1 de ataque esta fase.'
  },
  'imperial-horn': {
    name: 'Cuerno Imperial',
    text: 'Invoca un Conscripto Hoplita.',
    flavor: 'Cuando suena, el imperio marcha.'
  },
  'implant-clinic': {
    name: 'Clínica de Implantes',
    text: 'Al empezar cada fase: un aliado Mejorado propio al azar se cura 4 y gana +1 de ataque. (3 usos)',
    ability: { name: 'Cirugía', text: 'Un aliado propio se cura 4.' }
  },
  'implant-of-spirits': {
    name: 'Implante de los Espíritus',
    text: 'Se adjunta a un aliado propio: gana +2 de ataque y Robo de vida. Cuando muere, este implante vuelve a la mano.'
  },
  'implant-of-the-quarry': {
    name: 'Implante de la Presa',
    text: 'Se adjunta a un aliado propio: gana +1 de ataque y +2 de vida.'
  },
  'infiltrator-of-midnight': {
    name: 'Infiltradora de Medianoche',
    text: 'Cuando entra otro Hacker propio: gana Rápido.',
    ability: { name: 'Hackeo', text: 'El héroe enemigo pierde 1 de energía.' }
  },
  'infiltrator-of-static': {
    name: 'Infiltrador de Estática',
    text: 'Al atacar a un aliado con un adjunto: gana +4 de ataque esta fase.'
  },
  'infiltrator-of-the-ambush': {
    name: 'Infiltradora de la Emboscada',
    text: 'Al entrar: destruye el arma enemiga.',
    flavor: 'Para cuando la ves, ya terminó.'
  },
  'infiltrator-of-the-silent-trail': {
    name: 'Infiltrador del Rastro Silencioso',
    text: 'Al morir: el héroe enemigo pierde 2 de energía.',
    flavor: 'No se mueve una hoja cuando pasa.'
  },
  'insight-of-still-waters': {
    name: 'Revelación de las Aguas Quietas',
    text: 'Roba una carta. Si no hay aliados propios, el héroe gana 1 de energía.',
    flavor: 'El agua quieta muestra el futuro más claro.'
  },
  'insight-of-the-warlord': {
    name: 'Revelación del Caudillo',
    text: 'Roba el primer Coloso o la primera arma del mazo.'
  },
  'iris-shadehunter': {
    name: 'Iris Cazasombras',
    text: 'Su sigilo no se pierde al atacar.',
    flavor: 'Solo la vas a ver en los registros.'
  },
  'iron-gorgon': {
    name: 'Gorgona de Hierro',
    text: 'Al entrar: pone la primera arma del mazo arriba de todo. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Inspirar', text: 'Un aliado propio gana +1 de ataque y +2 de vida.' }
  },
  'iron-mark': {
    name: 'Marca de Hierro',
    text: 'Se adjunta a un aliado enemigo: al terminar cada fase, pierde 1 de ataque.',
    flavor: 'Marcado una vez, perseguido para siempre.'
  },
  'iron-terminal': {
    name: 'Terminal de Hierro',
    text: 'Al empezar cada fase: la armadura gana +1 de durabilidad y los aliados se curan 1. (4 usos)',
    flavor: 'Hardware viejo, todavía peligroso.'
  },
  'ironsteam-exosuit': { name: 'Exotraje Ironsteam', text: 'Al empezar cada fase: se gana 1 Cronos en esta fase.' },
  'javelin-of-the-wilds': {
    name: 'Jabalina de lo Salvaje',
    text: 'Cuando el héroe ataca con ella: el aliado al que golpea queda como Presa.',
    flavor: 'Lanzada por la selva, atrapada por nadie.'
  },
  'jetpack-courier': {
    name: 'Mensajera a Reacción',
    text: 'Mientras tenga 2 o más adjuntos, tiene Volador.',
    ability: { name: 'Camuflaje', text: 'Gana Sigilo.' }
  },
  'kades-cleaver': {
    name: 'Cuchilla de Plasma de Kade',
    text: 'Cuando el héroe ataca con ella: los Sicarios ganan +1 de ataque esta fase.',
    flavor: 'El orden, de un corte por vez.'
  },
  'kades-courier': {
    name: 'Mensajera de Kade',
    text: 'Al entrar: hace 1 de daño al héroe enemigo por cada Sicario propio. Al atacar: hace 3 de daño al héroe enemigo.'
  },
  'kazhuls-brontosaur': {
    name: 'Brontosaurio de Kazhul',
    text: 'Al entrar: los otros Saurios ganan +2 de ataque y +2 de vida. Al empezar cada fase: gana +1 de ataque y +1 de vida.'
  },
  'kazhuls-longbow': {
    name: 'Arco Largo de Kazhul',
    text: 'Cuando el héroe ataca con él: los Cavernarios ganan +1 de ataque.'
  },
  'keen-eyed-blight': {
    name: 'Plaga de Ojo Certero',
    text: 'Envenena a un aliado enemigo (1) por cada 2 cartas de la pila (hasta 5).',
    flavor: 'La podredumbre encuentra primero el punto débil.'
  },
  'keen-eyed-crossbow': {
    name: 'Ballesta de Ojo Certero',
    text: 'Cuando un ataque del héroe con ella mata a un aliado: roba una carta.',
    flavor: 'Ve el hueco en cada armadura.'
  },
  'keen-eyed-daze': {
    name: 'Aturdimiento de Ojo Certero',
    text: 'Devuelve a un aliado enemigo a la mano de su dueño y congela a otro. Rápida.'
  },
  'keen-eyed-hide': { name: 'Piel Curtida de Ojo Certero', flavor: 'Curtida por un cazador que nunca falló.' },
  'keen-eyed-secret': {
    name: 'Secreto de Ojo Certero',
    text: 'Un aliado enemigo no puede atacar en esta fase. Rápida.',
    flavor: 'Los mejores cazadores no dicen nada.'
  },
  'kill-switch': {
    name: 'Interruptor de Apagado',
    text: 'Se adjunta a un aliado enemigo: no puede usar su habilidad.'
  },
  'kite-shield-of-iron': { name: 'Escudo Cometa de Hierro', flavor: 'Hierro simple. Simplemente irrompible.' },
  'kite-shield-of-rage': {
    name: 'Escudo Cometa de la Ira',
    text: 'Al equiparlo: los Colosos ganan Protector.',
    flavor: 'Golpealo y te devuelve el golpe más fuerte.'
  },
  'kora-wildfang': {
    name: 'Kora Wildfang',
    text: 'Disparo Explorador (3): hace 6 de daño de viento a un slot enemigo y roba una carta; el aliado alcanzado queda como Presa. Cuando se activa una trampa propia, el héroe gana 1 de energía.',
    flavor: 'La jungla le enseñó una regla: disparar primero.',
    ability: {
      name: 'Disparo Explorador',
      text: 'Hace 6 de daño de viento a un slot enemigo y roba una carta; el aliado alcanzado queda como Presa.'
    }
  },
  'koras-blowgun': {
    name: 'Cerbatana de Kora',
    text: 'Cuando el héroe ataca con ella: el aliado al que golpea queda como Presa y recibe 2 de veneno.'
  },
  'koras-hunting-call': {
    name: 'Llamado de Caza de Kora',
    text: 'Todos los aliados enemigos quedan como Presa. Las Bestias ganan +2 de ataque en esta fase. Instantánea.'
  },
  'labrys-of-the-labyrinth': {
    name: 'Labrys del Laberinto',
    text: 'Al equiparla: aturde a un aliado enemigo al azar.',
    flavor: 'Dos filos, una sola salida.'
  },
  'lamplighter-of-the-crossroads': {
    name: 'Farolero de la Encrucijada',
    text: 'Al morir: invoca una Chispa de la Grieta. Al entrar: los aliados a su lado ganan +2 de vida.'
  },
  'lamplighter-of-the-dawnbell': {
    name: 'Farolero de la Campana del Alba',
    text: 'Al entrar: los otros aliados se curan 5.',
    flavor: 'Cada amanecer empieza con su pequeña llama.'
  },
  'lamplighter-of-the-wanderer': {
    name: 'Farolera del Errante',
    text: 'Al entrar: los otros Errantes ganan +1 de ataque y +1 de vida.'
  },
  'lamplighter-of-thorns': {
    name: 'Farolero de Espinas',
    text: 'Al morir: hace 5 de daño a un aliado enemigo al azar.',
    flavor: 'Sus faroles arden en los matorrales más oscuros.'
  },
  'lance-of-mana': {
    name: 'Lanza de Maná',
    text: 'Hace 9 de daño arcano a un aliado enemigo congelado, o 3 si no lo está.',
    flavor: 'Magia pura, lanzada como una jabalina.'
  },
  'lance-of-runes': {
    name: 'Lanza de las Runas',
    text: 'Hace 3 de daño arcano a un aliado enemigo, +2 por cada Mago propio.',
    flavor: 'Cada runa suma un motivo para doler.'
  },
  'lance-of-the-wilds': {
    name: 'Lanza de lo Salvaje',
    text: 'Hace 4 de daño a un slot enemigo, o 9 con Panoplia.',
    flavor: 'Tallada en un árbol que alcanzó un rayo.'
  },
  'lantern-of-flame': {
    name: 'Farol de Llamas',
    text: 'Al empezar cada fase: hace 2 de daño de fuego al héroe enemigo por cada otro artefacto propio. (2 usos)',
    ability: { name: 'Llamarada', text: 'Hace 3 de daño de fuego al héroe enemigo.' }
  },
  'lantern-of-the-foundry': {
    name: 'Farol de la Fundición',
    text: 'Al empezar cada fase: invoca un Dron de Engranajes. (2 usos)'
  },
  'lantern-of-the-wanderer': {
    name: 'Farol del Errante',
    text: 'Al empezar cada fase: el arma gana +1 de durabilidad. (3 usos)',
    ability: { name: 'Avivar', text: 'El arma propia gana +1 de durabilidad.' }
  },
  'lantern-staff-of-mercy': {
    name: 'Bastón Farol de la Misericordia',
    text: 'Cuando el héroe ataca con él: un aliado propio al azar se cura 4.',
    flavor: 'Su luz encuentra a los perdidos y a los heridos.'
  },
  'lantern-staff-of-renewal': {
    name: 'Bastón Farol de la Renovación',
    text: 'Cuando el héroe ataca con él: los aliados Protectores se curan 2.',
    flavor: 'Su luz recuerda cómo eran las cosas.'
  },
  'lantern-staff-of-the-dawnbell': {
    name: 'Bastón Farol de la Campana del Alba',
    text: 'Al equiparlo: los Magos ganan Robo de vida.',
    flavor: 'Ilumina el camino hacia la mañana.'
  },
  'laureled-dream-reader': {
    name: 'Lectora de Sueños Laureada',
    text: 'Al entrar: con Panoplia, los otros aliados ganan +1 de ataque y +1 de vida.',
    flavor: 'Lee los sueños del imperio y corrige los malos.'
  },
  'laureled-sentinel': {
    name: 'Centinela Laureado',
    text: 'Al entrar: pone el primer Coloso del mazo arriba de todo.'
  },
  'lava-jackal': {
    name: 'Chacal de Lava',
    text: 'Al morir: si lo mató un aliado enemigo, ese aliado es destruido; si lo mató el héroe enemigo, le hace 2 de daño de fuego.',
    flavor: 'Matalo y te lleva con él.'
  },
  'learned-cryomancer': {
    name: 'Criomante Erudito',
    text: 'Al entrar: hace 4 de daño de hielo a cada aliado enemigo.'
  },
  'learned-mist': { name: 'Neblina Erudita', text: 'Al entrar: quema a un aliado enemigo al azar (5).' },
  'learned-wyvern': {
    name: 'Guiverno Erudito',
    text: 'Cuando entra otro Draco propio: gana +1 de ataque y +1 de vida.'
  },
  'leech-of-lost-time': {
    name: 'Sanguijuela del Tiempo Perdido',
    text: 'Se adjunta a un aliado enemigo: tiene -1 de ataque. Al empezar cada fase: recibe 1 de daño de sombra y los aliados se curan 1.'
  },
  'leech-of-mercy': {
    name: 'Sanguijuela de la Misericordia',
    text: 'Se adjunta a un aliado enemigo: cada daño que recibe es 3 mayor.',
    flavor: 'Se lleva el dolor. Y un poco más.'
  },
  'leech-of-runes': {
    name: 'Sanguijuela de las Runas',
    text: 'Se adjunta a un aliado enemigo: cada vez que recibe daño, los aliados se curan 1.',
    flavor: 'Se alimenta de magia, runa por runa.'
  },
  'leech-of-the-quarry': {
    name: 'Sanguijuela de la Presa',
    text: 'Se adjunta a un aliado enemigo: no puede atacar.',
    flavor: 'Bebe mientras corrés.'
  },
  'legate-varro': {
    name: 'Legado Varro',
    text: 'Testudo (4): hasta el final de esta fase, los aliados reciben 2 de daño menos y el daño propio al héroe y a los aliados enemigos es 3 mayor. Instantánea. Panoplia (el héroe tiene arma y armadura): los ataques de los Legionarios hacen 1 de daño más.',
    flavor: 'Aguantó la línea en más siglos de los que puede contar.',
    ability: {
      name: 'Testudo',
      text: 'Hasta el final de esta fase, los aliados reciben 2 de daño menos y el daño propio al héroe y a los aliados enemigos es 3 mayor.'
    }
  },
  'legion-shield': {
    name: 'Escudo de la Legión',
    text: 'Al equiparla, y mientras está: los Legionarios ganan +2 de vida.',
    flavor: 'Un escudo, cien hermanos detrás.'
  },
  'legion-smith': {
    name: 'Herrero de la Legión',
    text: 'Al entrar: el arma y la armadura ganan +1 de durabilidad cada una.',
    ability: { name: 'Forjar', text: 'El arma y la armadura propias ganan +1 de durabilidad cada una.' }
  },
  'legion-war-banner': {
    name: 'Estandarte de la Legión',
    text: 'Los ataques de los aliados hacen 2 de daño más. Al jugarlo, si no hay aliados propios: roba una carta.',
    flavor: 'Levantalo, y vendrán.'
  },
  'leviathan-of-frozen-time': {
    name: 'Leviatán del Tiempo Congelado',
    text: 'Al entrar: congela a todos los aliados enemigos.',
    flavor: 'Por donde nada en el cielo, el instante se detiene.'
  },
  'lich-apprentice': {
    name: 'Aprendiz de Liche',
    text: 'Al entrar: si la pila tiene 10 cartas o más, hace 4 de daño de sombra al héroe enemigo.'
  },
  'lich-of-the-hollow-bell': {
    name: 'Liche de la Campana Hueca',
    text: 'Al entrar: un aliado al azar de la pila vuelve al juego. Al morir: un aliado al azar de la pila vuelve al juego.',
    flavor: 'Cuando la campana suena, los muertos responden.'
  },
  'lightbringer-squire': {
    name: 'Escudero Portaluz',
    text: 'Al entrar: hace 2 de daño de luz al héroe enemigo y 2 a un aliado enemigo al azar.'
  },
  'lone-wolf-pelt': {
    name: 'Piel del Lobo Solitario',
    text: 'Adjúntala a tu héroe: al empezar cada fase, si no hay aliados propios, tu héroe se cura 3.',
    flavor: 'La manada ya no está. El lobo sí.'
  },
  'lonely-howl': {
    name: 'Aullido Solitario',
    text: 'Al empezar cada fase, si no hay aliados propios: hace 3 de daño al héroe enemigo. (6 usos)',
    flavor: 'Solo, pero nunca en silencio.'
  },
  'longbow-of-the-hawk': {
    name: 'Arco Largo del Halcón',
    text: 'Cuando el héroe ataca a una Presa con él: gana +1 de durabilidad.',
    flavor: 'Ve más lejos que su arquero.'
  },
  'longbow-of-the-silent-trail': {
    name: 'Arco Largo del Rastro Silencioso',
    text: 'Al equiparlo: envenena a un aliado enemigo al azar (2).',
    flavor: 'La flecha llega antes que el sonido.'
  },
  'lost-chrononaut': {
    name: 'Crononauta Perdido',
    flavor: 'Partió en el año 3000. Todavía no lo encuentra.',
    ability: { name: 'Recordar', text: 'Mezcla el último aliado de la pila en el mazo.' }
  },
  'lost-stance': {
    name: 'Postura Perdida',
    text: 'El arma y la armadura ganan +3 de durabilidad cada una.',
    flavor: 'Fuera del tiempo, nunca fuera de equilibrio.'
  },
  'lost-vision': {
    name: 'Visión Perdida',
    text: 'Roba 3 cartas y después descarta 2 al azar.',
    flavor: 'Un vistazo a un siglo que nadie vivió.'
  },
  'loyal-charioteer': {
    name: 'Auriga Leal',
    text: 'Al entrar: los aliados a su lado ganan Protector.',
    flavor: 'Los caballos confían en él. La legión también.',
    ability: { name: 'Formación', text: 'Un aliado propio gana Protector.' }
  },
  'loyal-gorgon': {
    name: 'Gorgona Leal',
    text: 'Al entrar: hace 1 de daño de luz al héroe enemigo por cada Coloso propio.'
  },
  'lucky-blessing': {
    name: 'Bendición Afortunada',
    text: 'El héroe se cura 12. Si hay una trampa propia puesta, el héroe gana 2 de energía.',
    flavor: 'La suerte es una habilidad, según los afortunados.'
  },
  'lucky-shrine': {
    name: 'Santuario Afortunado',
    text: 'Al empezar cada fase: hace 3 de daño de sombra al héroe enemigo y 1 al propio. (3 usos)',
    ability: { name: 'Tentar la Suerte', text: 'El héroe propio recibe 3 de daño de sombra. Roba una carta.' }
  },
  'lucky-stasis': {
    name: 'Estasis Afortunada',
    text: 'Devuelve a un aliado enemigo congelado a la mano de su dueño y roba una carta. Rápida.'
  },
  'luminous-resurrection': {
    name: 'Resurrección Luminosa',
    text: 'Un aliado al azar de la pila de descarte vuelve al juego y los aliados se curan 3. Lenta.'
  },
  'luminous-squire': { name: 'Escudero Luminoso', text: 'Al morir: los aliados ganan +1 de ataque y +1 de vida.' },
  'machinist-of-brass': {
    name: 'Maquinista de Latón',
    text: 'Su habilidad se paga con energía (⚡).',
    ability: { name: 'Inspirar', text: 'Un aliado propio gana +1 de ataque y +2 de vida.' }
  },
  'machinist-of-the-foundry': {
    name: 'Maquinista de la Fundición',
    text: 'Al entrar: los otros Inventores ganan Escudo.',
    flavor: 'Si hace tic tac, él lo arregla.'
  },
  'magma-brute-of-mana': {
    name: 'Bruto de Magma de Maná',
    text: 'Al empezar cada fase: si no quedan cartas en la mano, roba una carta.'
  },
  'magma-brute-of-the-long-road': {
    name: 'Bruto de Magma del Largo Camino',
    text: 'Al morir: los Elementales ganan +1 de ataque y +1 de vida.'
  },
  'malachar-the-unmade': {
    name: 'Malachar el Deshecho',
    text: 'Escarcha del Deshecho (5), un hechizo: congela a cada aliado enemigo. Cuando se juega un hechizo propio, hace 1 de daño de sombra al héroe enemigo.',
    flavor: 'Se deshizo a sí mismo para ver qué hay más allá del tiempo.',
    ability: {
      name: 'Escarcha del Deshecho',
      text: 'Un hechizo: congela a cada aliado enemigo.'
    }
  },
  'malachars-blast': {
    name: 'Estallido de Malachar',
    text: 'Hace 10 de daño de sombra a un slot enemigo; si mata a un aliado, roba 2 cartas.'
  },
  'mammoth-of-the-hunt': {
    name: 'Mamut de la Cacería',
    text: 'Cuando entra otra Fiera propia: gana +1 de ataque y +1 de vida. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Inspirar', text: 'Un aliado propio gana +1 de ataque y +2 de vida.' }
  },
  'mana-bound-mine': {
    name: 'Mina Atada al Maná',
    text: 'Cuando el enemigo usa una habilidad: congela a un aliado enemigo al azar.'
  },
  'mana-bound-pyromancer': {
    name: 'Piromante Atada al Maná',
    text: 'Al entrar: pone la primera habilidad del mazo arriba de todo.'
  },
  'manacle-of-the-hawk': {
    name: 'Grillete del Halcón',
    text: 'Se adjunta a un aliado enemigo: cada vez que ataca, pierde 2 de ataque.'
  },
  'map-of-the-long-road': {
    name: 'Mapa del Largo Camino',
    text: 'Destruye el arma enemiga. El héroe gana 1 de energía por cada punto de ataque que tenía. Rápida.',
    flavor: 'Los caminos se mueven. El mapa se mueve con ellos.'
  },
  'map-of-the-wanderer': {
    name: 'Mapa del Errante',
    text: 'Los aliados con 3 de ataque o menos ganan +3 de ataque en esta fase. Instantánea.',
    flavor: 'Siempre señala donde no estás.'
  },
  'marble-fury': {
    name: 'Furia de Mármol',
    text: 'Un aliado propio con Protector gana +7 de ataque esta fase. Instantánea.',
    flavor: 'Fría como el mármol, dura como un emperador.'
  },
  'mark-of-the-doomed': {
    name: 'Marca del Condenado',
    text: 'Se adjunta a un aliado enemigo: al empezar cada fase, le hace 2 de daño de sombra. Cuando muere: invoca un Esqueleto Alzado.'
  },
  'master-forger': {
    name: 'Maestro Forjador',
    text: 'La última arma o armadura de la pila vuelve a la mano.',
    flavor: 'En su fragua, nada roto queda roto.'
  },
  'matriarch-of-the-last-herd': {
    name: 'Matriarca de la Última Manada',
    text: 'Al entrar: los otros aliados propios ganan +1 de ataque y +2 de vida. Los aliados propios se curan 3.',
    flavor: 'Donde ella pisa, la manada la sigue. Donde pisa la manada, no queda nada en pie.'
  },
  'maw-of-the-endless-night': {
    name: 'Fauces de la Noche Eterna',
    text: 'Al atacar: gana +3 de ataque y se cura 3.',
    flavor: 'Cada mordida le da más hambre.'
  },
  'maw-the-elder-rex': {
    name: 'Fauces, el Rex Anciano',
    text: 'Al entrar: un aliado enemigo al azar queda como Presa y recibe 7 de daño de tierra.',
    flavor: 'Más viejo que la jungla, y con más hambre.'
  },
  'memory-core': { name: 'Núcleo de Memoria', text: 'Se adjunta a un aliado propio: cuando muere, roba 2 cartas.' },
  'mending-of-light': {
    name: 'Remedio de la Luz',
    text: 'El héroe se cura 9.',
    flavor: 'La luz llena primero las grietas.'
  },
  'mending-of-mercy': {
    name: 'Remedio de la Misericordia',
    text: 'El héroe y los aliados se curan 5.',
    flavor: 'La misericordia también cura a quien la da.'
  },
  'mercenary-of-borrowed-hours': {
    name: 'Mercenaria de las Horas Prestadas',
    text: 'Al entrar: el héroe gana 1 de energía. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Golpe', text: 'Hace 6 de daño de tiempo a un slot enemigo.' }
  },
  'mercenary-of-the-crossroads': {
    name: 'Mercenario de la Encrucijada',
    text: 'Al entrar: la armadura enemiga pierde 2 de durabilidad.',
    flavor: 'Leal al que pague, en el siglo que sea.'
  },
  'mercenary-of-the-wanderer': {
    name: 'Mercenaria del Errante',
    text: 'Al empezar cada fase: los otros Errantes se curan 2.',
    ability: { name: 'Vendar', text: 'Un aliado propio se cura 4.' }
  },
  'midnight-bargain': {
    name: 'Trato de Medianoche',
    text: 'El héroe propio recibe 3 de daño de sombra. Roba el primer aliado del mazo.'
  },
  'midnight-chrome-brawler': {
    name: 'Peleadora Cromada de Medianoche',
    text: 'Después de recibir daño: si está Mejorado, gana +2 de ataque.'
  },
  'midnight-countermeasure': {
    name: 'Contramedida de Medianoche',
    text: 'Cuando el rival usa una habilidad: hace 4 de daño de sombra al héroe enemigo.'
  },
  'midnight-daze': {
    name: 'Aturdimiento de Medianoche',
    text: 'Aturde por dos fases a un aliado enemigo de costo 3 o menos. Rápida.',
    flavor: 'Demasiadas luces, muy poco tiempo.'
  },
  'midnight-insignia': {
    name: 'Insignia de Medianoche',
    text: 'Se adjunta a un aliado propio: gana +1 de ataque y Rápido. Al empezar cada fase, gana +1 de ataque y +1 de vida.'
  },
  'midnight-mech': { name: 'Mecha de Medianoche', text: 'Al entrar: pone el primer Cíborg del mazo arriba de todo.' },
  'might-of-iron': {
    name: 'Fuerza de Hierro',
    text: 'Un aliado propio gana +4 de ataque en esta fase y Barrido. Instantánea.',
    flavor: 'Fuerza forjada, no heredada.'
  },
  'might-of-light': {
    name: 'Fuerza de lo Salvaje',
    text: 'Las Hadas ganan +2 de ataque y +3 de vida.',
    flavor: 'Hasta las sombras se corren.'
  },
  'might-of-lost-time': {
    name: 'Fuerza del Tiempo Perdido',
    text: 'Los aliados ganan +3 de ataque esta fase. Instantánea.',
    flavor: 'Poder prestado de héroes olvidados.'
  },
  'might-of-the-long-road': {
    name: 'Fuerza del Largo Camino',
    text: 'Un aliado propio gana +3 de ataque, +4 de vida y Embestida. Instantánea.',
    flavor: 'Cada milla recorrida fortalece el brazo.'
  },
  'might-of-the-tar-pits': {
    name: 'Fuerza de los Pozos de Brea',
    text: 'Un aliado propio gana +2 de ataque y Sigilo.',
    flavor: 'Fuerza de la tierra negra y profunda.'
  },
  'might-of-the-vanguard': {
    name: 'Fuerza de la Vanguardia',
    text: 'Los aliados al lado de un aliado propio ganan +3 de ataque esta fase. Instantánea.',
    flavor: 'La primera línea es donde empiezan las leyendas.'
  },
  'might-of-the-warlord': {
    name: 'Fuerza del Caudillo',
    text: 'Un aliado propio gana +5 de ataque en esta fase y recibe 2 de daño de sombra. Instantánea.',
    flavor: 'Su fuerza fluye a cada soldado.'
  },
  'might-of-valor': {
    name: 'Fuerza del Valor',
    text: 'Un aliado propio gana +4 de ataque en esta fase. Instantánea.',
    flavor: 'Los corazones valientes golpean más fuerte.'
  },
  'molten-slag-automaton': {
    name: 'Autómata de Escoria Fundida',
    text: 'Sus espinas son de fuego: queman a quien lo ataca.',
    flavor: 'Tocalo una vez. Solo una.'
  },
  'moonlit-basilisk': {
    name: 'Basilisco Lunar',
    text: 'Al morir: hace 4 de daño de fuego a un aliado enemigo al azar.'
  },
  'moonlit-battlemage': {
    name: 'Mago de Batalla Lunar',
    text: 'Cuando entra otro Hechicero propio: gana +1 de ataque.',
    ability: { name: 'Chispa', text: 'Hace 2 de daño de arcano a un slot enemigo.' }
  },
  'moonlit-wisp': {
    name: 'Fuego Fatuo Lunar',
    text: 'Al entrar: devuelve a la mano de su dueño a un aliado enemigo al azar de costo 2 o menos.'
  },
  'morgrath-lich-abbot': {
    name: 'Morgrath, el Abad Liche',
    text: 'Alzamiento Impío (4): el último aliado propio que fue derrotado vuelve al juego. Cuando muere otro aliado propio, hace 2 de daño de sombra a un aliado enemigo al azar.',
    flavor: 'Rezó por la vida eterna. Algo le contestó.',
    ability: {
      name: 'Alzamiento Impío',
      text: 'El último aliado propio que fue derrotado vuelve al juego.'
    }
  },
  'morgraths-blast': {
    name: 'Estallido de Morgrath',
    text: 'Hace 8 de daño de sombra a un slot enemigo. Después Consumir 2; si lo hace, roba 2 cartas.'
  },
  'morgraths-satyr': {
    name: 'Sátiro de Morgrath',
    text: 'Al entrar: gana +1 de ataque y +1 de vida por cada otra Hada propia. Al morir: hace 6 de daño de sombra a un aliado enemigo al azar.'
  },
  'morning-star-pilgrim': {
    name: 'Peregrina del Lucero',
    text: 'Al morir: los aliados se curan 3 y ganan +1 de vida.'
  },
  'nameless-saddle': {
    name: 'Montura Sin Nombre',
    text: 'Se adjunta a un aliado propio: gana +2 de ataque y +3 de vida. Cuando ese aliado ataca: gana +1 de ataque.'
  },
  'nanite-swarm': {
    name: 'Enjambre de Nanitos',
    text: 'Se adjunta a un aliado propio: al empezar cada fase, se cura 3.'
  },
  'neon-mech': { name: 'Mecha de Neón', text: 'Al atacar: hace 2 de daño de rayo al héroe enemigo.' },
  'neon-thug': {
    name: 'Matón de Neón',
    text: 'Al empezar cada fase: si está Mejorado, hace 2 de daño a un aliado enemigo al azar.',
    flavor: 'Se vence el alquiler. Y tus dientes también.'
  },
  'net-of-ice': {
    name: 'Red de Hielo',
    text: 'Cuando se invoca un aliado enemigo: lo congela durante 2 fases y queda como Presa.',
    flavor: 'Atrapa y conserva.'
  },
  'net-of-the-pack': {
    name: 'Red de la Jauría',
    text: 'Cuando se invoca un aliado enemigo: le hace 6 de daño y las Bestias ganan +1 de ataque.',
    flavor: 'La jauría empuja, la red atrapa.'
  },
  'net-of-the-quarry': {
    name: 'Red de la Presa',
    text: 'Cuando se invoca un aliado enemigo: le hace 3 de daño y pasa a ser Presa.',
    flavor: 'Lo que cae, se queda.'
  },
  'net-of-the-volcano': {
    name: 'Red del Volcán',
    text: 'Cuando se invoca un aliado enemigo: hace 4 de daño de fuego a él y a los aliados a su lado.',
    flavor: 'Tejida con lava y paciencia.'
  },
  'netrunner-of-the-grid': {
    name: 'Corredora de Red de la Red',
    text: 'Al entrar: los otros Hackers ganan +1 de ataque y +1 de vida.'
  },
  'netrunner-of-the-pack': {
    name: 'Corredora de Red de la Jauría',
    text: 'Al entrar: el héroe enemigo pierde 1 de energía por cada Hacker propio.',
    flavor: 'Caza en paquetes de datos, no en manadas.'
  },
  'neural-hijack': {
    name: 'Secuestro Neural',
    text: 'Un aliado enemigo ataca a su propio héroe y después es destruido.',
    flavor: 'Tu soldado. Mis órdenes.'
  },
  'neural-implant': {
    name: 'Implante Neural',
    text: 'Se adjunta a un aliado propio: gana +1 de ataque, +1 de vida y Rápido.'
  },
  'night-ambusher': {
    name: 'Emboscador Nocturno',
    text: 'Sus ataques a un aliado herido hacen 3 de daño más. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Golpe Bajo', text: 'Aturde a un aliado enemigo.' }
  },
  'night-prowler-suit': {
    name: 'Traje de Merodeador Nocturno',
    text: 'Cuando el ataque del héroe le pega al héroe enemigo: le saca una carta al azar de la mano al rival.',
    flavor: 'Cada bolsillo es una puerta abierta.'
  },
  'nightmare-of-the-abyss': { name: 'Pesadilla del Abismo', text: 'Al entrar: envenena al héroe enemigo (3).' },
  'nightmare-of-the-void': {
    name: 'Pesadilla del Vacío',
    text: 'Al morir: los Horrores ganan +1 de ataque y +1 de vida. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Pesadilla', text: 'Envenena a un aliado enemigo (2).' }
  },
  'nightwire-net': {
    name: 'Red Nightwire',
    text: 'Cuando ataca un aliado enemigo: cancela el ataque y lo destruye.'
  },
  'nocturnal-call': {
    name: 'Llamado Nocturno',
    text: 'Invoca un Cachorro de Dientes de Sable.',
    flavor: 'La noche tiene oídos, y escucha.'
  },
  'nocturnal-idol': {
    name: 'Ídolo Nocturno',
    text: 'Al empezar cada fase: Consumir 1; si lo hace, hace 3 de daño de sombra al héroe enemigo.'
  },
  'nocturnal-shot': {
    name: 'Disparo Nocturno',
    text: 'Hace 5 de daño de sombra a un slot enemigo, +2 por cada Errante propio.'
  },
  'nocturnal-vest': {
    name: 'Chaleco Nocturno',
    text: 'Al equiparla: el héroe enemigo pierde 2 de energía.',
    flavor: 'Más oscuro que la noche en la que se esconde.'
  },
  'null-edge': {
    name: 'Filo Nulo',
    text: 'Cuando el héroe golpea a un aliado con él y no lo mata: ese aliado pierde todo su ataque.',
    flavor: 'No corta la carne. Corta las ganas de pelear.'
  },
  'nymph-of-grace': { name: 'Ninfa del Pantano', text: 'Al entrar: los otros aliados ganan +2 de vida.' },
  'nymph-of-the-ancestors': { name: 'Ninfa de los Ancestros', text: 'Al morir: invoca un Espíritu Guardián.' },
  'nymph-of-the-tower': {
    name: 'Ninfa de la Torre',
    text: 'Canalizar: cuando se lanza un hechizo propio, se cura 3.',
    flavor: 'Le canta al musgo de las piedras viejas.',
    ability: { name: 'Rocío', text: 'Un aliado propio se cura 5.' }
  },
  'nysas-bow': {
    name: 'Arco de Nysa',
    text: 'Cuando el héroe ataca a una Presa con él: hace 2 de daño al héroe enemigo.'
  },
  'nyx-hollowsong': {
    name: 'Nyx Hollowsong',
    text: 'Debilitación Total (5): todos los aliados enemigos tienen -3 de ataque. Cuando muere un aliado enemigo con una maldición, el héroe se cura 3.',
    flavor: 'Su canto llega a los muertos. Siempre vuelven a escuchar.',
    ability: { name: 'Debilitación Total', text: 'Todos los aliados enemigos tienen -3 de ataque.' }
  },
  'nyxs-idol': {
    name: 'Ídolo de Nyx',
    text: 'Al empezar cada fase: los aliados se curan 2 y cada aliado enemigo con una maldición recibe 1 de daño de sombra.'
  },

  'nyxs-lantern-of-return': {
    name: 'Farol del Retorno de Nyx',
    text: 'Al empezar cada fase: Consumir 3; si lo hace, un aliado al azar de la pila vuelve al juego.'
  },
  'oath-of-the-dawn': { name: 'Juramento del Alba', text: 'Los aliados ganan Represalia.' },
  'obelisk-of-flame': {
    name: 'Obelisco de Llamas',
    text: 'Al empezar cada fase: quema a un aliado enemigo al azar (2). (3 usos)'
  },
  'obelisk-of-the-grave': {
    name: 'Obelisco de la Tumba',
    text: 'Su habilidad se paga con energía (⚡). Cuando muere un aliado propio: el héroe gana 1 de energía. (4 usos)',
    ability: { name: 'Retorno', text: 'Mezcla el último aliado de la pila en el mazo.' }
  },
  'offering-lamb': {
    name: 'Cordero del Sacrificio',
    text: 'Sacrifica un aliado propio: roba tantas cartas como su costo (hasta 3).',
    flavor: 'Los dioses comen. Las páginas pasan.'
  },
  'oiled-clockmaker': {
    name: 'Relojera Aceitada',
    text: 'Cuando entra otro Inventor propio: la armadura gana +1 de durabilidad.'
  },
  'oiled-monolith': {
    name: 'Monolito Aceitado',
    text: 'Cuando entra un Autómata propio: gana +1 de ataque y +2 de vida.'
  },
  'old-blessing': {
    name: 'Bendición Vieja',
    text: 'Los aliados se curan 4. Roba la primera trampa del mazo.',
    flavor: 'Más vieja que los dioses que la dieron.'
  },
  'old-cartographer': {
    name: 'Cartógrafo Viejo',
    text: 'Al morir: pone el primer aliado del mazo arriba de todo. Su habilidad se paga con energía (⚡).',
    flavor: 'Dibujó la Grieta antes de que se abriera.',
    ability: { name: 'Mapa', text: 'Roba el primer aliado del mazo.' }
  },
  'old-chrononaut': {
    name: 'Crononauta Vieja',
    text: 'Al entrar: si hay menos aliados propios que enemigos, se ganan 2 Cronos en esta fase.',
    flavor: 'Recuerda el mañana mejor que el ayer.'
  },
  'old-potion': {
    name: 'Poción Vieja',
    text: 'Aturde a un aliado enemigo. Rápida.',
    flavor: 'La etiqueta se borró hace siglos.'
  },
  'old-tusk': {
    name: 'Viejo Cicatriz, el Entelodonte',
    text: 'Al empezar cada fase: las otras Bestias se curan 3.',
    flavor: 'El compañero más viejo de Ooma, y el más pesado.'
  },
  'omnigears-gyrocopter': {
    name: 'Girocóptero de Omnigear',
    text: 'Al entrar: las otras Aeronaves ganan +2 de ataque y +2 de vida.'
  },
  'omnigears-hammer': {
    name: 'Martillo de Omnigear',
    text: 'Cuando el héroe ataca con él: invoca un Dron de Engranajes.',
    flavor: 'Calibrado al nanómetro, empuñado con furia.'
  },
  'ooma-bonewhisper': {
    name: 'Ooma Bonewhisper',
    text: 'Crecimiento Ancestral (4): un aliado propio gana +5 de ataque y +6 de vida. Al empezar cada fase, los aliados se curan 2.',
    flavor: 'Los huesos de los ancestros hablan. Ella escucha.',
    ability: { name: 'Crecimiento Ancestral', text: 'Un aliado propio gana +5 de ataque y +6 de vida.' }
  },
  'oomas-banner': {
    name: 'Estandarte de Ooma',
    text: 'Al empezar cada fase: un aliado enemigo al azar queda como Presa.'
  },
  'oomas-spirit-snare': {
    name: 'Lazo Espiritual de Ooma',
    text: 'Cuando un aliado enemigo ataca: cancela el ataque, queda como Presa e invoca un Cachorro Dientes de Sable.'
  },
  'open-grimoire': {
    name: 'Grimorio Abierto',
    text: 'Roba el primer hechizo del mazo.'
  },
  'optic-implant': { name: 'Implante Óptico', text: 'Se adjunta a un aliado propio: gana +1 de ataque y A distancia.' },
  'orb-of-flame': {
    name: 'Orbe de Llamas',
    text: 'Cuando el héroe ataca con él: quema al objetivo (3).',
    flavor: 'Un pequeño sol que obedece.'
  },
  'orb-of-storms': {
    name: 'Orbe de Tormentas',
    text: 'Cuando el héroe ataca con él: hace 2 de daño de rayo a un aliado enemigo al azar.',
    flavor: 'Una tormenta en un frasco, sin el frasco.'
  },
  'ossuary-altar': {
    name: 'Altar del Osario',
    text: 'Cuando muere un aliado enemigo que tenía una maldición: hace 3 de daño de sombra al héroe enemigo. (3 usos)'
  },
  'ossuary-knight': {
    name: 'Caballero Osario',
    text: 'Su habilidad se paga con energía (⚡).',
    flavor: 'Lo enterraron con su espada, y se la quedó.',
    ability: { name: 'Furia de Hueso', text: 'Gana +4 de ataque en esta fase.' }
  },
  'overclock-chip': {
    name: 'Chip de Sobrecarga',
    text: 'Se adjunta a un aliado propio: gana +3 de ataque. Al terminar cada fase, recibe 1 de daño.'
  },
  'overclock-gadget': {
    name: 'Sobrecarga Total',
    text: 'Destruye todos los artefactos: por cada uno, hace 2 de daño al héroe enemigo y roba una carta (hasta 3 cartas).'
  },
  'overclock-hacker': {
    name: 'Hacker Sobrecargada',
    text: 'Los aliados Mejorados (con un implante) tienen Sigilo hasta que atacan.',
    ability: { name: 'Ocultar', text: 'Un aliado propio gana Sigilo.' }
  },
  'overclocked-piston-titan': {
    name: 'Titán de Pistones Acelerado',
    text: 'Al terminar cada fase: recibe 2 de daño y gana +2 de ataque.'
  },
  'overdriven-sentry-bot': {
    name: 'Robot Centinela Sobrecargado',
    text: 'Al terminar cada fase: los aliados Mejorados se curan 2.'
  },
  'pain-for-power': {
    name: 'Dolor por Poder',
    text: 'Destruye a un aliado propio. Roba 2 cartas y el héroe gana 2 de energía.'
  },
  'pale-voidcaller': {
    name: 'Invocador del Vacío Pálido',
    text: 'Al entrar: Consumir 3; si lo hace, gana +5 de ataque y +5 de vida.',
    flavor: 'Cuando habla, la oscuridad responde.'
  },
  'pale-zealot': {
    name: 'Fanático Pálido',
    text: 'Al entrar: pone el primer Cultista del mazo arriba de todo. Al morir: hace 3 de daño de sombra al héroe enemigo.'
  },
  'panopticon-feed': {
    name: 'Señal del Panóptico',
    text: 'Aturde a un aliado enemigo al azar.',
    flavor: 'Sonreí. Siempre estás en cámara.'
  },
  'parasite-code': {
    name: 'Código Parásito',
    text: 'Se adjunta a un aliado enemigo: tiene -2 de ataque, y su héroe pierde 1 de energía al empezar cada fase.'
  },
  'patchwork-armor-of-lost-time': {
    name: 'Armadura de Retazos del Tiempo Perdido',
    text: 'Cuando un artefacto propio sale del juego: esta armadura gana +1 de durabilidad.',
    flavor: 'Una placa romana, una manga samurái, una hebilla del futuro.'
  },
  'patented-tick': {
    name: 'Tic Patentado',
    text: 'Destruye un artefacto propio: el héroe gana tanta energía como su costo. Instantánea.',
    flavor: 'Patente en trámite desde 1887.'
  },
  'patented-tripwire': {
    name: 'Cable Trampa Patentado',
    text: 'Cuando el rival invoca un aliado: le hace 7 de daño.',
    flavor: 'Modelo 7. Los modelos 1 al 6 atraparon a sus inventores.'
  },
  'patient-bard': {
    name: 'Barda Paciente',
    text: 'Al entrar: pone el primer adjunto del mazo arriba de todo.',
    flavor: 'Espera el momento perfecto para cantar.'
  },
  'patient-sabertooth': {
    name: 'Dientes de Sable Paciente',
    text: 'Al entrar: invoca un Cachorro de Dientes de Sable. Al morir: hace 8 de daño a un aliado enemigo al azar.'
  },
  'patient-sabotage': {
    name: 'Sabotaje Paciente',
    text: 'El arma enemiga pierde 1 de durabilidad por cada artefacto propio. Rápida.'
  },
  'patient-vest': {
    name: 'Chaleco Paciente',
    text: 'Todo daño que reciben los aliados Mejorados es 1 menor.',
    flavor: 'Espera, igual que quien lo lleva.'
  },
  'pegasus-of-still-waters': {
    name: 'Pegaso de las Aguas Quietas',
    text: 'Al entrar: devuelve un aliado enemigo que cueste 2 o menos a la mano de su dueño.',
    flavor: 'Solo bebe de lagos que reflejan las estrellas.'
  },
  'pegasus-of-the-tower': {
    name: 'Pegaso de la Torre',
    text: 'Al entrar: pone la primera Hada del mazo arriba de todo.',
    ability: { name: 'Bendición', text: 'Un aliado propio se cura 4.' }
  },
  'phalanx-oath': {
    name: 'Juramento de la Falange',
    text: 'Al empezar cada fase: los aliados se curan 1.',
    flavor: 'Juntos resistimos. Solos caemos.',
    ability: { name: 'Juramento', text: 'Un aliado propio gana Protector.' }
  },
  'phalanx-of-bronze': {
    name: 'Falange de Bronce',
    text: 'Sus ataques hacen 2 de daño más por cada aliado a su lado.',
    flavor: 'Un escudo es un muro. Doce son un imperio.'
  },
  'phalanx-of-steel': { name: 'Falange de Acero', text: 'Al entrar: si hay otro Legionario propio, gana Protector.' },
  'phalanx-of-the-legion': {
    name: 'Falange de la Legión',
    text: 'Al entrar: los otros Legionarios ganan +1 de ataque y +2 de vida.',
    flavor: 'La columna de la legión, el muro del enemigo.'
  },
  'phalanx-of-the-warlord': {
    name: 'Falange del Caudillo',
    text: 'Al atacar: gana +2 de ataque y el héroe propio recibe 1 de daño de sombra.',
    flavor: 'Se mueven como uno y no cae ninguno.'
  },
  'pickaxe-of-borrowed-hours': {
    name: 'Pico de las Horas Prestadas',
    text: 'Cuando el héroe ataca con ella: se gana 1 Cronos esta fase.',
    flavor: 'Cava a través del tiempo en lugar de la piedra.'
  },
  'pickaxe-of-lost-time': {
    name: 'Pico del Tiempo Perdido',
    text: 'Los ataques del héroe con ella hacen 2 de daño más por cada artefacto propio (hasta +6).',
    flavor: 'Extrae las horas que nadie usa.'
  },
  'pilgrim-of-dawn': {
    name: 'Peregrino del Alba',
    text: 'Al entrar: el héroe pierde su veneno y su quemadura, y los aliados se curan 3.'
  },
  'pilgrim-of-dusk': {
    name: 'Peregrina del Largo Camino',
    text: 'Al entrar: el rival descarta una carta al azar y el héroe propio recibe 3 de daño de sombra.'
  },
  'pilgrim-of-ice': {
    name: 'Peregrino de Hielo',
    text: 'Al entrar: congela a un aliado enemigo al azar. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Aturdir', text: 'Aturde a un aliado enemigo.' }
  },
  'pilgrim-of-the-crossroads': {
    name: 'Peregrino de la Encrucijada',
    text: 'Al entrar: se gana 1 Cronos en esta fase. Al morir: invoca una Chispa de la Grieta. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Inspirar', text: 'Un aliado propio gana +1 de ataque y +2 de vida.' }
  },
  'pit-of-iron': {
    name: 'Foso de Hierro',
    text: 'Cuando se invoca un aliado enemigo: lo aturde y le hace 3 de daño de tierra.',
    flavor: 'El fondo está más lejos de lo que parece.'
  },
  'pit-of-spirits': {
    name: 'Foso de los Espíritus',
    text: 'Cuando el rival usa una habilidad: hace 5 de daño de luz a cada aliado enemigo que sea Presa.'
  },
  'pixie-of-spirits': {
    name: 'Hadita de los Espíritus',
    text: 'Al entrar: hace 1 de daño de luz al héroe enemigo por cada Hada propia.'
  },
  'pixie-of-the-ancestors': {
    name: 'Hadita de los Ancestros',
    text: 'Al morir: pone la primera Hada del mazo arriba de todo.'
  },
  'plague-bearer': {
    name: 'Portador de la Plaga',
    text: 'Al empezar cada fase: hace 1 de daño de sombra a cada aliado enemigo que tenga una maldición.'
  },
  'plasma-arm': {
    name: 'Brazo de Plasma',
    text: 'Se adjunta a un aliado propio: gana +3 de ataque y sus ataques hacen daño de rayo.'
  },
  'plasma-colossus': {
    name: 'Coloso de Plasma',
    text: 'Su habilidad se paga con energía (⚡).',
    flavor: 'Su cañón se calienta como un sol.',
    ability: { name: 'Cañón de Plasma', text: 'Hace 8 de daño de fuego a un slot enemigo.' }
  },
  'plate-of-rage': {
    name: 'Coraza de la Ira',
    text: 'Al empezar cada fase: si el héroe tiene un arma, hace 1 de daño al héroe enemigo.',
    flavor: 'La furia es el mejor remache.'
  },
  'plate-of-steel': { name: 'Coraza de Acero', flavor: 'Acero viejo, promesas más viejas.' },
  'plate-of-the-last-stand': {
    name: 'Coraza de la Última Defensa',
    text: 'Al equiparla: si el héroe tiene un arma, roba 2 cartas.',
    flavor: 'La usan los que no van a dar un paso atrás.'
  },
  'plating-of-mana': {
    name: 'Blindaje de Maná',
    text: 'Se adjunta a un aliado propio: gana +5 de vida, y todo daño que recibe es 2 menor.'
  },
  'poisoned-gift': {
    name: 'Regalo Envenenado',
    text: 'Cada jugador roba 3 cartas.',
    flavor: 'Todos reciben un regalo. No todos lo quieren.'
  },
  'portable-workshop': {
    name: 'Taller Portátil',
    text: 'Al empezar cada fase: pone el primer artefacto del mazo arriba de todo. (2 usos)',
    ability: { name: 'Ensamblar', text: 'Invoca un Dron de Engranajes. Gasta 1 uso.' }
  },
  'praetor-sabina': {
    name: 'Pretora Sabina',
    text: 'Al entrar: los otros aliados ganan +2 de ataque.',
    flavor: 'Leal a la corona, la lleve quien la lleve.'
  },
  'prayer-of-renewal': { name: 'Plegaria de Renovación', text: 'Los aliados se curan por completo.' },
  'precise-clockmaker': {
    name: 'Relojero Preciso',
    text: 'Al entrar: se gana 1 Cronos esta fase por cada artefacto propio.',
    flavor: 'Nunca llega tarde. No lo permite.'
  },
  'pressure-valve': {
    name: 'Válvula de Presión',
    text: 'Al empezar cada fase: si hay 5 artefactos propios o más, hace 3 de daño al héroe enemigo.'
  },
  'prismatic-battlemage': {
    name: 'Mago de Batalla Prismático',
    text: 'Al morir: los Hechiceros ganan +1 de ataque y +1 de vida. Al entrar: el héroe gana 1 de energía.'
  },
  'prophet-of-the-labyrinth': {
    name: 'Profetisa del Laberinto',
    text: 'Al empezar cada fase: el héroe gana 1 de energía. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Inspirar', text: 'Un aliado propio gana +1 de ataque y +2 de vida.' }
  },
  'prototype-zero': {
    name: 'Prototipo Cero',
    text: 'Al entrar: invoca 2 Drones de Engranajes.',
    flavor: 'La primera máquina que construyó Omnigear. La única que conservó.'
  },
  'proud-gorgon': {
    name: 'Gorgona Orgullosa',
    text: 'Al entrar: invoca un Conscripto Hoplita. Al atacar: hace 2 de daño a un aliado enemigo al azar.'
  },
  'pulse-blaster': {
    name: 'Bláster de Pulso',
    text: 'Mientras haya un aliado propio Mejorado (con un implante): los ataques hacen 2 de daño más.'
  },
  'purge-protocol-bot': {
    name: 'Bot de Protocolo de Purga',
    text: 'Al entrar: destruye todos los adjuntos de los aliados enemigos.'
  },
  'queen-static': {
    name: 'Reina Estática',
    text: 'Interferencia (4): el rival descarta de inmediato 1 carta al azar (2 si tiene más de 2 cartas en la mano). Al final de cada fase, hace 2 de daño de rayo al héroe enemigo.',
    flavor: 'Vive en el ruido entre los canales.',
    ability: {
      name: 'Interferencia',
      text: 'El rival descarta de inmediato 1 carta al azar (2 si tiene más de 2 cartas en la mano).'
    }
  },
  'queen-statics-blowgun': {
    name: 'Pistola de Arco de la Reina Estática',
    text: 'Cuando el héroe ataca con ella: el héroe enemigo pierde 1 de energía.'
  },
  'queen-statics-gunslinger': {
    name: 'Pistolero de la Reina Estática',
    text: 'Al morir: los Sicarios ganan +1 de ataque y +1 de vida. Al terminar cada fase: hace 1 de daño de rayo al héroe enemigo.'
  },
  'radiant-fury': {
    name: 'Furia Radiante',
    text: 'Un aliado propio gana +2 de ataque esta fase y se cura 4. Instantánea.',
    flavor: 'La ira sagrada brilla fuerte.'
  },
  'radiant-halo': {
    name: 'Halo Radiante',
    text: 'Al empezar cada fase: con Panoplia, el héroe se cura 3.',
    flavor: 'Una luz que se niega a apagarse.'
  },
  'radiant-insignia': {
    name: 'Insignia Radiante',
    text: 'Se adjunta a un aliado propio: gana +2 de vida.',
    flavor: 'Llevada con orgullo, brilla con propósito.'
  },
  'radiant-stance': {
    name: 'Postura Radiante',
    text: 'La armadura gana +3 de durabilidad y el héroe se cura 5.',
    flavor: 'Quedate en la luz y no te muevas.'
  },
  'radiant-zombie': {
    name: 'Zombi Pálido',
    text: 'Al entrar: los otros No Muertos ganan +2 de vida.',
    flavor: 'Bendecido por error.'
  },
  'rally-of-grace': {
    name: 'Arenga de la Gracia',
    text: 'Los aliados al lado de un aliado propio ganan +1 de ataque y +3 de vida.',
    flavor: 'Reúnanse en la luz.'
  },
  'rally-of-light': {
    name: 'Arenga de la Luz',
    text: 'Los Legionarios ganan +3 de ataque esta fase. Instantánea.',
    flavor: 'Reúnanse, hijos del alba.'
  },
  'rally-of-lost-time': {
    name: 'Arenga del Tiempo Perdido',
    text: 'Un aliado propio gana +2 de ataque esta fase; si es un Legionario, también gana +2 de vida. Instantánea.',
    flavor: 'Soldados de todas las eras responden al llamado.'
  },
  'rally-of-steel': {
    name: 'Arenga de Acero',
    text: 'Los Colosos ganan +1 de ataque y +2 de vida.',
    flavor: 'Alcen las espadas. Alcen la voz.'
  },
  'rally-of-the-arcanum': {
    name: 'Arenga del Arcano',
    text: 'Un aliado propio que tenga un adjunto gana +6 de ataque esta fase. Instantánea.',
    flavor: '¡Magos a la torre! ¡Traigan sus libros!'
  },
  'rally-of-the-hawk': {
    name: 'Arenga del Halcón',
    text: 'Un aliado propio gana +2 de ataque y +2 de vida por cada aliado propio a su lado. Instantánea.',
    flavor: 'El halcón vuela en círculos. Los cazadores se reúnen.'
  },
  'rally-of-the-hunt-moon': {
    name: 'Arenga de la Luna de Caza',
    text: 'Las Bestias ganan +2 de ataque y +2 de vida. Instantánea.',
    flavor: 'Bajo la luna de caza, la tribu es una.'
  },
  'rally-of-the-labyrinth': {
    name: 'Arenga del Laberinto',
    text: 'El aliado con menos ataque gana +5 de ataque esta fase. Instantánea.',
    flavor: 'Perdidos en el laberinto, reencontrados en la pelea.'
  },
  'rally-of-the-volcano': {
    name: 'Arenga del Volcán',
    text: 'Un aliado propio gana +4 de ataque en esta fase y Rápido. Instantánea.',
    flavor: 'La montaña ruge y la tribu responde.'
  },
  'rally-of-valor': {
    name: 'Arenga del Valor',
    text: 'Un aliado propio gana +1 de ataque y +1 de vida, o +2 y +2 con Panoplia.',
    flavor: 'El valor es contagioso.'
  },
  'raptor-hatchling': { name: 'Cría de Raptor', flavor: 'Nació con hambre.' },
  'recirculation-core': {
    name: 'Núcleo de Recirculación',
    text: '',
    flavor: 'Nada se pierde. Todo se reconstruye.',
    ability: { name: 'Reciclar', text: 'Mezcla el último aliado de la pila en el mazo, y el héroe se cura 4.' }
  },
  'reckless-berserker': {
    name: 'Berserker Temerario',
    text: 'Al atacar: gana +2 de ataque en esta fase y el héroe propio recibe 2 de daño de sombra.'
  },
  'recruit-of-the-warlord': {
    name: 'Recluta del Caudillo',
    text: 'Al entrar: pone la primera arma del mazo arriba de todo.'
  },
  'reflex-booster': {
    name: 'Potenciador de Reflejos',
    text: 'Se adjunta a un aliado propio: cada vez que ataca, gana +2 de ataque esta fase.'
  },
  'rejuvenation-pod': {
    name: 'Cápsula de Rejuvenecimiento',
    text: 'Cuando entra un Autómata propio: gana +2 de vida.',
    flavor: 'Entra roto, sale como nuevo.',
    ability: { name: 'Reconstruir', text: 'Mezcla el último Autómata de la pila en el mazo.' }
  },
  'rekindled-hope': { name: 'Esperanza Reavivada', text: 'El último aliado propio que murió vuelve al juego.' },
  'relentless-fury': {
    name: 'Furia Implacable',
    text: 'Un aliado propio gana +3 de ataque esta fase, o +6 si es el único aliado. Instantánea.',
    flavor: 'No se detiene. No se cansa.'
  },
  'relentless-hitman': {
    name: 'Asesina a Sueldo Implacable',
    text: 'Al morir: los otros Sicarios ganan +2 de ataque.',
    flavor: 'Nunca falla un plazo.'
  },
  'relentless-rune': {
    name: 'Runa Implacable',
    text: 'Se adjunta a un aliado enemigo: al empezar cada fase, lo congela.'
  },
  'relic-of-the-ancestors': {
    name: 'Reliquia de los Ancestros',
    text: 'Al empezar cada fase: los aliados se curan 1 y hace 1 de daño de luz al héroe enemigo.'
  },
  'repair-bay': {
    name: 'Taller de Reparación',
    text: 'Al empezar cada fase: los aliados se curan 2. (3 usos)',
    ability: { name: 'Reparación', text: 'Un aliado propio se cura 5.' }
  },
  'respite-of-mercy': {
    name: 'Respiro de la Misericordia',
    text: 'Un aliado propio se cura 12 y gana Represalia.',
    flavor: 'Un respiro entre batallas es un regalo.'
  },
  'respite-of-renewal': {
    name: 'Respiro de la Renovación',
    text: 'El héroe se cura 9, o 18 si tiene menos de la mitad de su vida.',
    flavor: 'Descansá. La guerra puede esperar.'
  },
  'respite-of-the-crossroads': {
    name: 'Respiro de la Encrucijada',
    text: 'El héroe se cura 6 y pierde su veneno y su quemadura.',
    flavor: 'Todos los caminos terminan en una fogata.'
  },
  'restless-banner': {
    name: 'Estandarte Inquieto',
    text: 'Al empezar cada fase: hace 3 de daño a un aliado enemigo al azar. (3 usos)'
  },
  'restless-deserter': {
    name: 'Desertora Inquieta',
    text: 'Al entrar: el héroe gana 1 de energía.',
    flavor: 'Ella dejó la guerra. La guerra no la dejó a ella.',
    ability: { name: 'Desertar', text: 'El héroe propio gana 1 de energía.' }
  },
  'restless-icicle': {
    name: 'Carámbano Inquieto',
    text: 'Al entrar: congela a todos los aliados enemigos con 3 de ataque o menos.'
  },
  'restless-ration': {
    name: 'Ración Inquieta',
    text: 'Un aliado propio gana +3 de ataque y se cura 5. Instantánea.',
    flavor: 'Comida del futuro. Sabe a pasado.'
  },
  'restless-wanderer': {
    name: 'Vagabundo Inquieto',
    text: 'Al empezar cada fase: un aliado propio al azar se cura 3.',
    flavor: 'Dormir es para los que tienen un solo siglo.'
  },
  'retreat-order': {
    name: '¡Retirada!',
    text: 'Devuelve un aliado enemigo a la mano de su dueño. Rápida.',
    flavor: 'Vivir para pelear otra hora.'
  },
  'ridge-render': {
    name: 'Rasgadora del Monte',
    text: 'Al atacar a un aliado que sobrevive: ese aliado pierde todo su ataque.',
    flavor: 'No mata a la bestia. La quiebra.'
  },
  'rift-spark': { name: 'Chispa de la Grieta', flavor: 'Un pedacito de la Grieta, muy vivo.' },
  'rift-titan': {
    name: 'Titán de la Grieta',
    text: 'Al entrar: hace 3 de daño a cada aliado enemigo. Al morir: hace 6 de daño al héroe enemigo.',
    flavor: 'La Grieta se abrió, y algo salió caminando.'
  },
  'rift-touched-idol': {
    name: 'Ídolo Tocado por la Grieta',
    text: 'Al empezar cada fase: los aliados Protectores propios ganan +3 de vida. (3 usos)',
    flavor: 'Venerado en siete eras a la vez.'
  },
  'rift-touched-squire': {
    name: 'Escudera Tocada por la Grieta',
    text: 'Al morir: el rival descarta una carta al azar.',
    flavor: 'Sirve a un caballero de otro siglo.'
  },
  'rift-touched-wanderer': {
    name: 'Vagabundo Tocado por la Grieta',
    text: 'Su habilidad se paga con energía (⚡).',
    ability: { name: 'Aturdir', text: 'Aturde a un aliado enemigo.' }
  },
  'risen-skeleton': { name: 'Esqueleto Alzado', flavor: 'La muerte fue solo una siesta larga.' },
  'rite-of-ashes': {
    name: 'Rito de las Cenizas',
    text: 'Consumir 4 (destierra 4 cartas de la pila). El último aliado de la pila vuelve al juego con +2 de ataque y +2 de vida.'
  },
  'ritual-dagger': {
    name: 'Daga Ritual',
    text: 'Al equiparla: sacrifica un aliado propio (el que elija, o el más débil); gana tanto ataque como tenía ese aliado.'
  },
  'ritualist-of-ash': {
    name: 'Ritualista de Ceniza',
    text: 'Al entrar: sacrifica al otro aliado más débil: si lo hace, roba 2 cartas.'
  },
  'riveted-blessing': {
    name: 'Bendición Remachada',
    text: 'Se adjunta a un aliado propio: gana +1 de ataque y +2 de vida por cada artefacto propio.'
  },
  'riveted-tick': {
    name: 'Tic Remachado',
    text: 'Se ganan 4 Cronos en esta fase. Instantánea.',
    flavor: 'Cada remache, un segundo ganado.'
  },
  'rod-of-ruin': {
    name: 'Vara de la Ruina',
    text: 'Al equiparla: los Dracos ganan +2 de ataque y +2 de vida.',
    flavor: 'Todo lo que toca envejece.'
  },
  'rot-wave': {
    name: 'Ola de Podredumbre',
    text: 'Hace 2 de daño de sombra a cada aliado enemigo, +1 por cada 5 cartas de la pila.'
  },
  'rotting-eye-of-nothing': {
    name: 'Ojo de la Nada Putrefacto',
    text: 'Al entrar: los otros Horrores ganan +1 de ataque y +1 de vida.'
  },
  'rotting-hierophant': {
    name: 'Hierofante Putrefacto',
    text: 'Al morir: invoca un Esqueleto Alzado.',
    flavor: 'Predica el evangelio de la putrefacción.',
    ability: { name: 'Ritual', text: 'El héroe propio recibe 3 de daño de sombra. Invoca un Esqueleto Alzado.' }
  },
  'rotting-zombie': {
    name: 'Zombi Putrefacto',
    text: 'Al entrar: hace 1 de daño de sombra al héroe enemigo por cada No-muerto propio. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Golpe', text: 'Hace 5 de daño de sombra a un slot enemigo.' }
  },
  'runic-pyromancer': {
    name: 'Piromante Rúnica',
    text: 'Al entrar: pone el primer Hechicero del mazo arriba de todo. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Curar', text: 'Un aliado propio se cura 5.' }
  },
  'rusty-sabotage': {
    name: 'Sabotaje Oxidado',
    text: 'La armadura enemiga pierde 3 de durabilidad. Rápida.',
    flavor: 'Un poco de agua en los engranajes rinde mucho.'
  },
  'ryns-mace': {
    name: 'Bastón de Plasma de Ryn',
    text: 'Cuando el héroe ataca con ella: un Hacker propio al azar gana Sigilo.',
    flavor: 'Zumba con cada golpe.'
  },
  'sabertooth-cub': { name: 'Cachorro de Dientes de Sable', flavor: 'Colmillos chicos, planes grandes.' },
  'salve-of-the-wanderer': {
    name: 'Ungüento del Errante',
    text: 'Un aliado propio se cura 6 y pierde su veneno y su quemadura.',
    flavor: 'Huele a cinco siglos de hierbas.'
  },
  'sanctuary-bell': {
    name: 'Campana del Santuario',
    text: 'Al empezar cada fase: si el héroe tiene más vida que el héroe enemigo, los aliados se curan 2. (4 usos)'
  },
  'sandstorm-of-dawn': {
    name: 'Tormenta de Arena del Ocaso',
    text: 'Al entrar: congela a un aliado enemigo al azar durante 2 fases.'
  },
  'satyr-of-embers': { name: 'Sátiro de Brasas', text: 'Al entrar: las otras Hadas ganan +2 de ataque y +2 de vida.' },
  'satyr-of-renewal': { name: 'Sátiro de la Juerga', text: 'Al empezar cada fase: las Hadas se curan 2.' },
  'saurian-bone-bow': {
    name: 'Arco de Hueso Saurio',
    text: 'Los ataques a una Presa hacen 3 de daño más.',
    flavor: 'Tallado de la costilla de la bestia que debía cazar.'
  },
  'scarred-cave-painter': {
    name: 'Pintor de Cuevas Marcado',
    text: 'Al entrar: los otros Cavernarios ganan +1 de ataque y +1 de vida.'
  },
  'scarred-raptor': {
    name: 'Raptor Marcado',
    text: 'Al morir: un aliado enemigo al azar queda como Presa.',
    flavor: 'Cada cicatriz le enseñó un truco nuevo.',
    ability: { name: 'Acechar', text: 'Un aliado enemigo queda como Presa.' }
  },
  'scarred-spearman': {
    name: 'Lancero Marcado',
    text: 'Cuando se activa una trampa propia: gana +2 de ataque en esta fase y se cura 4.'
  },
  'scavenger-of-borrowed-hours': {
    name: 'Carroñera de las Horas Prestadas',
    text: 'Al entrar: destruye el artefacto enemigo más caro. Al morir: hace 2 de daño al héroe enemigo.'
  },
  'scavenger-of-storms': {
    name: 'Carroñera de Tormentas',
    text: 'Al entrar: hace 2 de daño de rayo al héroe enemigo y a un aliado enemigo al azar.'
  },
  'scavenger-of-the-ambush': {
    name: 'Carroñero de la Emboscada',
    text: 'Al atacar: hace 2 de daño al héroe enemigo.',
    flavor: 'Nada en el campo de batalla se desperdicia.',
    ability: { name: 'Emboscada', text: 'Hace 2 de daño al héroe enemigo.' }
  },
  'scavenger-of-the-crossroads': {
    name: 'Carroñero de la Encrucijada',
    text: 'Al entrar: se gana 1 Cronos en esta fase. Al morir: el héroe gana 1 de energía.'
  },
  'scavenger-of-the-rift': {
    name: 'Carroñera de la Grieta',
    text: 'Cuando entra otro Errante propio: gana +1 de ataque y +1 de vida. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Golpe', text: 'Hace 4 de daño de tiempo a un slot enemigo.' }
  },
  'scepter-of-flame': {
    name: 'Cetro de Llamas',
    text: 'Al equiparlo: pone el primer hechizo del mazo arriba de todo.',
    flavor: 'Agitalo y el mundo se calienta.'
  },
  'scepter-of-storms': {
    name: 'Cetro de Tormentas',
    text: 'Canalizar: cuando se lanza un hechizo propio, gana +1 de durabilidad.',
    flavor: 'El cielo lo obedece, casi siempre.'
  },
  'scholarly-daze': {
    name: 'Aturdimiento Docto',
    text: 'Destruye un adjunto, arma o armadura enemiga; si estaba en un aliado, lo aturde. Rápida.',
    flavor: 'Una lección tan densa que aturde.'
  },
  'scholarly-pyromancer': {
    name: 'Piromante Docto',
    text: 'Al entrar: hace 5 de daño de fuego a un aliado enemigo al azar.'
  },
  'scholarly-rust': {
    name: 'Herrumbre Docta',
    text: 'El arma y la armadura enemigas pierden 2 de durabilidad cada una. Rápida.'
  },
  'scholarly-stasis': { name: 'Estasis Docta', text: 'Congela a un aliado enemigo y los artefactos ganan 1 uso.' },
  'scrap-automaton': {
    name: 'Autómata de Chatarra',
    text: 'Chatarra: cuando un artefacto propio deja el juego, gana +2 de ataque y +2 de vida. Su habilidad se paga con energía (⚡).',
    flavor: 'Hecho con lo que los demás tiraron.',
    ability: { name: 'Buscar Chatarra', text: 'Roba el primer artefacto del mazo.' }
  },
  'scrap-collector': {
    name: 'Recolector de Chatarra',
    text: 'Chatarra: cuando un artefacto propio sale del juego, se gana 1 Cronos esta fase.'
  },
  'scrap-down': {
    name: 'Desguace',
    text: 'Destruye un artefacto propio: roba 2 cartas, o 3 si costaba 4 o más.',
    flavor: 'En el taller nada se tira. Mucho menos un buen engranaje.'
  },
  'scrap-plate-of-the-rift': {
    name: 'Coraza de Chatarra de la Grieta',
    text: 'Al equiparla: invoca un Dron de Engranajes.',
    flavor: 'Piezas de doce siglos, unidas por la esperanza.'
  },
  'scythe-of-the-last-dusk': {
    name: 'Guadaña del Último Ocaso',
    text: 'Cuando un ataque del héroe con ella mata a un aliado: gana +1 de durabilidad.',
    flavor: 'Siega la última luz de cada día.'
  },
  'senate-archive': {
    name: 'Archivo del Senado',
    text: '',
    flavor: 'El imperio lo recuerda todo. Por un precio.',
    ability: {
      name: 'Consultar',
      text: 'Un aliado propio que esté al lado de otro aliado gana +1 de ataque y +1 de vida.'
    }
  },
  'serene-prayer-staff': {
    name: 'Vara de Plegarias Serena',
    text: 'Al equiparlo: los Magos se curan 4.',
    flavor: 'Cada nudo guarda una oración silenciosa.'
  },
  'serene-return': {
    name: 'Regreso Sereno',
    text: 'Consumir 5 (destierra 5 cartas de la pila). Los últimos 2 aliados de la pila vuelven al juego. Lenta.'
  },
  'serene-rune': {
    name: 'Runa Serena',
    text: 'Se adjunta a un aliado propio: gana +2 de ataque y +4 de vida. Cuando muere, pone el primer hechizo del mazo arriba de todo.'
  },
  'serene-saddle': {
    name: 'Montura Serena',
    text: 'Se adjunta a un aliado propio: gana +1 de ataque y +4 de vida. Cuando ese aliado muere: el héroe gana 2 de energía.'
  },
  'serene-stance': {
    name: 'Postura Serena',
    text: 'Un aliado propio gana Protector y +3 de vida. Instantánea.',
    flavor: 'Quieta como una montaña, suave como la brisa.'
  },
  'servo-legs': { name: 'Piernas Servo', text: 'Se adjunta a un aliado propio: gana +2 de vida y Ágil.' },
  'shackle-of-dawn': {
    name: 'Grillete del Ocaso',
    text: 'Aturde a un aliado enemigo. Los aliados Mejorados se curan 3. Rápida.',
    flavor: 'Hasta el amanecer puede tomar prisioneros.'
  },
  'shackle-of-the-pack': {
    name: 'Grillete de la Jauría',
    text: 'Drena toda la energía del héroe enemigo: hace 2 de daño de rayo a un aliado enemigo al azar por cada punto drenado.',
    flavor: 'La jauría nunca suelta.'
  },
  'shade-of-dying-stars': {
    name: 'Sombra de las Estrellas Moribundas',
    text: 'Cuando muere un aliado enemigo: hace 1 de daño de sombra al héroe enemigo. Su habilidad se paga con energía (⚡).',
    flavor: 'Lleva la luz de estrellas que ya murieron.',
    ability: { name: 'Sombra Fugaz', text: 'Hace 2 de daño de sombra al héroe enemigo.' }
  },
  'shadow-stalker': {
    name: 'Acechador de las Sombras',
    text: 'Sus ataques al héroe enemigo hacen 3 de daño más.',
    ability: { name: 'Abalanzarse', text: 'Gana +3 de ataque en esta fase. Igual puede atacar en esta fase.' }
  },
  'shadow-tithe': {
    name: 'Diezmo de Sombra',
    text: 'El héroe propio recibe 6 de daño de sombra. Roba 2 cartas.',
    flavor: 'El Eclipse siempre cobra. En sangre, si te falta moneda.'
  },
  'shadow-well': {
    name: 'Pozo de Sombra',
    text: 'El héroe propio recibe 4 de daño de sombra y gana 4 de energía. Instantánea.',
    flavor: 'Tomá hondo. Pagá después.'
  },
  'sharp-blessing': {
    name: 'Bendición Afilada',
    text: 'Se adjunta a un aliado propio: gana +1 de ataque y +4 de vida. Cuando ese aliado muere: los aliados ganan +1 de vida.'
  },
  'sharp-boar': {
    name: 'Jabalí Afilado',
    text: 'Al entrar: hace 3 de daño al héroe enemigo y 1 de daño de sombra al propio.',
    flavor: 'Sus colmillos son su único argumento.'
  },
  'sharp-crossbow': { name: 'Ballesta Afilada', flavor: 'Una saeta, una lección.' },
  'sharp-jerkin': {
    name: 'Jubón Afilado',
    text: 'Al equiparla: pone el primer adjunto del mazo arriba de todo.',
    flavor: 'Abrazar bajo tu propio riesgo.'
  },
  'sharp-raptor': { name: 'Raptor Afilado', text: 'Al morir: los Saurios ganan +1 de ataque y +1 de vida.' },
  'shatter-of-the-long-road': {
    name: 'Quiebre del Largo Camino',
    text: 'Si la armadura enemiga tiene 2 de durabilidad o menos, la destruye; si no, pierde 2. Rápida.'
  },
  'shock-gauntlet': {
    name: 'Guantelete de Choque',
    text: 'Se adjunta a un aliado propio: gana +2 de ataque. Cada vez que ataca, hace 1 de daño de rayo a un aliado enemigo al azar.'
  },
  'shroud-of-the-final-bell': {
    name: 'Sudario de la Última Campana',
    text: 'Al empezar cada fase: hace 2 de daño de tiempo al héroe enemigo.',
    flavor: 'Quien lo viste vive cada hora como la última.'
  },
  'shroud-of-the-thousand': {
    name: 'Mortaja de los Mil',
    text: 'Al empezar cada fase: Consumir 1 (destierra una carta de la pila) y gana +1 de durabilidad.'
  },
  'signal-wraith': {
    name: 'Espectro de la Señal',
    text: 'Al entrar: al terminar esta fase, el rival descarta una carta al azar.',
    flavor: 'Entre dos canales, alguien está mirando.'
  },
  'signifer-lucius': { name: 'Signífero Lucio', text: 'Al entrar: los otros aliados ganan +1 de ataque y +2 de vida.' },
  'silent-contract': {
    name: 'Contrato Silencioso',
    text: 'Un aliado propio que no esté aturdido ni congelado destruye a un aliado enemigo, y después queda aturdido en esta fase.',
    flavor: 'Pagado por adelantado. Hecho en silencio.'
  },
  'silent-monolith': {
    name: 'Monolito Silencioso',
    text: 'Cada daño que reciben los aliados es 1 menor.',
    flavor: 'No transmite nada. A todo volumen.'
  },
  'silent-winter-scepter': {
    name: 'Cetro del Invierno Mudo',
    text: 'Cuando entra cualquier aliado, propio o del rival: queda congelado 2 fases.',
    flavor: 'En su presencia, nada se mueve.'
  },
  'silk-wrap-of-ruin': {
    name: 'Envoltura de Seda de la Ruina',
    text: 'Cuando muere un aliado propio: esta armadura gana +1 de durabilidad.',
    flavor: 'Suave como la seda, frío como un final.'
  },
  'silver-sprite': {
    name: 'Duende Plateado',
    text: 'Al entrar: congela a los 2 aliados enemigos con más ataque.',
    flavor: 'Rápido como la luz de luna, el doble de curioso.'
  },
  'silver-wisp': {
    name: 'Fuego Fatuo Plateado',
    text: 'Al terminar cada fase: congela a un aliado enemigo al azar.',
    flavor: 'Seguila y quizás nunca vuelvas.'
  },
  'sky-tinker': {
    name: 'Hojalatero del Cielo',
    text: 'Al entrar: pone el primer artefacto del mazo que cueste 2 o menos arriba de todo.'
  },
  'skyrend-quetzal': {
    name: 'Quetzal Rasgacielos',
    text: 'Al entrar: hace 9 de daño a un aliado enemigo al azar y 3 de daño al héroe enemigo.',
    flavor: 'Su sombra es lo último que ve la manada.'
  },
  'slash-of-rot': {
    name: 'Tajo de la Podredumbre',
    text: 'Hace a un aliado enemigo tanto daño de sombra como cartas tenga la pila (hasta 15).',
    flavor: 'Hasta la herida se pudre.'
  },
  'slash-of-the-last-stand': {
    name: 'Tajo de la Última Defensa',
    text: 'Hace 6 de daño a un slot enemigo, o 9 si el héroe tiene un arma.',
    flavor: 'Un golpe más. Siempre uno más.'
  },
  'slash-of-the-long-road': {
    name: 'Tajo del Largo Camino',
    text: 'Hace a un aliado enemigo tanto daño como el ataque del arma +3.',
    flavor: 'Un corte que atraviesa tres siglos.'
  },
  'sling-of-thorns': {
    name: 'Honda de Espinas',
    text: 'Cuando el héroe ataca con ella: hace 2 de daño a los aliados al lado del objetivo.',
    flavor: 'Cada piedra echa dientes.'
  },
  'slinger-of-bronze': {
    name: 'Hondera de Bronce',
    text: 'Al morir: los otros aliados ganan +1 de ataque.',
    flavor: 'Una piedra de bronce, un arco perfecto.',
    ability: { name: 'Jabalina', text: 'Hace 3 de daño de luz al héroe enemigo.' }
  },
  'slinger-of-the-sun-temple': {
    name: 'Hondero del Templo del Sol',
    text: 'Al entrar: invoca un Conscripto Hoplita. Su habilidad se paga con energía (⚡).',
    flavor: 'Bajo el sol nunca falla.',
    ability: { name: 'Honda', text: 'Hace 3 de daño de luz a un slot enemigo.' }
  },
  'snare-of-dusk': {
    name: 'Lazo del Ocaso',
    text: 'Devuelve a un aliado enemigo a la mano de su dueño y hace 3 de daño arcano al héroe enemigo. Rápida.',
    flavor: 'Armada al atardecer, disparada al salir la luna.'
  },
  'snare-of-embers': {
    name: 'Lazo de Brasas',
    text: 'Devuelve a la mano de su dueño al aliado enemigo con más ataque. Lenta.',
    flavor: 'Brasas escondidas bajo las hojas.'
  },
  'snare-of-rage': {
    name: 'Lazo de la Ira',
    text: 'Cuando el rival usa una habilidad: hace 4 de daño al héroe enemigo.'
  },
  'snare-of-the-ambush': {
    name: 'Lazo de la Emboscada',
    text: 'Devuelve a la mano de su dueño a todos los aliados enemigos con Volador.'
  },
  'snare-of-the-rift': {
    name: 'Lazo de la Grieta',
    text: 'Aturde a todos los aliados enemigos que tengan un adjunto. Rápida.',
    flavor: 'Una trampa armada en un siglo, disparada en otro.'
  },
  'snare-of-the-wilds': {
    name: 'Lazo de lo Salvaje',
    text: 'Cuando ataca un aliado enemigo: cancela el ataque y lo aturde.',
    flavor: 'La selva arma sus propias trampas.'
  },
  'solar-archer': {
    name: 'Arquera Solar',
    text: 'Al entrar: gana +1 de ataque y +1 de vida por cada otro Legionario propio. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Aturdir', text: 'Aturde a un aliado enemigo.' }
  },
  'solar-idol': {
    name: 'Ídolo Solar',
    text: 'Al empezar cada fase: si hay 3 o más aliados propios, ganan +1 de vida. (3 usos)',
    flavor: 'Bebe el sol y devuelve coraje.'
  },
  'solar-muster': {
    name: 'Leva Solar',
    text: 'Invoca 2 Conscriptos Hoplitas.',
    flavor: 'Se levantan con el sol y pelean hasta que se pone.'
  },
  'soul-harvester': {
    name: 'Segador de Almas',
    text: 'Al entrar: Consumir 4; si lo hace, destruye a un aliado enemigo al azar.'
  },
  'soul-leech': {
    name: 'Sanguijuela de Almas',
    text: 'Hace 4 de daño de sombra a un aliado enemigo y el héroe se cura 4.'
  },
  'soul-tithe': {
    name: 'Diezmo de Almas',
    text: 'Cada jugador destierra las últimas 3 cartas de su pila. Hace 2 de daño de sombra al héroe enemigo por cada carta enemiga desterrada.'
  },
  'soulreaper-scythe': {
    name: 'Guadaña Segadora de Almas',
    text: 'Los ataques del héroe con ella hacen 1 de daño más por cada 5 cartas de la pila.'
  },
  'soulseeker-bow': {
    name: 'Arco Buscaalmas',
    text: 'Cuando un ataque del héroe con él mata a un aliado: el héroe gana 3 de energía.',
    flavor: 'Cada flecha vuelve con algo.'
  },
  'spark-of-dusk': {
    name: 'Chispa del Ocaso',
    text: 'Al empezar cada fase: el héroe propio recibe 1 de daño de sombra y gana +1 de ataque.'
  },
  'spark-of-the-crossroads': {
    name: 'Chispa de la Encrucijada',
    text: 'Al morir: se ganan 2 Chronos en esta fase.',
    flavor: 'Nacida donde se cruzan todos los caminos.'
  },
  'spider-engine-of-the-foundry': {
    name: 'Araña Mecánica de la Fundición',
    text: 'Al entrar: hace 1 de daño al héroe enemigo por cada Autómata propio.'
  },
  'spike-of-storms': {
    name: 'Púa de Tormentas',
    text: 'Hace 11 de daño de rayo a un aliado enemigo.',
    flavor: 'Un rayo que decidió quedarse.'
  },
  'spike-of-the-ambush': {
    name: 'Púa de la Emboscada',
    text: 'Hace 3 de daño a un slot enemigo, +2 por cada Cíborg propio.'
  },
  'spike-of-the-comet': {
    name: 'Púa del Cometa',
    text: 'Hace 2 de daño arcano a cada aliado enemigo y al héroe enemigo.',
    flavor: 'Caída del cielo, todavía ardiendo.'
  },
  'spike-of-the-hawk': {
    name: 'Púa del Halcón',
    text: 'Hace 5 de daño de viento a un aliado enemigo; si tiene Volador, lo devuelve a la mano de su dueño.',
    flavor: 'Veloz como el halcón que la guía.'
  },
  'spike-of-the-hunt': {
    name: 'Púa de la Cacería',
    text: 'Hace 4 de daño a un aliado enemigo. Rápida.',
    flavor: 'El propio suelo se une a la cacería.'
  },
  'spike-of-the-oracle': {
    name: 'Púa del Oráculo',
    text: 'Hace 2 de daño de luz a un slot enemigo, +2 por cada Oráculo propio.',
    flavor: 'Ella previó dónde golpear.'
  },
  'spike-of-the-wanderer': {
    name: 'Púa del Errante',
    text: 'Hace 11 de daño a un slot enemigo.',
    flavor: 'La Grieta tiene sus propias espinas.'
  },
  'spike-pit': {
    name: 'Fosa de Estacas',
    text: 'Cuando un aliado enemigo ataca: le hace 4 de daño y queda como Presa.'
  },
  'spinosaur-of-the-hunt': {
    name: 'Espinosaurio de la Cacería',
    text: 'Al entrar: hace 1 de daño al héroe enemigo por cada Saurio propio. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Golpe', text: 'Hace 5 de daño a un slot enemigo.' }
  },
  'spinosaur-of-the-tar-pits': {
    name: 'Espinosaurio de los Pozos de Brea',
    text: 'Cuando entra otro Saurio propio: gana +2 de ataque y +2 de vida.'
  },
  'spirit-bound-bell': {
    name: 'Campana Ligada a los Espíritus',
    flavor: 'Su tañido llama a los muertos a sus puestos.'
  },
  'spirit-bound-disarm': {
    name: 'Desarme Ligado a los Espíritus',
    text: 'El arma enemiga pierde 2 de durabilidad y la propia gana 2. Rápida.'
  },
  'spirit-bound-shroud': {
    name: 'Sudario Ligado a los Espíritus',
    flavor: 'Los ancestros vigilan desde sus pliegues.'
  },
  'spiteful-skeleton': {
    name: 'Esqueleto Rencoroso',
    text: 'Al morir: hace 3 de daño de sombra a quien lo mató. Su habilidad se paga con energía (⚡).',
    flavor: 'Guarda rencor más tiempo del que guardó una vida.',
    ability: { name: 'Rencor', text: 'Hace 3 de daño de sombra a un slot enemigo.' }
  },
  'staff-of-the-long-winter': {
    name: 'Báculo del Largo Invierno',
    text: 'Cuando el héroe ataca con él: congela al objetivo.',
    flavor: 'Héroes y bestias por igual aprenden a quedarse quietos.'
  },
  'stalkers-eye': {
    name: 'Ojo del Acechador',
    text: 'Un aliado enemigo queda como Presa. Rápida.'
  },
  'stalking-blight': {
    name: 'Plaga Acechante',
    text: 'Envenena a todos los aliados enemigos que tengan una maldición (3).',
    flavor: 'Te sigue hasta tu casa.'
  },
  'stalking-fortune-teller': {
    name: 'Adivina Acechante',
    text: 'Al entrar: hace 3 de daño a un aliado enemigo al azar. Al atacar: hace 1 de daño al héroe enemigo.'
  },
  'stalwart-battle-cry': {
    name: 'Grito de Guerra Firme',
    text: 'Los Colosos ganan +3 de ataque esta fase. Instantánea.',
    flavor: 'Un grito que afirma cien manos.'
  },
  'stalwart-saddle': {
    name: 'Montura Firme',
    text: 'Se adjunta a un aliado propio: gana +2 de ataque y +5 de vida. Cuando ese aliado ataca: un aliado enemigo al azar queda como Presa.'
  },
  'stalwart-street-samurai': {
    name: 'Samurái Callejero Firme',
    text: 'Al entrar: los otros Sicarios se curan 6 y ganan +1 de ataque.',
    flavor: 'Espada de neón, código antiguo.'
  },
  'standard-bearer-of-the-last-stand': {
    name: 'Abanderada de la Última Defensa',
    text: 'Al atacar: los otros Legionarios ganan +1 de ataque.',
    flavor: 'Mientras la bandera siga en pie, nosotros también.'
  },
  'standard-bearer-of-the-laurel': {
    name: 'Abanderado del Laurel',
    text: 'Al entrar: los otros Legionarios ganan Escudo.'
  },
  'stardust-drill': {
    name: 'Taladro de Polvo Estelar',
    text: 'Su habilidad se paga con energía (⚡).',
    flavor: 'Perfora el cielo buscando brillitos.',
    ability: { name: 'Extraer', text: 'Recibe 2 de daño y se roba una carta.' }
  },
  'starlit-dragon': { name: 'Dragón Estelar', text: 'Al entrar: aturde a un aliado enemigo al azar.' },
  'starving-spawn': {
    name: 'Engendro Hambriento',
    text: 'Al entrar: gana +1 de ataque y +1 de vida por cada 3 cartas de la pila de descarte (hasta +5).',
    flavor: 'Un pedacito del hambre. Igual es más grande que vos.'
  },
  'starweavers-astrolabe': {
    name: 'Astrolabio de Ilyra',
    text: 'Roba 2 cartas y se ganan 2 Cronos en esta fase.',
    flavor: 'Ilyra traza las estrellas que la trazaron a ella.'
  },
  'steam-exosuit': {
    name: 'Exotraje de Vapor',
    text: 'Cada daño que recibe el héroe es 1 menor por cada artefacto propio (hasta 3).'
  },
  'steam-turret': {
    name: 'Torreta de Vapor',
    text: 'Su habilidad se paga con energía (⚡). Al empezar cada fase: hace 2 de daño al aliado enemigo con más ataque. (4 usos)',
    ability: { name: 'Disparo', text: 'Hace 4 de daño a un slot enemigo. Gasta 1 uso.' }
  },
  'stegosaur-of-the-first-fire': {
    name: 'Estegosaurio del Primer Fuego',
    text: 'Al atacar a una Presa: gana +2 de ataque y +2 de vida.',
    ability: { name: 'Carga Ígnea', text: 'Gana +4 de ataque en esta fase. Igual puede atacar en esta fase.' }
  },
  'stegosaur-of-the-hunt': {
    name: 'Estegosaurio de la Cacería',
    text: 'Al entrar: invoca un Cachorro de Dientes de Sable.',
    flavor: 'Placas en el lomo, un mazo en la cola.'
  },
  'sting-of-the-silent-trail': {
    name: 'Aguijón del Rastro Silencioso',
    text: 'Duplica el veneno de todos los aliados enemigos.',
    flavor: 'No lo vas a oír. Lo vas a sentir.'
  },
  'stole-of-light': {
    name: 'Estola de la Luz',
    text: 'Todo daño que reciben los Magos es 1 menor.',
    flavor: 'Un hilo de amanecer sobre los hombros.'
  },
  'stole-of-renewal': {
    name: 'Estola de la Renovación',
    text: 'Canalizar: cuando se lanza un hechizo propio, un aliado propio al azar se cura 3.',
    flavor: 'Cada herida que toca se olvida de sí misma.'
  },
  'stone-golem-of-dawn': { name: 'Gólem de Piedra del Ocaso', text: 'Al entrar: la armadura gana +2 de durabilidad.' },
  'stone-golem-of-lightning': {
    name: 'Gólem de Piedra del Relámpago',
    text: 'Al entrar: hace 7 de daño de tierra al héroe enemigo.'
  },
  'stone-golem-of-mana': {
    name: 'Gólem de Piedra de Maná',
    text: 'Al morir: hace 1 de daño de tierra a todos los aliados enemigos.'
  },
  'stonehide-wolf': {
    name: 'Lobo Piel de Piedra',
    text: 'No recibe daño de ataques (solo lo lastiman los efectos).',
    flavor: 'Garras y espadas resbalan en su piel.'
  },
  'storm-called-cartographer': {
    name: 'Cartógrafa de la Tormenta',
    text: 'Al morir: hace 2 de daño de rayo al héroe enemigo y a un aliado enemigo al azar.'
  },
  'storm-called-strike': {
    name: 'Golpe de la Tormenta',
    text: 'Hace 2 de daño de rayo a un slot enemigo, +2 por cada Inventor propio.'
  },
  'storm-plate': {
    name: 'Armadura de Tormenta',
    text: 'Al empezar cada fase: hace 2 de daño de rayo a un aliado enemigo al azar.'
  },
  'stray-cartographer': {
    name: 'Cartógrafo Extraviado',
    text: 'Al entrar: pone el primer objeto del mazo arriba de todo.',
    flavor: 'Sus mapas están mal, pero están mal con belleza.'
  },
  'stray-fury': {
    name: 'Furia Extraviada',
    text: 'Un aliado propio gana +2 de ataque y +2 de vida por cada trampa propia puesta.',
    flavor: 'Una furia que llegó desde otra era.'
  },
  'stray-leather-coat': {
    name: 'Abrigo de Cuero Extraviado',
    text: 'Al equiparla: pone el primer arco del mazo arriba de todo.',
    flavor: 'Encontrado en un siglo, perdido en tres más.'
  },
  'stray-strike': {
    name: 'Golpe Extraviado',
    text: 'Hace 8 de daño a un aliado enemigo.',
    flavor: 'No apuntaba a nadie. Le dio a alguien.'
  },
  'street-surgeon': {
    name: 'Cirujana Callejera',
    text: 'Al entrar: el último implante de la pila vuelve a la mano.'
  },
  'study-of-dawn': {
    name: 'Estudio del Alba',
    text: 'Los aliados se curan 3 y ganan +1 de vida.',
    flavor: 'Aprendé de la luz antes de que salga.'
  },
  'study-of-flame': {
    name: 'Estudio de Llamas',
    text: 'Hackea a un aliado enemigo: ataca a otro aliado enemigo y después queda aturdido.',
    flavor: 'Página uno: no tocar. Página dos: tarde.'
  },
  'subdermal-mesh': { name: 'Malla Subdérmica', text: 'Se adjunta a un aliado propio: gana +4 de vida y Represalia.' },
  'sudden-sprout': {
    name: 'Brote Espontáneo',
    text: 'Un aliado propio gana +2 de ataque y +2 de vida (+3 y +4 si es un Saurio).',
    flavor: 'De la noche a la mañana, la selva se duplica.'
  },
  'summons-of-steam': {
    name: 'Convocatoria de Vapor',
    text: 'Invoca un Dron de Engranajes.',
    flavor: 'Suena el silbato. Algo responde.'
  },
  'summons-of-the-wilds': {
    name: 'Convocatoria de lo Salvaje',
    text: 'Invoca un Cachorro Dientes de Sable. Un aliado enemigo al azar queda como Presa.',
    flavor: 'El bosque responde a los suyos.'
  },
  'sundial-of-borrowed-hours': {
    name: 'Reloj de Sol de las Horas Prestadas',
    text: 'Al empezar cada fase: el héroe gana 1 de energía. (3 usos)'
  },
  'sundial-of-the-last-hour': {
    name: 'Reloj de Sol de la Última Hora',
    text: 'Al empezar cada fase: se gana 1 de capacidad de Cronos. (2 usos)',
    flavor: 'Su sombra señala el final.'
  },
  'sunlit-chaplain': { name: 'Capellana Soleada', text: 'Al empezar cada fase: el aliado más herido se cura 4.' },
  'sure-bite': {
    name: 'Mordida Certera',
    text: 'Destruye un aliado enemigo que cueste 3 o menos. Rápida.',
    flavor: 'Presa chica, un mordisco.'
  },
  'swift-pterodon': {
    name: 'Pterodonte Veloz',
    text: 'Al entrar: hace 3 de daño de viento a cada aliado enemigo que sea Presa.',
    flavor: 'El cielo fue suyo primero.'
  },
  'swift-stonethrower': {
    name: 'Lanzapiedras Veloz',
    text: 'Crecer (⌛2): gana +2 de ataque y +2 de vida.',
    ability: { name: 'Crecer', text: 'Gana +2 de ataque y +2 de vida.' }
  },
  'talos-of-the-laurel': {
    name: 'Talos del Laurel',
    text: 'Al entrar: los otros Colosos ganan +1 de ataque y +1 de vida.'
  },
  'tar-pit-trapper': {
    name: 'Trampero del Pozo de Brea',
    text: 'Cuando se activa una trampa propia: gana +2 de ataque y +2 de vida.'
  },
  'tar-soaked-ankylosaur': { name: 'Anquilosaurio Empapado de Brea', text: 'Al entrar: los otros Saurios se curan 4.' },
  'tar-soaked-pterodon': {
    name: 'Pterodonte Empapado de Brea',
    text: 'Cuando entra otro Saurio propio: gana +1 de ataque y +1 de vida. Al atacar: quema a su objetivo (2).'
  },
  'tar-soaked-sabertooth': {
    name: 'Dientes de Sable Empapado de Brea',
    text: 'Al atacar a una Presa: se cura 4.',
    flavor: 'Salió del pozo de brea más enojado que nunca.',
    ability: { name: 'Crecer', text: 'Gana +2 de ataque y +2 de vida.' }
  },
  'targeting-chip': {
    name: 'Chip de Puntería',
    text: 'Se adjunta a un aliado propio: sus ataques hacen 3 de daño más a los aliados aturdidos.'
  },
  'taurons-halberd': {
    name: 'Alabarda de Tauron',
    text: 'Cuando el héroe ataca con ella: un aliado propio al azar gana +2 de ataque esta fase.',
    flavor: 'Forjada en el corazón del laberinto.'
  },
  'taurons-prophet': {
    name: 'Profetisa de Tauron',
    text: 'Al entrar: los otros Oráculos ganan +1 de vida. Al morir: los otros aliados ganan +1 de ataque.'
  },
  'temper-the-steel': {
    name: 'Templar el Acero',
    text: 'El arma y la armadura ganan +2 de durabilidad cada una. Instantánea.'
  },
  'tempest-of-the-arcanum': {
    name: 'Tempestad del Arcano',
    text: 'Hace 6 de daño de viento a todos los aliados enemigos. Lenta.',
    flavor: 'Los grimorios se abren solos cuando sopla.'
  },
  'temple-keeper-of-the-laurel': {
    name: 'Guardiana del Templo del Laurel',
    text: 'Al entrar: si hay otro Oráculo propio, los aliados se curan 4.'
  },
  'temple-keeper-of-the-sun-temple': {
    name: 'Guardián del Templo del Sol',
    text: 'Todo daño que reciben los aliados a su lado es 3 menor.',
    flavor: 'El sol sale cuando él lo dice.'
  },
  'the-astronomers-dryad': {
    name: 'Dríade del Astrónomo',
    text: 'Al entrar: las otras Hadas ganan +2 de ataque y +2 de vida. Al empezar cada fase: hace 1 de daño de arcano al héroe enemigo.'
  },
  'the-astronomers-lance': {
    name: 'Lanza del Astrónomo',
    text: 'Hace 10 de daño de arcano a un slot enemigo y 2 de daño de sombra al héroe propio.'
  },
  'the-copperwick-engine': {
    name: 'La Máquina Copperwick',
    text: 'Se ganan 2 Cronos en esta fase e invoca un Dron de Engranajes.'
  },
  'the-dawn-angel': {
    name: 'El Ángel del Alba',
    text: 'Al entrar: un aliado al azar de la pila de descarte vuelve al juego.'
  },
  'the-dying-star': {
    name: 'La Estrella Moribunda',
    text: 'Hace 8 de daño de arcano a un slot enemigo y 3 a los slots vecinos.',
    flavor: 'Una menos.'
  },
  'thief-of-dusk': {
    name: 'Ladrona del Bazar',
    text: 'Cuando ataca al héroe enemigo: el rival descarta una carta al azar.'
  },
  'thunderhead-of-dawn': {
    name: 'Nubarrón del Vacío',
    text: 'Al entrar: hace 4 de daño de rayo a un aliado enemigo al azar y el héroe gana 1 de energía.'
  },
  'thunderhead-of-dusk': {
    name: 'Nubarrón del Ocaso',
    text: 'Al entrar: el héroe propio recibe 3 de daño de sombra y roba 2 cartas.'
  },
  'thunderhead-of-the-comet': {
    name: 'Nubarrón del Cometa',
    text: 'Al entrar: los otros Elementales ganan +1 de ataque y +1 de vida. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Curar', text: 'Un aliado propio se cura 5.' }
  },
  'thundering-gatherer': {
    name: 'Recolector Atronador',
    text: 'Cuando se activa una trampa propia: hace 2 de daño a un aliado enemigo al azar.'
  },
  'thundering-raptor': {
    name: 'Raptor Atronador',
    text: 'Al morir: invoca una Cría de Raptor.',
    flavor: 'Sus pasos suenan como una tormenta.',
    ability: { name: 'Crecer', text: 'Gana +1 de ataque y +2 de vida.' }
  },
  'thundering-sabertooth': {
    name: 'Dientes de Sable Atronador',
    text: 'Al entrar: invoca un Cachorro Dientes de Sable por cada trampa propia puesta.',
    flavor: 'Lo oís antes del final.'
  },
  'tide-of-souls': {
    name: 'Marea de Almas',
    text: 'Todos los aliados de la pila vuelven arriba del mazo.',
    flavor: 'Los muertos no se fueron. Están haciendo fila.'
  },
  'time-plague': {
    name: 'Peste del Tiempo',
    text: 'El rival pierde 2 de capacidad de Cronos (le quedan al menos 2), y el jugador pierde 1.',
    flavor: 'El tiempo se pudre para todos. Para algunos, más.'
  },
  'timeless-fortune-teller': {
    name: 'Adivina Atemporal',
    text: 'Al entrar: se gana 1 Chronos en esta fase por cada otro aliado propio.'
  },
  'timeless-gust': { name: 'Ráfaga Atemporal', text: 'Al morir: invoca una Chispa de la Grieta.' },
  'timeless-icicle': {
    name: 'Carámbano Atemporal',
    text: 'Al entrar: el arma enemiga pierde 1 de durabilidad. Al morir: congela a un aliado enemigo al azar.'
  },
  'timeless-rune': {
    name: 'Runa Atemporal',
    text: 'Se adjunta a un aliado propio: gana +1 de ataque y +4 de vida. Al empezar cada fase: ese aliado se cura 2.'
  },
  'timeless-tick': {
    name: 'Tic Atemporal',
    text: 'Se ganan 2 Cronos esta fase, y 2 más si hay 3 artefactos propios o más. Instantánea.',
    flavor: 'El reloj que no marca la hora de nadie.'
  },
  'timeless-tide': {
    name: 'Marea Atemporal',
    text: 'Al terminar cada fase: hace 2 de daño a un aliado enemigo al azar.',
    flavor: 'Sube en todos los siglos a la vez.'
  },
  'timeless-wanderer': {
    name: 'Vagabundo Atemporal',
    text: 'Al empezar cada fase: se cura 3. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Aturdir', text: 'Aturde a un aliado enemigo.' }
  },
  'tin-scout': {
    name: 'Explorador de Hojalata',
    text: 'Su habilidad se paga con energía (⚡).',
    flavor: 'Encuentra a sus hermanos por el tic-tac.',
    ability: { name: 'Reclutar', text: 'Roba el primer Autómata del mazo.' }
  },
  'tireless-zeppelin': {
    name: 'Zepelín Incansable',
    text: 'Al entrar: pone la primera Aeronave del mazo arriba de todo. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Inspirar', text: 'Un aliado propio gana +1 de ataque y +2 de vida.' }
  },
  'titan-of-valor': {
    name: 'Titán del Valor',
    text: 'Al atacar: gana +1 de ataque.',
    ability: { name: 'Crecer', text: 'Gana +2 de ataque y +1 de vida.' }
  },
  'tome-of-endings': {
    name: 'Tomo de los Finales',
    text: 'Hace 5 de daño de sombra a todos los aliados enemigos y un aliado al azar de la pila de descarte vuelve al juego.'
  },
  'tonic-of-the-wanderer': {
    name: 'Tónico del Errante',
    text: 'Roba el primer aliado o la primera habilidad del mazo.'
  },
  'torque-wrench': {
    name: 'Llave de Torsión',
    text: 'Cuando el héroe ataca con ella: un artefacto propio al azar con usos gana 1 uso.'
  },
  'totem-of-coal': {
    name: 'Tótem del Carbón',
    text: 'Cuando entra una Aeronave propia: gana +1 de ataque y +2 de vida. (3 usos)'
  },
  'totem-of-the-herd': {
    name: 'Tótem de la Manada',
    text: 'Al empezar cada fase: las Bestias se curan 2.',
    flavor: 'La manada recuerda dónde está.',
    ability: { name: 'Marcar', text: 'Un aliado enemigo queda como Presa.' }
  },
  'tower-apprentice': {
    name: 'Aprendiz de la Torre',
    text: 'Poder mágico +1 (los hechizos hacen 1 de daño más).',
    flavor: 'Lee cada libro dos veces. Quema la mitad.'
  },
  'towering-boss': { name: 'Jefe Imponente', text: 'Al entrar: los otros Sicarios ganan +1 de ataque y +1 de vida.' },
  'towering-disarm': {
    name: 'Desarme Imponente',
    text: 'Destruye un artefacto enemigo o una trampa boca abajo. Rápida.',
    flavor: 'Soltalo. Ya.'
  },
  'towering-mace': { name: 'Maza Imponente', flavor: 'Hecha para gigantes. Empuñada por tercos.' },
  'toxic-cloud': { name: 'Nube Tóxica', text: 'Envenena a todos los aliados, también a los propios (3).' },
  'toxin-of-midnight': {
    name: 'Toxina de Medianoche',
    text: 'Envenena a un aliado enemigo (2), +2 por cada Cíborg propio.',
    flavor: 'Destilada entre neones, servida fría.'
  },
  'toxin-of-pistons': {
    name: 'Toxina de Pistones',
    text: 'Envenena a un aliado enemigo (2).',
    flavor: 'El aceite de máquina no es para tomar.'
  },
  'tracking-countermeasure': {
    name: 'Contramedida Rastreadora',
    text: 'Cuando el rival usa una habilidad: el héroe enemigo pierde 3 de energía.'
  },
  'tracking-dagger': {
    name: 'Daga Rastreadora',
    text: 'Cuando el héroe ataca a un aliado con ella: lo envenena (3).',
    flavor: 'Apunta hacia su última víctima.'
  },
  'tracking-horn': {
    name: 'Cuerno Rastreador',
    text: 'Invoca un Cachorro Dientes de Sable y una Cría de Raptor.',
    flavor: 'Un toque y la jauría sabe el camino.'
  },
  'tracking-stasis': {
    name: 'Estasis Rastreadora',
    text: 'Congela a un aliado enemigo. Si tiene 6 de ataque o más, le hace 3 de daño.',
    flavor: 'Quieto ahí. Se terminó la cacería.'
  },
  'tracking-vest': {
    name: 'Chaleco Rastreador',
    text: 'Al equiparlo: un aliado enemigo al azar queda como Presa.',
    flavor: 'Bolsillos para cada rastro.'
  },
  'tracking-woolly-rhino': {
    name: 'Rinoceronte Lanudo Rastreador',
    text: 'Cuando entra otra Fiera propia: gana +1 de ataque.',
    flavor: 'Sigue el rastro con el olfato y lo termina embistiendo.',
    ability: { name: 'Crecer', text: 'Gana +2 de ataque y +2 de vida.' }
  },
  'triceratops-of-the-herd': {
    name: 'Triceratops de la Manada',
    text: 'Al entrar: gana +1 de ataque y +1 de vida por cada otro Saurio propio.',
    ability: { name: 'Manada', text: 'Un aliado propio gana +1 de ataque y +2 de vida.' }
  },
  'trojan-virus': {
    name: 'Virus Troyano',
    text: 'Hackea un artefacto o una trampa boca abajo del rival: no hace nada hasta el final de las 2 fases siguientes. Rápida.'
  },
  'twilight-cryomancer': {
    name: 'Criomante Crepuscular',
    text: 'Los ataques de los aliados hacen 2 de daño más a los aliados congelados.',
    flavor: 'Congela el atardecer para que dure más.'
  },
  'unbound-hierophant': {
    name: 'Hierofante Desatada',
    text: 'Al entrar: envenena al héroe enemigo (3). Al morir: hace 3 de daño de sombra al héroe enemigo.'
  },
  'unbound-ruin': {
    name: 'Ruina Desatada',
    text: 'Destruye a un aliado enemigo. Lenta.',
    flavor: 'Ya nada lo detiene.'
  },
  'unbroken-bond': {
    name: 'Lazo Imperecedero',
    text: 'Los 2 últimos aliados de la pila vuelven a la mano. Los No-muertos ganan +2 de ataque en esta fase.',
    flavor: 'La muerte es una puerta que abre para los dos lados.'
  },
  'unbroken-hitman': {
    name: 'Asesina a Sueldo Invicta',
    text: 'Al atacar: envenena al aliado al que ataca (2).',
    flavor: 'Le dispararon dos veces. Sigue trabajando.'
  },
  'unbroken-merchant': {
    name: 'Mercader Invicto',
    text: 'Cuando mata a un aliado: gana +1 de ataque y +1 de vida.',
    flavor: 'Lo robaron nueve veces. Sigue abierto.'
  },
  'unbroken-plan': {
    name: 'Plan Invicto',
    text: 'Roba el primer Errante del mazo y el héroe gana 1 de energía.',
    flavor: 'El plan sobrevivió al contacto con el enemigo.'
  },
  'unstable-shard': {
    name: 'Esquirla Inestable',
    text: 'Los ataques de los aliados hacen 3 de daño más. Cuando un aliado propio recibe daño: muere.',
    flavor: 'Poder infinito, paciencia finita.'
  },
  'unyielding-charioteer': {
    name: 'Auriga Inquebrantable',
    text: 'Al entrar: pone el primer Legionario del mazo arriba de todo.'
  },
  'unyielding-trap': {
    name: 'Trampa Inquebrantable',
    text: 'Cuando el enemigo usa una habilidad: el arma y la armadura ganan +2 de durabilidad cada una.'
  },
  'upgrade-broker': {
    name: 'Corredor de Mejoras',
    text: 'Al terminar cada fase: si hay 2 o más aliados propios Mejorados, se curan 3.'
  },
  'uprooting-dagger': {
    name: 'Daga del Desarraigo',
    text: 'Cuando el héroe golpea a un aliado con ella y no lo mata: ese aliado vuelve a la mano de su dueño.',
    flavor: 'Te corta del momento.'
  },
  'varros-glaive': {
    name: 'Guja de Varro',
    text: 'Al equiparla: los Legionarios ganan +1 de ataque y +1 de vida.',
    flavor: 'La palabra del legado, hecha acero.'
  },
  'varros-legion-standard': {
    name: 'Estandarte de la Legión de Varro',
    text: 'Los ataques de los Legionarios que tengan un aliado al lado hacen 2 de daño más.'
  },
  'venom-dart-blowgun': {
    name: 'Cerbatana de Dardos Venenosos',
    text: 'Cuando el héroe ataca con ella: envenena al objetivo (3).',
    flavor: 'Un soplido. Un dardo. Después, la larga espera.'
  },
  'venom-of-the-hunt': {
    name: 'Veneno de la Cacería',
    text: 'Envenena a un aliado enemigo (3) y al héroe enemigo (3).',
    flavor: 'Una gota para la presa, dos para el orgulloso.'
  },
  'venom-peddler': {
    name: 'Vendedor de Venenos',
    text: 'Al empezar cada fase: envenena a un aliado enemigo al azar (1).'
  },
  'venomous-data-thief': {
    name: 'Ladrón de Datos Venenoso',
    text: 'Al entrar: envenena a todos los aliados enemigos (1).',
    flavor: 'Te roba los secretos y te deja una mordida.'
  },
  'venomous-jerkin': {
    name: 'Jubón Venenoso',
    text: 'Cuando el ataque de un aliado enemigo golpea al héroe propio: lo envenena (2).',
    flavor: 'Forrada con pieles de bichos que muerden.'
  },
  'venomous-tripwire': {
    name: 'Cable Trampa Venenoso',
    text: 'Cuando el rival invoca un aliado: le hace 7 de daño de ácido.',
    flavor: 'Chasquido, picadura, sueño.'
  },
  'vestments-of-renewal': {
    name: 'Hábito de la Arboleda',
    text: 'Al equiparla: las Hadas ganan +1 de ataque y +2 de vida.',
    flavor: 'La visten sanadores que nunca duermen.'
  },
  'veteran-of-a-thousand-battles': {
    name: 'Veterano de Mil Batallas',
    text: 'Al entrar, con Panoplia (el héroe tiene arma y armadura): gana +3 de ataque, +3 de vida y Represalia.',
    flavor: 'Cada cicatriz es una batalla que ganó.'
  },
  'veteran-of-the-shieldwall': {
    name: 'Veterana del Muro de Escudos',
    text: 'Al atacar: se cura 3.',
    flavor: 'Sostiene la línea desde antes de que nacieras.',
    ability: { name: 'Primeros Auxilios', text: 'Un aliado propio se cura 4.' }
  },
  'vex-nightwire': {
    name: 'Vex Nightwire',
    text: 'Protocolo Fantasma (3): el héroe y los aliados ganan Sigilo (el rival no puede atacarlos ni elegirlos como objetivo) hasta el final de esta fase; atacar no lo rompe. Los aliados Mejorados (con un implante) son Rápidos.',
    flavor: 'Caza blancos que nadie más puede encontrar.',
    ability: {
      name: 'Protocolo Fantasma',
      text: 'El héroe y los aliados ganan Sigilo (el rival no puede atacarlos ni elegirlos como objetivo) hasta el final de esta fase; atacar no lo rompe.'
    }
  },
  'vexs-neural-crown': {
    name: 'Corona Neural de Vex',
    text: 'Se adjunta a un aliado propio: gana +2 de ataque y Sigilo. Cada vez que ataca, los otros aliados Mejorados ganan +1 de ataque esta fase.'
  },
  'vexs-sling': {
    name: 'Blaster Nightwire de Vex',
    text: 'Cuando el héroe ataca con ella: si hay 2 o más aliados propios Mejorados, roba una carta.'
  },
  'victorious-bronze-giant': {
    name: 'Gigante de Bronce Victorioso',
    text: 'Al entrar: con Panoplia, destruye el arma enemiga.'
  },
  'victorious-minotaur': {
    name: 'Minotauro Victorioso',
    text: 'Después de recibir daño: los otros Colosos ganan +1 de ataque.',
    flavor: 'Encontró la salida del laberinto. Y volvió a entrar.',
    ability: { name: 'Furia del Toro', text: 'Gana +1 de ataque y +2 de vida.' }
  },
  'victors-rampage': {
    name: 'Furia del Vencedor',
    text: 'Cuando muere un aliado enemigo: los aliados se curan 2. (6 usos)',
    flavor: 'Cada enemigo caído es un respiro de vida.',
    ability: { name: 'Saña', text: 'El héroe propio recibe 2 de daño de sombra. Envenena a un aliado enemigo (2).' }
  },
  'vigor-of-dusk': {
    name: 'Vigor del Ocaso',
    text: 'Un aliado propio gana tanto ataque esta fase como vida tenga. Instantánea.',
    flavor: 'La tarde trae un segundo aire.'
  },
  'vigor-of-the-ancestors': {
    name: 'Vigor de los Ancestros',
    text: 'Un aliado propio gana +2 de ataque esta fase por cada carta adjunta a él y por el arma y la armadura. Instantánea.',
    flavor: 'La sangre antigua todavía corre fuerte.'
  },
  'vigor-of-the-archmage': {
    name: 'Vigor del Archimago',
    text: 'Un aliado propio gana Volador y +2 de vida.',
    flavor: 'El archimago comparte una chispa de su energía infinita.'
  },
  'vigor-of-the-jungle': {
    name: 'Vigor de la Jungla',
    text: 'Un aliado propio gana +4 de ataque en esta fase, o +8 si un aliado enemigo es Presa. Instantánea.',
    flavor: 'Crecé salvaje, crecé fuerte.'
  },
  'vigor-of-the-shieldwall': {
    name: 'Vigor del Muro de Escudos',
    text: 'Los aliados ganan +1 de ataque y +2 de vida.',
    flavor: 'Trabá los escudos, respirá con ellos, resistí con ellos.'
  },
  'virus-of-dusk': {
    name: 'Virus del Ocaso',
    text: 'Se adjunta a un aliado enemigo: tiene -5 de ataque.',
    flavor: 'Se propaga cuando se apagan las luces.'
  },
  'virus-of-neon': {
    name: 'Virus de Neón',
    text: 'Al entrar: el héroe gana 1 de energía por cada aliado Mejorado propio.'
  },
  'virus-of-the-silent-trail': {
    name: 'Virus del Rastro Silencioso',
    text: 'Cuando entra otro Hacker propio: el héroe enemigo pierde 1 de energía.'
  },
  'void-high-priest': {
    name: 'Sumo Sacerdote del Vacío',
    text: 'Cuando muere un aliado enemigo con una maldición: gana +2 de ataque y +2 de vida.'
  },
  'volatile-fortune-teller': {
    name: 'Adivino Volátil',
    text: 'Al entrar: quema a un aliado enemigo al azar (3). Al morir: hace 1 de daño de fuego a todos los aliados enemigos.'
  },
  'volatile-mark': {
    name: 'Marca Volátil',
    text: 'Se adjunta a un aliado enemigo: cuando muere, hace 4 de daño de sombra al héroe enemigo.'
  },
  'volatile-runecarver': {
    name: 'Tallarrunas Volátil',
    text: 'Al entrar: si hay otro Hechicero propio, hace 2 de daño a un aliado enemigo al azar.'
  },
  'vorhals-flagellant': {
    name: 'Flagelante de Vorhal',
    text: 'Cuando entra otro Cultista propio: hace 2 de daño de sombra al héroe enemigo. Al morir: invoca un Esqueleto Alzado.'
  },
  'vorhals-spike': {
    name: 'Púa de Vorhal',
    text: 'Hace 10 de daño de tiempo a un slot enemigo. Consumir 2; si lo hace, se ganan 2 Cronos en esta fase.'
  },
  'vow-of-the-dawn': { name: 'Voto del Alba', text: 'Un aliado propio gana +2 de vida y Robo de vida.' },
  'wandering-ferryman': {
    name: 'Barquera Errante',
    text: 'Al morir: pone una copia suya en la mano.',
    flavor: 'Rema por ríos de tiempo.'
  },
  'wandering-gust': {
    name: 'Ráfaga Errante',
    text: 'Al entrar: aturde a un aliado enemigo al azar. Al morir: los aliados se curan 3.'
  },
  'wandering-mist': {
    name: 'Neblina Errante',
    text: 'Cuando entra otro Elemental propio: gana +1 de ataque y +1 de vida.'
  },
  'wandering-monolith': {
    name: 'Monolito Errante',
    text: 'Al empezar cada fase: un aliado propio al azar gana +1 de ataque y +1 de vida. (3 usos)'
  },
  'wandering-plan': {
    name: 'Plan Errante',
    text: 'Hace 2 de daño a todos los aliados enemigos.',
    flavor: 'El plan cambia en cada era.'
  },
  'wandering-rune': {
    name: 'Runa Errante',
    text: 'Se adjunta a un aliado propio: gana +4 de vida. Canalizar: cuando se lanza un hechizo propio, gana +1 de ataque.'
  },
  'wandering-sage-staff': {
    name: 'Báculo del Sabio Errante',
    text: '',
    flavor: 'Cada nudo de la madera es una lección.',
    ability: { name: 'Meditar', text: 'Roba una carta.' }
  },
  'wandering-stasis': {
    name: 'Estasis Errante',
    text: 'Devuelve a la mano de su dueño a todos los aliados enemigos de costo 2 o menos.',
    flavor: 'El tiempo se detiene a mirar alrededor.'
  },
  'wandering-wanderer': {
    name: 'Vagabundo Errante',
    flavor: 'Ni él sabe adónde va.',
    ability: { name: 'Descanso', text: 'El héroe propio se cura 3.' }
  },
  'war-fang-tiger': {
    name: 'Tigre Colmillo de Guerra',
    text: 'Su habilidad se paga con energía (⚡).',
    flavor: 'Gasta su vida entera en un solo salto.',
    ability: { name: 'Último Salto', text: 'Destruye un aliado enemigo. Al final de esta fase, este aliado muere.' }
  },
  'warpick-of-iron': {
    name: 'Pico de Guerra de Hierro',
    text: 'Al equiparlo: destruye la armadura enemiga.',
    flavor: 'Hecho para abrir yelmos como nueces.'
  },
  'warpick-of-rage': {
    name: 'Pico de Guerra de la Ira',
    text: 'Cuando el héroe ataca con él: gana +1 de ataque.',
    flavor: 'Atraviesa armaduras y paciencias por igual.'
  },
  'warpick-of-the-last-stand': {
    name: 'Pico de Guerra de la Última Defensa',
    text: 'Cuando el héroe ataca con él: la armadura enemiga pierde 1 de durabilidad.',
    flavor: 'La llevan quienes se niegan a retroceder.'
  },
  'warpick-of-the-warlord': {
    name: 'Pico de Guerra del Caudillo',
    text: 'Al equiparlo: la armadura gana +2 de durabilidad.',
    flavor: 'Rompió coronas.'
  },
  'weary-merchant': {
    name: 'Mercader Cansada',
    text: 'Al morir: el héroe gana 2 de energía y los aliados se curan 2.',
    flavor: 'Vendió todo menos su descanso.'
  },
  'weary-plan': {
    name: 'Plan Cansado',
    text: 'Roba una carta por cada aliado Mejorado propio (hasta 2).',
    flavor: 'No es elegante, pero funciona.'
  },
  'weary-stasis': {
    name: 'Estasis Cansada',
    text: 'Congela a un aliado enemigo de costo 2 o menos.',
    flavor: 'Hasta el tiempo necesita descansar.'
  },
  'whisper-of-the-pit': {
    name: 'Susurro del Foso',
    text: 'Al morir: envenena a todos los aliados enemigos (1). Su habilidad se paga con energía (⚡).',
    ability: { name: 'Susurro', text: 'Envenena al héroe enemigo (2).' }
  },
  'whispering-void-spawn': {
    name: 'Engendro del Vacío Susurrante',
    text: 'Al entrar: hace 1 de daño de sombra al héroe enemigo por cada Horror propio. Al morir: invoca un Esqueleto Alzado.'
  },
  'wild-boar': {
    name: 'Jabalí Silvestre',
    text: 'Al atacar: el héroe enemigo pierde 1 de energía.',
    flavor: 'Primero embiste, después nunca piensa.',
    ability: { name: 'Embestida', text: 'El héroe enemigo pierde 1 de energía.' }
  },
  'wild-crossbow': {
    name: 'Ballesta Silvestre',
    text: 'Al equiparla: hace 4 de daño a cada aliado enemigo que sea Presa.',
    flavor: 'Encordada con lianas y mal genio.'
  },
  'wild-shot': {
    name: 'Disparo Silvestre',
    text: 'Hace 7 de daño a un aliado enemigo, o 14 si es Presa. Rápida.',
    flavor: '¿Apuntado? No mucho. ¿Letal? Mucho.'
  },
  'wild-tyrant': {
    name: 'Tirano Silvestre',
    text: 'Al entrar: invoca una Cría de Raptor.',
    flavor: 'La selva tiembla cuando se despierta.',
    ability: { name: 'Crecer', text: 'Gana +1 de ataque y +1 de vida.' }
  },
  'wind-up-mechanic': {
    name: 'Mecánica a Cuerda',
    text: 'Al terminar cada fase: un artefacto propio al azar con usos gana 1 uso.',
    flavor: 'Girá la llave y alejate.'
  },
  'wind-up-soldier-of-pistons': {
    name: 'Soldado de Cuerda de Pistones',
    text: 'Al entrar: hace 1 de daño a un aliado enemigo al azar por cada artefacto propio.'
  },
  'wind-up-tin-sentry': {
    name: 'Centinela de Hojalata a Cuerda',
    text: 'Al entrar: pone el primer Autómata del mazo arriba de todo. Su habilidad se paga con energía (⚡).',
    ability: { name: 'Descarga', text: 'Aturde a un aliado enemigo.' }
  },
  'wired-tripwire': {
    name: 'Cable Trampa Conectado',
    text: 'Cuando se invoca un aliado enemigo: lo congela.',
    flavor: 'Un cable, cien voltios.'
  },
  'wise-stasis': {
    name: 'Estasis Sabia',
    text: 'Congela a un aliado enemigo. Si ya estaba congelado, le hace 4 de daño arcano.',
    flavor: 'Los sabios saben cuándo detener el reloj.'
  },
  'xulthars-crystal': {
    name: 'Cristal de Xulthar',
    text: 'Al empezar cada fase: Consumir 2; si lo hace, los aliados ganan +1 de ataque y +1 de vida.'
  },
  'xulthars-void-spawn': {
    name: 'Engendro del Vacío de Xulthar',
    text: 'Cuando entra otro Horror propio: envenena al héroe enemigo (2). Al morir: hace 4 de daño de sombra al héroe enemigo.'
  },
  'young-stonethrower': {
    name: 'Lanzapiedras Joven',
    text: 'Cuando entra otro Cavernario propio: gana +1 de ataque y +1 de vida. Al atacar: hace 2 de daño de tierra al héroe enemigo.'
  },
  'young-tyrant': {
    name: 'Tirano Joven',
    text: 'Al atacar a una Presa: gana +1 de ataque.',
    flavor: 'Un rey en formación, ya un tirano.',
    ability: { name: 'Crecer', text: 'Gana +1 de ataque y +1 de vida.' }
  }
}
