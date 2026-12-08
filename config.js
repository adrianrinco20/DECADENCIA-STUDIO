/**
 * ═══════════════════════════════════════════════════════════════
 *  CONFIGURACIÓN DEL CATÁLOGO — Edita solo este archivo
 * ═══════════════════════════════════════════════════════════════
 *
 *  Para agregar un sistema o mapa:
 *  1. Copia un bloque existente dentro de "systems" o "models"
 *  2. Cambia id, image, productName, name, description y features
 *  3. Pon la imagen en FOTOS/sistemas/ o FOTOS/mapas/
 *  4. Agrega traducciones en i18n.js con la misma clave "i18n"
 *     (ej: si i18n es "sys12", agrega sys12_title, sys12_desc, sys12_f1…)
 *
 *  Categorías de sistemas: dj | baile | economia | efectos | admin | ui
 *  Badges opcionales: popular | complete
 *
 *  Categorías de mapas: discoteca | evento | estudio
 *  Badges opcionales: popular | specialty
 *  Tipo especial: custom (sin imagen, botón Contactar)
 *
 *  robloxGameUrl — enlace al juego demo (botón "Ver servidor" en cada tarjeta)
 *  robloxUrl     — opcional por sistema, si quieres un enlace diferente
 *  price         — precio en dólares (USD) mostrado en la tarjeta
 *  downloadFile  — .rbxm libre en "sistemas rbxm/" (Descargas → Scripts libres)
 *  downloadFileEncrypted — opcional: ruta/nombre distinto en ScriptsEncritados
 *                    (si no lo pones, usa el mismo nombre del libre)
 *  ScriptsEncritados/ — scripts encriptados
 *  downloadExtras — .rbxm que NO están en el catálogo público, solo en Descargas
 *
 *  DESCargas:
 *  - Scripts libres = carpeta "sistemas rbxm"
 *  - Scripts encriptados = carpeta "ScriptsEncritados" (mismos nombres)
 *  - Admin: correo + OTP EmailJS → genera códigos para clientes
 *
 *  fullKit       — kit completo (portada + galería en FOTOS/FULL KIT/)
 */

