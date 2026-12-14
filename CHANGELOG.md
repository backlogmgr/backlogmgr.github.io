# Historial de cambios

Lo más reciente arriba. La app también lo muestra en Ajustes → Datos y copias → Novedades.

## Versión 63
- Mando en la Thor: ahora solo se mueve la pantalla que tiene el foco, ya no se pone blanquecina la de arriba y al salir de la app se cierra también la de abajo (hay que instalar el APK 1.2). Si el mando no responde en el navegador, prueba a pulsar un botón primero.

## Versión 62
- Manejo con mando: cruceta o stick izquierdo mueven el foco, A abre, B vuelve, stick derecho hace scroll, L1/R1 cambian de lista, Start abre el menú. En la Thor, el detalle de la pantalla de abajo sigue al juego marcado. Se puede desactivar o intercambiar A y B en Ajustes → Apariencia.

## Versión 61
- RetroAchievements: en Ajustes pones tu usuario y tu clave de la API. Los juegos retro muestran sus logros en el detalle, puedes traer los que ya has jugado allí y ver el resumen de tu perfil.
- Nuevo interruptor en Ajustes → Apariencia para quitar solo los personajes y bichitos de los temas especiales (el resto del tema se queda igual).

## Versión 60
- Deslizar hacia los lados en una lista te lleva a la anterior o a la siguiente; en la primera, deslizar hacia la derecha abre el panel lateral.
- En pantallas bajas (como las de una consola portátil) la cabecera, el menú de abajo y la barra de filtros se esconden al bajar por la lista y vuelven al subir.
- App de Android con 2 pantallas: botón en la cabecera para cambiar entre lista arriba y detalle abajo, detalle arriba y lista abajo, o una sola pantalla.

## Versión 59
- Preparada para la app de Android con 2 pantallas (AYN Thor): la lista en una pantalla y el detalle del juego en la otra. En la web y la PWA no cambia nada.

## Versión 58
- Arreglos en los temas especiales: Game Boy con marco más fino que ya no tapa el menú de abajo, números del menú sin recortar, botón «Eliminar» legible en Game Boy, portada más grande en el detalle del juego y barras de desplazamiento con el estilo del tema.
- Al elegir un tema, la tira de temas ya no vuelve al principio: se queda donde estaba.
- Animaciones nuevas en Arcade (estrellas y luces parpadeantes), Game Boy (partículas y un bicho pixelado que camina) y NES (nubes, un caballero que camina y un slime que salta).
- Personajes originales en píxeles y low-poly en NES, Game Boy, Arcade, Mega Drive y PlayStation 1 (diseños propios, sin personajes de ninguna saga).

## Versión 57
- Nuevos temas especiales (Ajustes → Apariencia → Temas especiales): 17 con fuentes, formas, efectos y animaciones propios. Arcade, Game Boy, NES, Mega Drive, Dreamcast, PlayStation 1, Xbox 360, Steam Deck, Hoguera, Aventura, Visor HUD, Cyberpunk, Refugio (terminal) y las cuatro estaciones. La app funciona igual en todos.
- Los colores de las 6 listas (Jugando, Backlog, Deseados, En espera, Abandonados y Completados) ahora cambian con el tema, también en las barras, las etiquetas y los botones.
- Estilo nuevo en 16 temas (hilos finos del color del tema, brillo suave y botones con degradado) y Realeza rediseñado en morado y oro.
- El logo de la cabecera y el del panel lateral son ahora idénticos y toman los colores del tema. El icono de la app en la pantalla de inicio no cambia.

## Versión 56
- Temas de color: 24 para elegir (12 oscuros y 12 claros) en Ajustes → Apariencia. Cambia entre Oscuro y Claro y desliza las miniaturas para ver y probar cada tema al instante.
- «Automático» ahora te deja elegir un tema para el modo oscuro y otro para el claro, y la app usa el que toque según tu móvil o PC.
- La barra del navegador del móvil y el arranque de la app toman el color del tema, sin parpadeo.

## Versión 55
- Detalle del juego más claro: portada más pequeña con Coronado y Casual junto al título, enlaces y oferta de Steam encima de los desplegables, cada desplegable con un resumen de lo que contiene, y la lista (Jugando, Backlog…) en una barra fija abajo siempre a mano.
- Modo compacto (Ajustes → Apariencia): una columna con más juegos por pantalla.
- Deshacer en vez de confirmar: al mover un juego de lista o eliminarlo sale un aviso con «Deshacer» (eliminar ya no pide pulsar dos veces).
- Listas vacías con botones para añadir un juego o importar desde Steam, mensaje mejor en búsquedas sin resultados, botones táctiles de al menos 44 px, animación al completar un juego (la tarjeta late y vibra un instante) y respeto a «reducir movimiento».

## Versión 54
- Logros de Steam: en el detalle de un juego de Steam hay una sección plegable «Logros de Steam» con el progreso («12 / 50»), cada logro con su icono, descripción, % de jugadores que lo tiene y fecha, y un botón «Marcar como Coronado» cuando los tienes todos. Solo se piden a Steam al desplegar la sección. Hace falta pegar el nuevo worker.js en Cloudflare.

## Versión 53
- En «Mi orden», mantén pulsada cualquier parte de una tarjeta para arrastrarla (ya no se activa la selección múltiple); sigues pudiendo tocar el número para elegir la posición.
- El detalle del juego ahora tiene secciones plegables (Partidas y valoración, Horas y duración, Saga etiquetas y colecciones), cerradas por defecto, para que sea menos largo.
- Copia automática en el dispositivo: una al día al abrir la app (las últimas 7), con botón «Restaurar» en Ajustes → Datos y copias, y un aviso suave si llevas más de un mes sin exportar un archivo.
- Aviso de juegos «estancados»: los que llevan 3 semanas en «Jugando» sin tocarse, con botones para pasarlos a En espera, abandonarlos o seguir con ellos (como mucho una vez por semana; se puede desactivar).
- El botón «Traer horas de Steam» queda alineado con el campo de horas jugadas.

## Versión 52
- «Mi orden» ahora se ve como una lista normal, con las mismas tarjetas. Cada juego lleva su número de posición arriba a la izquierda: tócalo para elegir «Al principio», subir, bajar, «Al final» o escribir la posición exacta, o mantenlo pulsado y arrastra la tarjeta a su sitio.
- Estadísticas: los juegos con la misma fecha de inicio y de fin ya no cuentan en el año (suelen ser importaciones antiguas).

## Versión 51
- Ofertas de Steam (opcional, en Ajustes → Steam): los juegos de Deseados con ID de Steam muestran una etiqueta verde con el descuento, sale un aviso al abrir la app (como mucho una vez al día), hay un filtro «En oferta» y puedes elegir el país de los precios.
- Nuevo botón «Buscar en Steam mis deseados sin vincular»: propone el juego de Steam que corresponde a los deseados que no vienen de Steam para poder vigilar sus ofertas.
- Los juegos con ID de Steam tienen un enlace «Ver en Steam» en su ficha (y el historial de precios en SteamDB si están en Deseados).
- Horas jugadas de Steam: botón «Traer horas de Steam» en la ficha del juego y acción «Horas de Steam» en la selección múltiple. Hace falta pegar el nuevo worker.js en Cloudflare para las ofertas.

## Versión 50
- Las copias de seguridad ahora guardan todo (juegos con todos sus datos, etiquetas, sagas, colecciones, tier lists y ajustes) y «Restaurar la copia completa» deja la app tal cual estaba; «Volver a esta versión» de la nube también devuelve etiquetas y colecciones.
- Etiquetas en el detalle del juego: se añaden al tocarlas, el teclado ya no se cierra, la búsqueda entiende abreviaturas («puz, acti, horr»), «Ver todas» va por orden alfabético y una saga se quita volviendo a pulsarla.
- El teclado ya no se cierra al pasar de un campo a otro en la ficha del juego, y la X de la búsqueda no lo vuelve a abrir.
- Orden por progreso en Todos: completados, jugando, en espera, abandonados, deseados y backlog, y dentro de cada uno por progreso. Nuevo botón «Quitar filtros».
- Progreso por capítulos: al completar se llenan todos los capítulos y la miniatura muestra «14/33 caps». Tocar sin querer la barra al 100 % ahora pide confirmación, y el aviso de «¿Al 100 %?» ya no se corta en el móvil.
- **Compras de la wishlist**: si compras en Steam un juego que tenías en Deseados, la app lo detecta (al vincular con Steam, o al abrirla, una vez al día) y te propone pasarlo a Backlog. Se activa o desactiva en Ajustes → Steam, donde también hay «Comprobar ahora».

## Versión 49
- **Lista de deseados de Steam**: en Ajustes → Steam, «Traer mi lista de deseados» trae tu wishlist (debe estar en Público) a «Deseados», con la misma pantalla de revisión que la biblioteca. **Hay que pegar el nuevo `worker.js` en Cloudflare.**