const siteConfig = {
  robloxGameUrl: 'https://www.roblox.com/es/games/107288715731984/DECADENCIA-STUDIO',
  robloxIcon: 'FOTOS/roblox-icon.png',

  /* Carpetas de descarga */
  downloadPaths: {
    free: 'sistemas rbxm',
    encrypted: 'ScriptsEncritados'
  },

  /*
   * Archivos que SÍ están en ScriptsEncritados (solo estos salen en la pestaña encriptados).
   * Convención: nombreLibre + "SCRIPT" + .rbxm
   * Ej: SISTEMA DE AVATAR.rbxm → SISTEMA DE AVATARSCRIPT.rbxm
   * Si el nombre es distinto, pon downloadFileEncrypted en ese sistema.
   */
  downloadEncryptedFiles: [
    'COLTELL BEBIDASCRIPT.rbxm',
    'SISTEMA ANTILAGSCRIPT.rbxm',
    'SISTEMA DE APODOSSCRIPT.rbxm',
    'SISTEMA DE AVATARSCRIPT.rbxm',
    'SISTEMA DE BOXEOSCRIPT.rbxm',
    'SISTEMA DE EVENTOSSCRIPT.rbxm',
    'SISTEMA DE MUSICASCRIPT.rbxm',
    'SISTEMA DE PANTALLASSCRIPT.rbxm',
    'SISTEMA DE STIKERSSCRIPT.rbxm',
    'SISTEMA EXCLUSIVOS ALAS Y BATESCRIPT.rbxm'
  ],

  /* Admin: entra con este correo + código que llega al email */
  downloadAdmin: {
    name: 'Admin',
    email: 'jhoanrincon88@gmail.com',
    files: ['all']
  },

  /*
   * EmailJS — solo para login del admin
   * Template: To {{to_email}} | cuerpo con {{otp_code}} y {{client_name}}
   */
  emailjs: {
    publicKey: '5zgS1wD9aBDyehbrI',
    serviceId: 'service_i5wvrqm',
    templateId: 'template_t7psyxf'
  },

  /* Secreto para firmar códigos de cliente (no lo compartas) */
  downloadCodeSecret: 'decadencia-codes-2026',

  /* Tasas aproximadas: 1 USD = X moneda local (puedes actualizarlas) */
  currencyRates: {
    BRL: 5.08,
    IDR: 18000
  },

  /* Descuento en todos los sistemas del catálogo (0 = sin descuento) */
  systemDiscountPercent: 0,

  systems: [
    {
      i18n: 'sys1',
      category: 'dj',
      image: 'FOTOS/sistemas/PANEL_DJ.webp',
      badge: 'popular',
      productName: 'Panel DJ — Super Panel de Control',
      name: 'Panel DJ — Super Panel de Control',
      price: 18,
      downloadFile: 'sistemas rbxm/SISTEMA DE DJ EFECTOS.rbxm',
      description: 'Panel completo con administración avanzada, iluminación personalizable, efectos visuales exclusivos, cámara, ambiente, ropa, tamaños y guardado en DataStore.',
      features: [
        'Sistema avanzado de administración',
        'Iluminación personalizable',
        'Efectos visuales exclusivos',
        'Más de 15 efectos de cámara',
        'Gestor de ropa por ID',
        'Sistema de ambiente configurable',
        'Modificador de tamaños de jugador',
        'Guardado automático mediante DataStore',
        'Zoom cinematográfico y efectos especiales',
        'Shake, Orbit Zoom, Spin 360 y más',
        'Personalización completa de avatares',
        'Compatible con sistemas de DJ',
        'Colores personalizables',
        'Configuración rápida y sencilla'
      ]
    },
    {
      i18n: 'sys2',
      category: 'dj',
      image: 'FOTOS/sistemas/panel_de_musica.png',
      productName: 'Panel de Música',
      name: 'Panel de Música',
      price: 30,
      downloadFile: 'sistemas rbxm/SISTEMA DE MUSICA.rbxm',
      description: 'Control musical completo con reproducción automática, buscador avanzado, sistema de DJs, favoritos y categorías musicales.',
      features: [
        'Música automática y aleatoria',
        'Skip mediante Gamepass',
        'Buscador avanzado',
        'Sistema de DJs',
        'Sistema de favoritos',
        'Categorías musicales',
        'Base de datos optimizada'
      ]
    },
    {
      i18n: 'sys3',
      category: 'baile',
      image: 'FOTOS/sistemas/SISTEMA_DE_BAILE_Y_SYCN.webp',
      badge: 'popular',
      productName: 'Sistema de Baile y Sync',
      name: 'Sistema de Baile y Sync',
      price: 30,
      downloadFile: 'sistemas rbxm/SISTEMA DE BAILES.rbxm',
      description: 'Panel moderno de bailes y emotes con sincronización entre jugadores, corazones, popularidad y DataStore incluido.',
      features: [
        'Sistema DataStore incluido',
        'Sistema de corazones y popularidad',
        'Personalización de colores del panel',
        'Sistema de guardar y cargar configuraciones',
        'Panel moderno de bailes y emotes',
        'Sistema de sincronización entre jugadores'
      ]
    },
    {
      i18n: 'sys4',
      category: 'economia',
      image: 'FOTOS/sistemas/sistema_de_moendas.webp',
      productName: 'Sistema de Monedas',
      name: 'Sistema de Monedas',
      price: 15,
      downloadFile: 'sistemas rbxm/SISTEMA DE MONEDAS.rbxm',
      description: 'Economía completa para tu servidor: ganar, regalar y comprar monedas con panel administrativo y guardado en DataStore.',
      features: [
        'Los jugadores pueden ganar monedas',
        'Sistema para regalar monedas',
        'Compra de monedas integrada',
        'Panel administrativo',
        'Guardado automático con DataStore',
        'Fácil configuración e instalación',
        'Interfaz moderna y optimizada'
      ]
    },
    {
      i18n: 'sys5',
      category: 'economia',
      image: 'FOTOS/sistemas/sistema_vip.webp',
      badge: 'popular',
      productName: 'Sistema VIP',
      name: 'Sistema VIP',
      price: 25,
      downloadFile: 'sistemas rbxm/SISTEMA VIP.rbxm',
      description: 'Membresías VIP con tienda integrada, regalos, panel administrativo, comandos exclusivos y guardado automático en DataStore.',
      features: [
        'Compra de membresías VIP integrada',
        'Sistema para regalar VIP a otros jugadores',
        'Panel de administración exclusivo',
        'Activar o desactivar beneficios VIP',
        'Comandos especiales para usuarios VIP',
        'Guardado automático mediante DataStore',
        'Tienda VIP con rangos y monedas VIP',
        'Confirmación de regalo integrada',
        'Otorga o elimina VIP manualmente',
        'Comandos: /size, /effect, /re, /rc',
        'Interfaz moderna y totalmente optimizada'
      ]
    },
    {
      i18n: 'sys6',
      category: 'efectos',
      image: 'FOTOS/sistemas/sistema_de_auras.webp',
      productName: 'Sistema de Auras',
      name: 'Sistema de Auras',
      price: 25,
      description: 'Auras exclusivas con panel de compra, monedas integradas, DataStore y efectos visuales optimizados para tu pista de baile.',
      features: [
        'Múltiples auras exclusivas',
        'Panel de compra y visualización incluido',
        'Sistema de monedas integrado',
        'Base de datos (DataStore) incluida',
        'Integración con sistema de niveles',
        'Efectos visuales optimizados y fluidos'
      ],
      downloadFile: 'sistemas rbxm/sistema_de_auras.rbxm'
    },
    {
      i18n: 'sys7',
      category: 'efectos',
      image: 'FOTOS/sistemas/sistema_de_alas.webp',
      productName: 'Sistema de Alas',
      name: 'Sistema de Alas',
      price: 25,
      downloadFile: 'sistemas rbxm/SISTEMA EXCLUSIVOS ALAS Y BATE.rbxm',
      description: 'Cinco estilos épicos de alas con vuelo completo, partículas personalizadas y animaciones fluidas.',
      features: [
        '5 estilos épicos de alas',
        'Sistema de vuelo completo incluido',
        'Efectos de partículas personalizados',
        'Animaciones fluidas y optimizadas',
        'Diseños únicos y detallados'
      ]
    },
    {
      i18n: 'sys8',
      category: 'admin',
      image: 'FOTOS/sistemas/SISTEMA_DE_ADMIN.webp',
      badge: 'complete',
      productName: 'Sistema Admin Completo',
      name: 'Sistema Admin Completo',
      price: 30,
      downloadFile: 'sistemas rbxm/SISTEMA DE ADMIN.rbxm',
      description: 'Administración avanzada con baneos, roles personalizados, registro de staff, tags y base de datos segura multi-servidor.',
      features: [
        'Sistema avanzado de administración',
        'Sistema de baneos y sanciones',
        'Creación de roles personalizados',
        'Registro completo del staff',
        'Sistema de Tags y nombres personalizados',
        'Base de datos segura y optimizada',
        'Comandos rápidos: Ir, Traer, Kick, Ban y más',
        'Historial completo de sanciones',
        'Roles con colores y permisos únicos',
        'Registro de actividad y sesiones del staff',
        'Importar y exportar configuraciones',
        'Compatibilidad Multi-Servidor',
        'Seguridad avanzada y protección total'
      ]
    },
    {
      i18n: 'sys9',
      category: 'admin',
      image: 'FOTOS/sistemas/sistema_de_editar_serve.webp',
      productName: 'Sistema Editar Servidor',
      name: 'Sistema Editar Servidor',
      price: 30,
      downloadFile: 'sistemas rbxm/SISTEMA EDICTAR SERVE.rbxm',
      description: 'Editor completo del servidor con construcción, modelos prediseñados, cielos, colores RGB, materiales y guardado con DataStore.',
      features: [
        'Herramientas de construcción integradas',
        'Inserción de modelos prediseñados',
        'Sistema de cielos personalizados',
        'Selector avanzado de colores RGB',
        'Materiales y texturas configurables',
        'Editor de propiedades en tiempo real',
        'Guardado de eventos con DataStore',
        'Mover, escalar y girar objetos con precisión',
        'Insertar nuevas partes al instante',
        'Biblioteca de modelos prediseñados',
        'Soporte para imágenes y decals mediante ID',
        'Modificación de Skybox personalizada'
      ]
    },
    {
      i18n: 'sys10',
      category: 'ui',
      image: 'FOTOS/sistemas/sistema_de_pantalla.png',
      productName: 'Sistema de Pantalla V2',
      name: 'Sistema de Pantalla V2',
      price: 25,
      downloadFile: 'sistemas rbxm/SISTEMA DE PANTALLAS.rbxm',
      description: 'Pantallas con rotación automática de jugadores destacados, panel admin, selección manual y temporizador configurable.',
      features: [
        'Rotación automática de jugadores destacados',
        'Panel administrativo integrado',
        'Selección manual de jugadores',
        'Temporizador configurable',
        'Compatible con múltiples pantallas',
        'Fácil configuración e instalación',
        'Interfaz moderna y optimizada'
      ]
    },
    {
      i18n: 'sys11',
      category: 'ui',
      image: 'FOTOS/sistemas/sistema_de_fotos.png',
      productName: 'Sistema de Fotos V2',
      name: 'Sistema de Fotos V2',
      price: 20,
      downloadFile: 'sistemas rbxm/SISTEMA DE FOTOS.rbxm',
      description: 'Personaliza paredes, piso y techo con imágenes del catálogo o tus propias IDs, con cambios en tiempo real.',
      features: [
        'Selecciona imágenes del catálogo',
        'Usa tus propias ID de imágenes',
        'Aplica diseños al instante',
        'Cambios en tiempo real',
        'Personaliza paredes, piso y techo',
        'Interfaz sencilla y moderna',
        'Fácil configuración',
        'Optimizado para cualquier experiencia'
      ]
    },
    {
      i18n: 'sys12',
      category: 'economia',
      image: 'FOTOS/sistemas/donaciones.png',
      productName: 'Sistema de Donaciones',
      name: 'Sistema de Donaciones',
      price: 15,
      noDiscount: true,
      downloadFile: 'sistemas rbxm/SISTEMA DE DONACIONES.rbxm',
      description: 'Sistema de donaciones clásico con DataStore, niveles de donadores, efectos exclusivos, ranking automático y panel personalizable. Versión base sin cinemáticas V2.',
      features: [
        'DataStore integrado para guardar donaciones de forma segura',
        'Sistema de niveles de donadores con recompensas progresivas',
        'Efectos exclusivos para jugadores que apoyan el juego',
        'Ranking de donadores actualizado automáticamente',
        'Panel de donaciones con diseño avanzado y animaciones modernas',
        'Interfaz rápida, optimizada y fácil de usar',
        'Código limpio, organizado y fácil de configurar',
        'Compatible con PC, móvil y consola',
        'Ideal para cualquier tipo de juego de Roblox'
      ]
    },
    {
      i18n: 'sys13',
      category: 'ui',
      image: 'FOTOS/sistemas/pantalla de carga.png',
      productName: 'Sistema Pantalla de Carga y Actualizaciones',
      name: 'Sistema Pantalla de Carga y Actualizaciones',
      price: 18,
      downloadFile: 'sistemas rbxm/SISTEMA DE PANTALLA DE CARGA}.rbxm',
      description: 'Pantalla de carga con animaciones fluidas, interfaz moderna y sistema integrado para actualizar el servidor automáticamente.',
      features: [
        'Animaciones fluidas y diseño moderno',
        'Interfaz bonita y totalmente personalizable',
        'Sistema de actualizar servidor integrado',
        'Actualizaciones automáticas de versión',
        'Aviso de nueva versión con changelog',
        'Pantalla de reinicio mientras actualiza',
        'Barra de progreso y botón saltar',
        'DataStore para guardar configuración',
        'Colores, textos y logos editables',
        'Compatible con PC, móvil y consola',
        'Carga rápida, optimizada y estable'
      ]
    },
    {
      i18n: 'sys14',
      category: 'ui',
      image: 'FOTOS/sistemas/sistema  de 360.png',
      productName: 'Sistema 360 Para Fotos',
      name: 'Sistema 360 Para Fotos',
      price: 7,
      downloadFile: 'sistemas rbxm/SISTEMA DE 360 FOTOS.rbxm',
      description: 'Captura, gira y muestra tu estilo desde todos los ángulos con fotos épicas en HD, fondos, efectos, poses y galería integrada.',
      features: [
        'Vista 360° con rotación libre desde cualquier ángulo',
        'Fotos épicas con calidad profesional al instante',
        'Rotación automática y velocidad de giro ajustable',
        'Acercar y alejar la cámara con zoom',
        'Cambiar fondo entre opciones disponibles',
        'Efectos visuales y filtros para las fotos',
        'Pose del personaje personalizable',
        'Galería "Mis Fotos" con tus capturas',
        'Guarda y comparte tus fotos fácilmente',
        'Interfaz intuitiva, moderna y fácil de usar',
        'Compatible con PC, móvil y consola',
        'Totalmente personalizable a tu estilo'
      ]
    },
    {
      i18n: 'sys15',
      category: 'ui',
      image: 'FOTOS/sistemas/sistema apodo.png',
      productName: 'Sistema de Apodos V2',
      name: 'Sistema de Apodos V2',
      price: 20,
      downloadFile: 'sistemas rbxm/SISTEMA DE APODOS.rbxm',
      description: 'Personaliza tu identidad con apodos únicos. Tienda integrada, vista previa en juego y sistema completo para que cada jugador destaque.',
      features: [
        'Gran variedad de apodos exclusivos',
        'Personaliza tu estilo y personalidad',
        'Precios accesibles para todos los jugadores',
        'Destaca y gana reconocimiento en el servidor',
        'Tienda de apodos con buscador integrado',
        'Compra con monedas del juego',
        'Vista previa del apodo en el juego',
        'Guardado seguro con DataStore',
        'Colores, símbolos y efectos especiales',
        'Anti-exploits y protección total',
        'Sincronizado en todos los servidores',
        '100% personalizable y fácil de configurar'
      ]
    },
    {
      i18n: 'sys16',
      category: 'ui',
      image: 'FOTOS/sistemas/sistema de avatar.png',
      productName: 'Sistema de Avatar Avanzado',
      name: 'Sistema de Avatar Avanzado',
      price: 100,
      downloadFile: 'sistemas rbxm/SISTEMA DE AVATAR.rbxm',
      description: 'Personaliza tu estilo, destaca y expresa quién eres con catálogo completo, colores por parte del cuerpo, ajustes de proporción y guardado sincronizado.',
      features: [
        'Totalmente personalizable — ajusta cada detalle',
        'Colores avanzados por parte del cuerpo',
        'Gran catálogo: ropa, accesorios, animaciones y más',
        'Vista previa 3D del avatar en tiempo real',
        'Ajuste de cuerpo: tipo, cabeza, altura, ancho y proporción',
        'Paleta de colores y selector RGB para el cuerpo',
        'Panel de ropa y accesorios con categorías',
        'Panel de amigos e invitar amigos',
        'Guardar avatar y restablecer todo',
        'Sincronizado con DataStore en cualquier servidor',
        'Interfaz moderna, intuitiva y optimizada',
        'Compatible con PC, móvil y consola'
      ]
    },
    {
      i18n: 'sys17',
      category: 'baile',
      image: 'FOTOS/sistemas/sistema de boxeo.png',
      productName: 'Sistema de Boxeo V2',
      name: 'Sistema de Boxeo V2',
      price: 30,
      downloadFile: 'sistemas rbxm/SISTEMA DE BOXEO.rbxm',
      description: 'Combate completo con modos 1v1, ranked y entrenamiento. Ranking global, estadísticas avanzadas, animaciones fluidas y recompensas exclusivas.',
      features: [
        'Modos 1 VS 1, Ranked y Entrenamiento',
        'Animaciones fluidas: Jab, Crochet, Uppercut, Bloqueo y Esquivar',
        'Sistema de ranking por victorias, KOs y racha',
        'Leaderboard global con top jugadores',
        'Estadísticas: vida, energía, fuerza, defensa y velocidad',
        'Rangos y títulos: Campeón, Contendiente y más',
        'Modo entrenar y mejorar atributos',
        'Recompensas exclusivas: monedas, títulos e items',
        'Anti-exploits y protección contra trampas',
        'Guardado con DataStore',
        'Interfaz moderna con efectos neón',
        'Totalmente personalizable y configurable'
      ]
    },
    {
      i18n: 'sys18',
      category: 'efectos',
      image: 'FOTOS/sistemas/sistema de eventos.png',
      productName: 'Sistema de Eventos V2',
      name: 'Sistema de Eventos V2',
      price: 30,
      downloadFile: 'sistemas rbxm/SISTEMA DE EVENTOS.rbxm',
      description: 'Eventos automáticos para mantener tu servidor siempre activo: dinero, espuma, luces, corazones, burbujas y más con temporizador y panel intuitivo.',
      features: [
        'Eventos automáticos que se activan solos',
        'Sistema de temporizador con horarios y duración',
        'Eventos: dinero, espuma, luces, corazones y burbujas',
        'Panel de eventos activos con activación manual',
        'Fácil configuración con panel intuitivo',
        'Totalmente personalizable — editar y agregar eventos',
        'Optimizado sin lag — código ligero para el servidor',
        'Compatible con cualquier mapa',
        'DataStore para guardar configuración',
        'Anti-exploit y protección total',
        'Sincronizado — todos los jugadores ven los eventos'
      ]
    },
    {
      i18n: 'sys19',
      category: 'efectos',
      image: 'FOTOS/sistemas/aro de luz.png',
      productName: 'Halo de Luz Fiesta',
      name: 'Halo de Luz Fiesta',
      price: 15,
      downloadFile: 'sistemas rbxm/SISTEMA DE LUZ GRANDE.rbxm',
      description: 'Ilumina tu servidor con un show de luces increíble: aros de luz colgantes con efectos neón, eventos automáticos y temporizador configurable.',
      features: [
        'Show de luces con aros colgantes y efectos neón',
        'Eventos automáticos que se activan solos',
        'Sistema de temporizador con horarios y duración',
        'Fácil configuración con panel intuitivo',
        'Totalmente personalizable — editar y agregar efectos',
        'Sincronizado — todos los jugadores ven el show',
        'Optimizado sin lag — rendimiento eficiente',
        'DataStore para guardar eventos y configuración',
        'Anti-exploit y protección total',
        'Compatible con cualquier mapa de discoteca'
      ]
    },
    {
      i18n: 'sys20',
      category: 'ui',
      image: 'FOTOS/sistemas/SISTEMA DE STIKER.png',
      badge: 'popular',
      productName: 'Sistema de Stickers',
      name: 'Sistema de Stickers',
      price: 15,
      downloadFile: 'sistemas rbxm/SISTEMA DE STIKER.rbxm',
      downloadFileEncrypted: 'SISTEMA DE STIKERSSCRIPT.rbxm',
      description: 'Agrega un sistema de stickers completo y personalizable a tu juego: emojis clásicos, stickers propios y una interfaz lista para que tus jugadores se expresen.',
      features: [
        'Gran variedad de emojis clásicos listos para usar',
        'Stickers personalizados — sube tus propias imágenes',
        'Fácil de integrar y optimizado',
        'Totalmente personalizable a tu estilo',
        'Ligero y eficiente sin afectar el rendimiento',
        'Panel moderno con pestañas Emojis y Stickers',
        'Compatible con PC, móvil y consola',
        'Listo para usar en Roblox Studio'
      ]
    },
    {
      i18n: 'sys21',
      category: 'ui',
      image: 'FOTOS/sistemas/SISTEMA DE PANTALA IMAGENES.png',
      productName: 'Sistema de Pantallas por Imágenes',
      name: 'Sistema de Pantallas por Imágenes',
      price: 20,
      downloadFile: 'sistemas rbxm/SISTEMA DE PANTALA IMAGENES.rbxm',
      description: 'Pantallas personalizadas por imágenes para tu servidor: cambia fondos, escenas y ambientes con un panel intuitivo y presets listos para usar.',
      features: [
        'Pantallas controladas por imágenes personalizadas',
        'Interfaz intuitiva lista en minutos',
        'Ajusta tamaños, posiciones y transiciones',
        'Presets incluidos (Galaxy, Neon, Matrix, Moon y más)',
        'Activación ON/OFF por pantalla',
        'Optimizado para buen rendimiento',
        'Compatible con Roblox Studio',
        'Ideal para discotecas, eventos y lobbies'
      ]
    },
    {
      i18n: 'sys22',
      category: 'efectos',
      image: 'FOTOS/sistemas/SISTEMA DE LUCES.jpg',
      badge: 'complete',
      productName: 'Sistema de Efectos Integral',
      name: 'Sistema de Efectos Integral',
      price: 18,
      noDiscount: true,
      downloadFile: 'sistemas rbxm/SISTEMA DE LUCES.rbxm',
      description: 'Pack integral de efectos para tu servidor: menú maestro, fuego realista, humo de colores y beams ajustables, sincronizado al ritmo de la música. Versión base (sin el control total V2).',
      features: [
        'Sincronizado a ritmo de la música',
        'Menú principal centralizado (Maestro, Humo, Luces)',
        'Control de fuego realista con Auto ON',
        'Humo de varios colores con estado visible',
        'Beams ajustables con grosor y spread',
        'Paleta de colores y presets rápidos',
        'Fácil de usar e integrar',
        'Personalizable y optimizado',
        'Compatible con Roblox Studio',
        'Ideal para discotecas y shows en vivo'
      ]
    },
    {
      i18n: 'sys23',
      category: 'economia',
      image: 'FOTOS/sistemas/COLTELL BEBIDA.png',
      badge: 'popular',
      productName: 'Coltell Bebida V2',
      name: 'Coltell Bebida V2',
      price: 30,
      downloadFile: 'sistemas rbxm/COLTELL BEBIDA.rbxm',
      description: 'Crea tu marca de bebidas personalizada en Roblox: logo propio, múltiples sabores, vasos de alta calidad y una máquina expendedora lista para vender con tu identidad.',
      features: [
        'Logo personalizado de tu marca',
        'Múltiples sabores configurables',
        'Vasos de alta calidad',
        'Máquina expendedora integrada',
        'Vende con tu propia identidad',
        'Fácil de configurar e instalar',
        'Ideal para discotecas y negocios en juego',
        'Compatible con Roblox Studio'
      ]
    },
    {
      i18n: 'sys24',
      category: 'ui',
      image: 'FOTOS/sistemas/SISTEMA ANTILAG.jpg',
      badge: 'popular',
      productName: 'Sistema Anti-Lag Supremo V2',
      name: 'Sistema Anti-Lag Supremo V2',
      price: 12,
      downloadFile: 'sistemas rbxm/SISTEMA ANTILAG.rbxm',
      description: 'Optimiza el rendimiento de tu juego con un panel Anti-Lag: más FPS, más fluidez y ajustes de un clic para gráficos, partículas, sombras, niebla y agua.',
      features: [
        'Ajustes de un clic',
        'Aumenta la velocidad y el FPS',
        'Mejora garantizada de fluidez',
        'Gráficos bajos',
        'Sin partículas',
        'Sin sombras',
        'Sin niebla',
        'Sin agua',
        'Panel moderno Anti-Lag',
        'Compatible con Roblox Studio'
      ]
    },
    {
      i18n: 'sys25',
      category: 'efectos',
      image: 'FOTOS/sistemas/sistema de helado.jpg',
      badge: 'popular',
      productName: 'Sistema de Helado',
      name: 'Sistema de Helado',
      price: 25,
      downloadFile: 'sistemas rbxm/sistema de helado.rbxm',
      description: 'Crea tu propio helado en Roblox: varios sabores, vitrina y el efecto de congelamiento de cerebro para tu discoteca o negocio en juego.',
      features: [
        'Crea tu propio helado',
        'Varios sabores y colores',
        'Efecto congelamiento de cerebro',
        'Vitrina y mostrador incluidos',
        'Ideal para discotecas y eventos',
        'Compatible con Roblox Studio'
      ]
    },
    {
      i18n: 'sys26',
      category: 'efectos',
      image: 'FOTOS/sistemas/SISTEMA DE TORO.png',
      badge: 'popular',
      productName: 'Sistema de Toro Mecánico',
      name: 'Sistema de Toro Mecánico',
      price: 20,
      downloadFile: 'sistemas rbxm/SISTEMA DE TORO.rbxm',
      description: 'Toro mecánico para Roblox: pon a prueba el equilibrio de tus jugadores, juega con amigos, modo automático y un diseño exclusivo para tu servidor.',
      features: [
        'Juega con tus amigos',
        'Modo automático',
        'Diseño exclusivo',
        'Pon a prueba tu equilibrio',
        'Ideal para discotecas y eventos',
        'Compatible con Roblox Studio'
      ]
    },
    {
      i18n: 'sys27',
      category: 'efectos',
      image: 'FOTOS/sistemas/Sistema de Alas V2.png',
      badge: 'popular',
      productName: 'Sistema de Alas V2',
      name: 'Sistema de Alas V2',
      price: 35,
      downloadFile: 'sistemas rbxm/sistema_de_alasv2.rbxm',
      description: 'Seis alas únicas con animación de vuelo: vuela, explora y destaca. Diseños de alta calidad totalmente funcionales para tu servidor.',
      features: [
        '6 alas únicas incluidas',
        'Vuela en el juego',
        'Animación suave y única',
        'Totalmente funcional',
        'Diseño de alta calidad',
        'Ángel, mariposa, élite, demonio y dragón',
        'Compatible con Roblox Studio'
      ]
    },
    {
      i18n: 'sys28',
      category: 'economia',
      image: 'FOTOS/sistemas/sistema de donaciones V2.png',
      badge: 'popular',
      productName: 'Sistema de Donaciones V2',
      name: 'Sistema de Donaciones V2',
      price: 70,
      noDiscount: true,
      downloadFile: 'sistemas rbxm/sistema de donaciones V2.rbxm',
      robloxUrl: 'https://www.roblox.com/es/games/81594618702258/SISTEMA-DE-DONACIONES-Y-LUCES',
      description: 'Donaciones premium V2 con 4 cinemáticas épicas, paneles nuevos (Top Donadores, Top Acumulado y Más Recompensas), donaciones seguras y experiencia visual de alto impacto para tu servidor.',
      features: [
        '4 cinemáticas incluidas: The Demon King, The Celestial Order, Planetary Ascension y Anime Shadow Protocol',
        'Nuevo diseño de paneles V2',
        'Top Donadores con ranking en vivo',
        'Top Acumulado con niveles VIP',
        'Panel Más Recompensas con avatares y premios',
        'Cinemáticas únicas al donar',
        'Donaciones seguras con DataStore',
        'Experiencia premium para discotecas',
        'Botón Iniciar Secuencia listo para usar',
        'Compatible con Roblox Studio'
      ]
    },
    {
      i18n: 'sys29',
      category: 'efectos',
      image: 'FOTOS/sistemas/sistema de luces v2.png',
      badge: 'complete',
      productName: 'Sistema de Luces V2',
      name: 'Sistema de Luces V2',
      price: 55,
      downloadFile: 'sistemas rbxm/SISTEMA DE LUCES V2.rbxm',
      robloxUrl: 'https://www.roblox.com/es/games/81594618702258/SISTEMA-DE-DONACIONES-Y-LUCES',
      description: 'Control total de espectáculo V2: luces, fuego, humo, flashes y láser con paneles dedicados, auto sync con la música, texto en láser y secuencias listas para impresionar.',
      features: [
        'Panel maestro con Auto con la música',
        'Categorías: Fuego, Humo, Luces, Flashes y Láser',
        'Parar todo y Blackout en un clic',
        'Láser con texto personalizado (ej. HOLA)',
        'Movimientos láser: escanear, giro, onda, espiral 3D y más',
        'Fuego por grupos, lados y secuencias (ola, ping-pong, metralleta)',
        'Luces: anillo, moving, rotación, ola, remolino y respira',
        'Humo con cantidad, tamaño, velocidad y modos',
        'Sincroniza, personaliza y controla el show completo',
        'Ideal para discotecas y eventos en vivo',
        'Compatible con Roblox Studio'
      ]
    },
    {
      i18n: 'sys30',
      category: 'economia',
      image: 'FOTOS/sistemas/SISTEMA ZONA ROBUX.png',
      badge: 'popular',
      productName: 'Sistema Zona Robux — Fronteo',
      name: 'Sistema Zona Robux — Fronteo',
      price: 18,
      noDiscount: true,
      downloadFile: 'sistemas rbxm/SISTEMA ZONA ROBUX.rbxm',
      description: 'Zona de fronteo automática: enfrenta outfits, compara el valor en Robux y muestra quién tiene el look más caro. Ranking de victorias, 100% configurable y listo para tu discoteca.',
      features: [
        'Fronteo automático: ¿quién tiene el outfit más caro?',
        'Comparación VS Azul vs Rojo con valor en R$',
        'Top Fronteo con victorias en tiempo real',
        'Sistema automático y 100% configurable',
        'Estadísticas en vivo',
        'Rápido, justo y balanceado',
        'Personalizable a tu medida',
        'Control total del sistema',
        'Ideal para discotecas y servidores sociales',
        'Compatible con Roblox Studio'
      ]
    },
    {
      i18n: 'sys31',
      category: 'economia',
      image: 'FOTOS/sistemas/SISTEMA TIENDA ACCESORIOS.png',
      badge: 'popular',
      productName: 'Sistema Tienda de Ropa y Accesorios',
      name: 'Sistema Tienda de Ropa y Accesorios',
      price: 25,
      downloadFile: 'sistemas rbxm/SISTEMA TIENDA ACCESORIOS.rbxm',
      description: 'Tienda completa de ropa y accesorios: catálogo con probar/comprar, panel admin para colocar puntos y convertir IDs, 100% configurable para juegos de outfits.',
      features: [
        'Catálogo de ropa con vista previa 3D',
        'Botones Probar y Comprar por ítem',
        'Panel Admin para puntos de tienda',
        'Convierte IDs en Accesorio o Ropa',
        'Categorías: cabello, gafas, máscaras y más',
        '100% configurable',
        'Sistema admin incluido',
        'Ideal para juegos de outfits',
        'Compatible con Roblox Studio'
      ]
    },
    {
      i18n: 'sys32',
      category: 'economia',
      image: 'FOTOS/sistemas/EASYBAR.png',
      badge: 'popular',
      productName: 'Easy Bar',
      name: 'Easy Bar',
      price: 40,
      noDiscount: true,
      downloadFile: 'sistemas rbxm/EasyBar.rbxm',
      description: 'Tu bar más interactivo: NPCs funcionales (bartender y mesero), menú de bebidas, pedir con [E] y ambiente listo para hacer tu discoteca única.',
      features: [
        'NPC funcionales: bartender y mesero',
        'El bartender prepara y sirve bebidas',
        'Varias bebidas incluidas (Mojito, Blue Lagoon, Tequila Sunwave y más)',
        'Menú Easy Bar fácil de usar',
        'Pedir bebida con interacción [E]',
        'Ideal para discotecas y barras VIP',
        'Crea ambiente y hace tu bar memorable',
        'Optimizado y listo para integrar',
        'Compatible con Roblox Studio'
      ]
    },
    {
      i18n: 'sys33',
      category: 'efectos',
      image: 'FOTOS/sistemas/playstation 5.png',
      badge: 'popular',
      productName: 'PlayStation 5',
      name: 'PlayStation 5',
      price: 25,
      noDiscount: true,
      downloadFile: 'sistemas rbxm/playstation 5.rbxm',
      description: 'Consola PlayStation 5 para tu servidor: prop interactivo, detalle premium y ambiente gamer para discotecas, VIP o zonas chill.',
      features: [
        'Modelo PlayStation 5 listo para colocar',
       
        'Ideal para discotecas y lobbies',
        'Fácil de integrar en tu mapa',
        'Compatible con Roblox Studio'
      ]
    },
    {
      i18n: 'sys34',
      category: 'efectos',
      image: 'FOTOS/sistemas/Tabla del Amor.png',
      badge: 'popular',
      productName: 'Tabla de Amor',
      name: 'Tabla de Amor',
      price: 16,
      noDiscount: true,
      downloadFile: 'sistemas rbxm/TABLA DE AMOR.rbxm',
      description: 'Tabla del amor para tu servidor: interacción social, ambiente romántico y diversión para jugadores en discotecas y eventos.',
      features: [
        'Tabla de amor interactiva',
        'Ideal para discotecas y eventos',
        'Ambiente social y divertido',
        'Fácil de colocar e integrar',
        'Compatible con Roblox Studio'
      ]
    },
    {
      i18n: 'sys35',
      category: 'efectos',
      image: 'FOTOS/sistemas/Sistema de Caballos.png',
      badge: 'popular',
      productName: 'Sistema de Caballos',
      name: 'Sistema de Caballos',
      price: 30,
      noDiscount: true,
      downloadFile: 'sistemas rbxm/SISTEMA DE CABALLOS.rbxm',
      description: 'Monta, disfruta y presume tu caballo: dos caballos únicos (fuego y ángel), sistema optimizado y experiencia completa en un solo pack.',
      features: [
        'Dos caballos únicos: fuego y ángel',
        'Monta y disfruta la experiencia',
        'Sistema optimizado',
        'Efectos visuales premium',
        'Todo en un solo sistema',
        'Ideal para discotecas y mapas',
        'Compatible con Roblox Studio'
      ]
    },
    {
      i18n: 'sys36',
      category: 'ui',
      image: 'FOTOS/sistemas/Sistema Celular.png',
      badge: 'popular',
      productName: 'Sistema de Celular',
      name: 'Sistema de Celular',
      price: 40,
      downloadFile: 'sistemas rbxm/SISTEMA DE CELULAR.rbxm',
      description: 'Celular completo para Roblox: chats y grupos, galería, redes (Fotogram), música y ajustes. Diseño moderno para llevar tu servidor al siguiente nivel.',
      features: [
        'Celular completo y funcional',
        'Chats, grupos y mensajes filtrados',
        'Galería y redes sociales (Fotogram)',
        'Apps: música, cámara, ajustes y más',
        'Diseño moderno y personalizable',
        'Pantalla de bloqueo con widgets',
        'Ideal para discotecas y servidores sociales',
        'Compatible con Roblox Studio'
      ]
    }

  ],

  /* Solo Descargas (aún no a la venta en el catálogo). Sin imagen por ahora. */
  downloadExtras: [
    {
      i18n: 'dlx1',
      name: 'Pack de Bailes',
      downloadOnly: true,
      downloadFile: 'sistemas rbxm/PACK DE BAILES.rbxm'
    },
    {
      i18n: 'dlx2',
      name: 'Sistema de Armas Exclusivas',
      downloadOnly: true,
      downloadFile: 'sistemas rbxm/SISTEMA DE ARMAS EXCLUSIVA.rbxm'
    },
    {
      i18n: 'dlx3',
      name: 'Sistema de Freecam',
      downloadOnly: true,
      downloadFile: 'sistemas rbxm/SISTEMA DE FREECAM.rbxm'
    },
    {
      i18n: 'dlx4',
      name: 'Sistema de GIF',
      downloadOnly: true,
      downloadFile: 'sistemas rbxm/SISTEMA DE GIF.rbxm'
    },
    {
      i18n: 'dlx5',
      name: 'Sistema de Habitaciones',
      downloadOnly: true,
      downloadFile: 'sistemas rbxm/SISTEMA DE HABITACIONES.rbxm'
    },
    {
      i18n: 'dlx6',
      name: 'Sistema de Panel de Tiempo',
      downloadOnly: true,
      downloadFile: 'sistemas rbxm/SISTEMA DE PANEL DE TIEMPO.rbxm'
    },
    {
      i18n: 'dlx7',
      name: 'Sistema de Inventario',
      downloadOnly: true,
      downloadFile: 'sistemas rbxm/WPS SISTMA DE INVENTARIO.rbxm'
    },
    {
      i18n: 'dlx8',
      name: 'Sistema de Clones',
      downloadOnly: true,
      downloadFile: 'sistemas rbxm/SISTEMA DE CLONES.rbxm'
    },
    {
      i18n: 'dlx9',
      name: 'Sistema de Anuncio',
      downloadOnly: true,
      downloadFile: 'sistemas rbxm/SISTEMA DE ANUNCIO ROSA KARISHO.rbxm'
    }
  ],

  models: [
    {
      i18n: 'mod1',
      category: 'discoteca',
      image: 'FOTOS/mapas/bunker_v2.webp',
      badge: 'specialty',
      featured: true,
      productName: 'Bunker V2 — Complejo de Servidor',
      name: 'Bunker V2 — Complejo de Servidor',
      description: 'Modelo completo con múltiples zonas: lounge, bar, pista, áreas VIP y exteriores. Diseño futurista premium.',
      features: ['9+ áreas integradas', 'Luces neón y ambiente', 'Solo modelo del mapa', 'Sistemas no incluidos']
    },
    {
      i18n: 'mod2',
      category: 'evento',
      image: 'FOTOS/mapas/bunker_eventos.webp',
      badge: 'popular',
      productName: 'Bunker Eventos — Servidor Roblox',
      name: 'Bunker Eventos — Servidor Roblox',
      description: 'Mapa para eventos con escenografía de conciertos, zonas VIP, pedestales de avatar y tablón de donaciones.',
      features: ['Escenario para conciertos/DJ', 'Zonas VIP y relax', 'Pedestales de exposición', 'UI avanzada incluida en mapa']
    },
    {
      i18n: 'mod3',
      category: 'estudio',
      image: 'FOTOS/mapas/studio_de_musica.webp',
      productName: 'Studio de Música',
      name: 'Studio de Música',
      description: 'Complejo de estudio con recepción, sala de control, estudio en vivo y racks de equipos. Alto nivel de detalle.',
      features: ['Recepción integrada', 'Estudio en vivo + control', 'Panel hexagonal neón', 'Ideal para servidores musicales']
    },
    {
      i18n: 'mod4',
      category: 'evento',
      custom: true,
      productName: 'Mapa a medida',
      name: 'Mapa a medida',
      description: '¿Tienes una idea única? Diseño el mapa de tu discoteca o local según tu estilo y referencias.',
      features: ['100% personalizado', 'Revisiones incluidas', 'Entrega por acuerdo', 'Sistemas opcionales']
    }
  ],

  fullKit: {
    i18n: 'fullkit',
    productName: 'Decadencia Studio — Full Kit',
    name: 'Decadencia Studio — Full Kit',
    price: 80,
    robloxUrl: 'https://www.roblox.com/es/games/110333287670065/DECADENCIA-STUDIO-FULL-KIT',
    cover: 'FOTOS/FULL KIT/FULL KIT.png',
    image: 'FOTOS/FULL KIT/FULL KIT.png',
    downloadFile: 'sistemas rbxm/FULL KIT.rbxm',
    description: 'Kit completo de interfaz para un servidor profesional: música, bailes, donaciones, tienda, cámara, sync, comandos y paneles modernos en un solo paquete.',
    features: [
      'Interfaz moderna, elegante e intuitiva',
      'Sistema completo con todas las funciones esenciales',
      'Optimizado sin lag',
      'Totalmente personalizable',
      'Responsive: PC, móvil y tablet',
      'Fácil de usar para jugadores y admins',
      'Anti-exploit y DataStore integrado',
      'Sincronizado para todos los jugadores'
    ],
    gallery: [
      { image: 'FOTOS/FULL KIT/MUSICA.png', label: 'Música' },
      { image: 'FOTOS/FULL KIT/BAILES.png', label: 'Bailes' },
      { image: 'FOTOS/FULL KIT/DONACIONES.png', label: 'Donaciones' },
      { image: 'FOTOS/FULL KIT/SHOP.png', label: 'Tienda / Shop' },
      { image: 'FOTOS/FULL KIT/PANEL CAMARA.png', label: 'Cámara libre' },
      { image: 'FOTOS/FULL KIT/PANEL GLOBAL.png', label: 'Panel global' },
      { image: 'FOTOS/FULL KIT/PANEL RE.png', label: 'Comandos /re' },
      { image: 'FOTOS/FULL KIT/panel sync.png', label: 'Sync' },
      { image: 'FOTOS/FULL KIT/PANELES.png', label: 'Paneles' }
    ]
  }
};

const SYSTEM_TAG_KEYS = {
  dj: 'tag_dj',
  baile: 'tag_dance',
  economia: 'tag_economy',
  efectos: 'tag_effects',
  admin: 'tag_admin',
  ui: 'tag_screens'
};

const MODEL_TAG_KEYS = {
  discoteca: 'tag_club',
  evento: 'tag_event',
  estudio: 'tag_studio',
  custom: 'tag_custom'
};

const BADGE_KEYS = {
  popular: 'badge_popular',
  complete: 'badge_complete',
  specialty: 'badge_specialty',
  top: 'badge_top'
};