## Versión 48
- **Recomendar por enlace**: en la selección múltiple, «Recomendar por enlace» crea un texto con un **enlace corto** y una imagen de la app para compartir (con tu mensaje al principio). Quien lo abre revisa la lista, marca lo que quiere y lo añade donde prefiera (por ejemplo a Deseados). **Hay que volver a pegar `worker.js` en Cloudflare** para que el enlace sea corto; sin eso se usa el largo.
- **Nueva barra de selección**: en el móvil, contador y «Todos» arriba y un botón «Acciones» que abre una hoja; en el PC, un panel lateral a la derecha con las acciones agrupadas.
- Al terminar una importación (recomendaciones, Steam, listas) puedes poner etiquetas o una saga a todos los juegos añadidos de una vez; la pantalla final es más clara.

## Versión 47
- Los juegos abandonados traen el botón **«Reintentar»** en vez de «Jugar».
- Los juegos completados con horas jugadas muestran solo ese tiempo en la tarjeta; si no tienen, se queda el de HowLongToBeat.
- En inglés, el «left» ya no se pega a las horas jugadas de la tarjeta.
- La sección Steam pide siempre la **clave de la API** (gratuita, con enlace para conseguirla): sin ella no se puede leer la biblioteca. El perfil se sigue escribiendo para saber de quién es.
- Steam tiene su propia sección en Ajustes, debajo de Sincronización (ya no está en Datos y copias).
- Nuevo **«Vincular mis juegos y traer horas»**: busca en tu biblioteca los juegos que ya tenías en la app (de cualquier plataforma), te deja revisar la lista y los vincula con Steam con sus horas jugadas.

## Versión 46
- Steam: lista de **juegos ignorados**. Al revisar una importación, «Ignorar para siempre los desmarcados» los oculta en futuras importaciones; se sincroniza y se gestiona desde la pantalla de Steam.
- Barra lateral de PC con scroll propio y logo con fondo opaco (ya no se ve el texto detrás).
- Sincronización: se sube lo pendiente al pasar la app a segundo plano o cerrarla.

## Versión 45
- Nuevo campo **Horas jugadas** en cada juego (a mano o desde Steam): sale en la tarjeta junto a la duración de HowLongToBeat, se puede ordenar por él y se sincroniza.
- Steam tiene su propio botón en Ajustes → Datos y copias («Steam: biblioteca y horas»): al importar la biblioteca se guardan las horas jugadas y «Actualizar horas jugadas de mis juegos» las pone al día en los juegos de PC que ya tienes (los vincula por nombre; no baja las horas escritas a mano).
- Las importaciones CSV/JSON entienden una columna de horas jugadas.

## Versión 44
- Steam: si la lectura normal no funciona, se puede usar una clave gratuita de la API de Steam (opción desplegable en «Importar lista»). Los errores indican qué ha respondido Steam. **Hay que volver a pegar `worker.js` en Cloudflare.**
- La barra inferior del móvil vuelve a mostrar el número de juegos de cada lista.
- Editar un juego antes de añadirlo: botones «Añadir» fijos abajo y aviso al cancelar si hay cambios.
- Importaciones: «Añadir este juego ahora» en cada fila editada y borrador automático para retomar una importación cerrada por error.
- Arreglos: filtro de etiquetas/sagas atascado cuando ya no existen, salto del formulario al escribir la saga y novedades de la v43 sin traducir en inglés.

## Versión 43
- **Importar la biblioteca de Steam**: en «Importar lista» pon tu perfil (nombre, ID de 17 cifras o enlace). Pasa por la pantalla de revisión (avisos de repetidos y de lo que ya tienes), con las horas jugadas, filtro «solo jugados / solo sin jugar» y las bandas sonoras, demos y herramientas sin marcar. El perfil y los «Detalles del juego» deben estar en **Público**.
- **Hay que actualizar el Worker**: pega el nuevo `worker.js` en Cloudflare (ruta nueva `/steam`, sin clave de API; usa la lista pública del perfil).
- Colecciones por saga o etiqueta: se puede quitar un juego concreto (detalle y selección múltiple); los quitados a mano se ven en la colección para devolverlos.

## Versión 42
- Colecciones propias con nombre y color: sagas, etiquetas y juegos sueltos; en el panel lateral («Mis colecciones»), con «Editar» dentro de cada una y su selector en el detalle del juego.
- Selección múltiple: botón «Colecciones» (Coronado, Casual y las tuyas) para varios juegos a la vez.

## Versión 41
- Barra lateral en PC (logo, listas, colecciones, herramientas). En móvil, panel lateral deslizante (botón ☰ o desde el borde izquierdo) con logo, colecciones y herramientas, y barra inferior de iconos con las 6 listas.
- Colecciones fijas: Todos (turquesa), Casual (marrón claro) y Coronados (oro, corona en la miniatura; aviso opcional «¿Al 100 %?» al completar).
- Progreso con dos modos (botón en el detalle): porcentaje con máximo por juego (112 %, 300 %) o por capítulos.
- Varias plataformas por juego, registro de partidas e importar con «;» (venía de la v40, que no llegó a publicarse).

## Versión 40 (publicada junto con la 41)
- Varias plataformas por juego (la principal ★ sale en la tarjeta como «Switch +1»; el filtro busca en todas).
- Registro de partidas con inicio y fin; las fechas antiguas pasan a ser la primera partida; rejugar añade una nueva.
- Importar: plataformas separadas por «;».
- Las estadísticas por plataforma usan la principal; el resumen anual usa la fecha de fin de la última partida.

## Versión 39
- Filtro de sagas igual que el de etiquetas (hoja con buscador, incluir ✓ / excluir ✕).
- Selección múltiple: etiquetas y sagas más usadas a la vista con «Ver todas»; tocar una saga la aplica a todos; se ve qué saga tienen los seleccionados.
- La flecha que despliega los filtros va junto a la de orden ↑/↓.
- Barra de búsqueda con X propia (algunos móviles no mostraban la del navegador) y barra de selección múltiple reordenada en una cuadrícula de tres filas.

## Versión 38
- Ficha: etiquetas más usadas a la vista (con «Ver todas»), sugerencias de saga propias, barra de progreso rediseñada.
- Selección múltiple: «Etiquetas y saga» (etiquetas y saga para todos los seleccionados).
- Etiquetas: rueda de color personalizado además de los colores de la lista.
- Plantillas de ejemplo CSV / JSON / TXT (Ajustes → Datos y copias, y en la pantalla de importar).
- «Añadir y seguir buscando» en «Editar y añadir». Filtro de sagas traducido.

## Versión 37
- «Editar y añadir»: en Añadir juego, el botón ✎ de cada resultado (o el botón junto a «sin buscar») abre la ficha completa antes de guardar; no se guarda nada hasta pulsar «Añadir».
- Varias etiquetas a la vez en la ficha (marcar sugeridas o escribirlas separadas por comas).
- Sagas: campo por juego, filtro, orden por saga, asignación masiva desde la selección múltiple y columna `saga` en las importaciones.
- El filtro de duración y el orden por tiempo pueden usar un tipo de horas concreto (Historia / Extras / Completista).
- Etiquetas en su propia sección de Ajustes.

## Versión 36
- Marcar etiquetas en el filtro o en la selección múltiple ya no devuelve la lista al principio.
- Las etiquetas se buscan por relevancia (exacta, empieza por, palabra que empieza, contiene) y el filtro y la selección múltiple tienen buscador propio.

## Versión 35
- Etiquetas con lista central (color, renombrar, fusionar, borrar en todos los juegos): Ajustes → Datos y copias → Gestionar etiquetas.
- Autocompletado al escribir una etiqueta en la ficha del juego; el botón «Etiquetas» de la selección múltiple las pone o quita a varios juegos a la vez.
- Filtro de etiquetas con incluir (✓) / excluir (✕) y modo «todas» o «cualquiera».
- Historial de cambios por versión en Ajustes → Datos y copias. Para versiones futuras, añade una entrada al principio de `CHANGELOG` y sube `APP_VER`.

## Versión 34
- Buscador con ✕ y sin distinguir tildes.
- Los filtros muestran cuántos juegos hay por plataforma y por tag; nuevas opciones «Sin plataforma» y «Sin tags». Las plataformas más usadas salen primero.
- La cabecera y las pestañas cuentan lo que se ve con los filtros («3 de 20 juegos»).
- Completados: orden por fecha de fin o de inicio (sin fecha, al final) y filtro por año.
- Pulsación larga en una portada para empezar a seleccionar; «Horas» salta los juegos que ya tienen datos.
- Horas a mano con ✎, las de HowLongToBeat con «~». Deseados → botón «Al backlog». Aleatorio también desde Jugando.
