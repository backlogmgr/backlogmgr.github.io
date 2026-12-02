# BacklogMGR

Gestor personal de backlog de videojuegos. Web instalable (PWA): funciona en Android y en PC, y sin conexión una vez cargada.

## Qué hace

- Seis listas: Jugando, Backlog, Deseados, En espera, Abandonados y Completados.
- Tarjetas con portada, plataforma y barra de progreso arrastrable. «Jugar» / «Completar» / «Rejugar» con un toque.
- Fechas de inicio y fin automáticas, valoración de 1 a 5 estrellas, nota de cierre, veces completado, etiquetas y duración estimada.
- Más de 90 plataformas en un desplegable alfabético (consolas desde NES y Game Boy, arcade, Steam Deck, Steam Machine…) y opción de escribir una propia.
- Búsqueda de juegos y portadas con SteamGridDB (tu clave personal). La portada solo se cambia desde SteamGridDB: toca la imagen en la ficha del juego y, si no es el juego correcto, busca otro dentro del selector.
- «¿A qué juego ahora?» (dado), estadísticas, filtros y buscador.
- **Sincronización entre dispositivos** con un código y cifrado de extremo a extremo (ver abajo).
- **Mi orden:** en el selector de orden, «Mi orden» muestra una lista compacta donde arrastras (⠿) para priorizar tu cola; el primero del backlog lleva la etiqueta «Siguiente», y ⤒ sube un juego al principio.
- **Selección múltiple:** el botón «Seleccionar» junto al título de la lista permite mover o eliminar varios juegos a la vez.
- **Barra de búsqueda compacta**: en el móvil solo se ven búsqueda, plataforma, orden y ↑/↓ (2 filas); la flecha ▾ despliega etiqueta, duración y ámbito de búsqueda (con un punto si hay filtros ocultos activos). La barra también se esconde al bajar después de buscar.
- **Barra en la cabecera (PC)**: a partir de 1100 px de ancho, la búsqueda y los filtros suben a la fila de los botones. En pantallas muy anchas (1600 px o más) caben todos; en las demás, etiqueta, duración y ámbito de búsqueda salen en un panel con la flecha ▾.
- **Resultados sin límite**: la búsqueda de juegos nuevos, la lista «No añadidos» y las portadas de SteamGridDB cargan más al llegar al final de la lista. SteamGridDB devuelve una lista fija de juegos; cuando se acaba, la búsqueda sigue con las páginas de HowLongToBeat (necesita el Worker actualizado), y esos juegos se añaden con sus horas y plataformas, buscando su portada por nombre.
- **Tier lists**: en el móvil, icono en la cabecera (cuadrícula de colores); en escritorio, entrada en el menú lateral. Crea varias tier lists con filas editables (nombre, color, orden, añadir/quitar), añade juegos de tus listas, otros que no tengas (buscados en SteamGridDB, con su portada) o escritos a mano, colócalos tocando (toca un juego y luego una fila) o arrastrando (en el móvil, mantén pulsado un momento), y expórtalas como imagen para compartir. «Sin colocar» queda siempre a la vista: bandeja fija abajo en el móvil (con tirador para ampliarla) y columna a la derecha en el PC. Se sincronizan con el resto de datos.
- **Reto anual y resumen del año** (en Estadísticas): pon una meta de juegos completados, mira cómo vas y genera una imagen con tu año para guardar o compartir. El reto se sincroniza.
- **Papelera de 30 días** con «Deshacer» al eliminar; se restaura desde Ajustes → Datos y copias.
- **Versiones de la nube:** una copia diaria durante 14 días; recupera juegos borrados o vuelve a cómo estaba la lista.
- **Tema** automático, oscuro o claro; **copiar tus listas como texto**; aviso si añades un juego que ya tienes.
- **Idioma** español o inglés (Ajustes → Apariencia). **Valoración con medias estrellas** (toca la mitad izquierda de la estrella) y orden por valoración. **Cada lista recuerda su propio orden** (por defecto: en espera A–Z, completados por valoración, el resto recientes). «Añadir a» parte de la lista en la que estás.
- **Plataformas desde HowLongToBeat:** al buscar un juego para añadirlo, bajo cada resultado sale una tira que se desliza en horizontal con **todas** las plataformas que da HowLongToBeat (si está en PC también Steam Deck y Steam Machine); toca una para añadirlo con ella. Al final de la tira, «Otros» es un desplegable con toda tu lista, porque HowLongToBeat a veces se equivoca. Si solo da una plataforma, se elige sola al tocar el juego. Si no lo conoce, la fila trae «Elegir plataforma». Incluye «Móvil».
- **Orden ↑/↓** en cada panel (botón junto al selector), **filtro por duración**, «Todas las plataformas», **horas que quedan** en los juegos que estás jugando, lista de los juegos sin duración tras «Buscar horas de todos» y **«¿A qué juego ahora?»** con filtros propios (lista, plataforma, duración y etiqueta).
- **Búsqueda con opciones:** al buscar en «Buscar en mis juegos…» eliges en qué lista buscar (o todas) y, al final, sale la sección «No añadidos» (con un botón para ocultarla) con lo que SteamGridDB encuentra y todavía no tienes (toca uno para añadirlo).
- **Horas para varios juegos:** en «Seleccionar» hay un botón «Horas» que busca la duración de los juegos elegidos, también de los completados. Los títulos con «Game of the Year Edition», «Definitive Edition», etc. se buscan también sin la edición, y en el detalle del juego, si no hay resultados, salen «resultados similares».
- **Duración automática (HowLongToBeat):** al añadir un juego se buscan sus horas (historia, extras y completista) a través de tu Worker. En Ajustes → Duración eliges cuál prefieres; si falta, con un solo dato se usa ese y con dos, el más grande si prefieres «Completista» y el más pequeño en los otros casos. Lo que escribas a mano manda, salvo que marques «sobrescribir». Hay un botón para buscar las horas de todos los juegos (no completados), un selector de resultados en cada juego, orden por duración y un botón «Probar HowLongToBeat» que dice dónde falla si algún día deja de responder. **Requiere pegar de nuevo el `worker.js` en Cloudflare.** HowLongToBeat no tiene API oficial y puede cambiar su web.
- Las fechas de inicio y fin de un juego se pueden quitar desde sus detalles.
- Exportar e importar copia de seguridad.
- **Importar una lista (txt, CSV o JSON):** en Ajustes → Datos y copias, o desde «Añadir juego». Antes de añadir nada hay una pantalla de revisión: marca los que ya tienes y los repetidos, avisa de plataformas que no reconoce, deja elegir el estado de todos los juegos (o el que se usa si el archivo no lo dice) y la plataforma por defecto, y cada fila se puede editar. Al terminar busca portadas y horas en segundo plano (se puede parar) y se puede deshacer todo.
  - **txt:** un juego por línea; opcional `Título — Plataforma — estado — 40 % — ★★★★ — 12 h` (también con `|`, `;` o tabulador). Una línea con un estado («Completados», «# Backlog») fija el de las siguientes; una línea `Nintendo Switch:` fija la plataforma. Entiende el texto de «Copiar todas las listas».
  - **CSV:** primera fila con los nombres de las columnas (título, plataforma, estado, nota, progreso, horas, inicio, fin, etiquetas, notas, veces, portada); solo el título es obligatorio. Coma, punto y coma o tabulador. En Ajustes hay una plantilla para descargar.
  - **JSON:** lista de títulos, lista de objetos con esos campos, o una copia de BacklogMGR.
- **Novedades:** cuando se instala una versión nueva la app avisa y enseña las novedades una sola vez (Ajustes → Datos y copias → «Ver novedades» las vuelve a abrir).
- Botón «atrás» del móvil: cierra la ventana abierta y, si no hay ninguna, lleva al inicio (Jugando).

## Instalación y actualización

Sube **todos los archivos de esta carpeta** a la raíz del repositorio de GitHub (Add file → Upload files; los que ya existen se sobrescriben) y confirma con *Commit changes*. La app se recarga sola con la versión nueva.

Si la publicas en Cloudflare conectada al repositorio, se actualiza sola con cada cambio.

## Worker de Cloudflare (proxy de SteamGridDB + sincronización)

Un único Worker hace las dos cosas. Si ya tienes uno funcionando como proxy (`backlog-proxy`), solo hay que actualizarlo y darle almacenamiento:

1. **Crear el almacén KV.** Cloudflare → *Storage & Databases* → *KV* → *Create* → nombre `backlogmgr-sync`. (Los nombres de los menús pueden variar un poco.)
2. **Actualizar el código.** *Workers & Pages* → tu Worker → *Edit code* → borra todo y pega el contenido de `worker.js` → *Deploy*.
   - Revisa la lista `ALLOWED_ORIGINS` al principio: debe contener la dirección desde la que abres la app (solo `https://dominio`, sin barra final ni ruta).
   - Si ya tenías el Worker de una versión anterior, **vuelve a pegar este `worker.js` completo**: añade las copias diarias de la nube. Sin eso, todo lo demás funciona, pero «Versiones anteriores» avisará de que el Worker es antiguo.
3. **Enlazar el KV.** En la pantalla del Worker, tarjeta *Bindings* → *Add* → *KV namespace* → nombre de variable **`SYNC`** (en mayúsculas, exacto) → elige `backlogmgr-sync` → guardar y desplegar.

La dirección del Worker **ya viene escrita en la app** (constante `DEFAULT_PROXY` de `index.html`, ahora `https://backlog-proxy.backlogmgr.workers.dev/?url=`), así que no hay que configurarla en cada dispositivo. Si algún día cambias de Worker o del subdominio de `workers.dev`, cámbiala en esa línea y sube el archivo, o escríbela en Ajustes → «Dirección del Worker». La sincronización usa ese mismo Worker.

**Portadas bloqueadas por la red:** si tu operador bloquea el CDN de SteamGridDB (por ejemplo, los bloqueos por fútbol de IPs de Cloudflare en España), la app pide esa portada al Worker (`/img?u=…`), que la descarga por ti, y la guarda en la caché del dispositivo. Solo se usa cuando falla la carga directa, así que apenas gasta cuota del Worker. Requiere tener `worker.js` actualizado.

## Sincronizar móvil y PC

1. En el primer dispositivo: Ajustes → *Sincronización* → **Crear código nuevo**. Se sube todo a la nube.
2. En el segundo: Ajustes → **Ya tengo un código** → escríbelo (da igual mayúsculas, guiones o espacios) → *Conectar*.
   - Más cómodo: en el primero pulsa **Copiar enlace para otro dispositivo**, mándatelo (por ejemplo por mensaje a ti mismo) y ábrelo en el segundo. Conecta el código de un toque.
3. Desde ahí es automático: se sincroniza al abrir la app, al volver a ella, unos segundos después de cada cambio y cada ~40 segundos mientras la tienes a la vista, de modo que los cambios del otro dispositivo aparecen solos, sin refrescar. El punto de color del icono de ajustes indica el estado (verde correcto, ámbar sincronizando, rojo error).

Cómo funciona y qué garantiza:
- Los juegos se **cifran en tu dispositivo** (AES-256) con una clave derivada de tu código. El Worker solo guarda texto ilegible bajo un identificador derivado del código, y nunca ve tus juegos ni el código.
- El código tiene 125 bits de azar: no se puede adivinar. **Quien lo tenga puede leer y cambiar tus datos; si lo pierdes junto con todos tus dispositivos, no hay forma de recuperar la nube.** Guárdalo en un gestor de contraseñas.
- Cada día, la primera sincronización guarda en la nube una copia de cómo estaba antes de subir cambios (caduca a los 14 días). Se usa en Ajustes → Sincronización → «Versiones anteriores de la nube». Cuesta una escritura más al día en KV.
- Cuando dos dispositivos cambian el mismo juego, gana el cambio más reciente de ese juego. Lo demás se une. Los borrados también se sincronizan.
- La clave de SteamGridDB **no** se sincroniza y no debe ir en el repositorio: se pone en cada dispositivo.
- Las portadas son enlaces de SteamGridDB, así que casi no pesan. Hay un límite de 8 MB de datos.
- La papelera también se sincroniza: un juego eliminado en un dispositivo aparece en la papelera de los demás, con sus datos, durante 30 días.
- *Desconectar este dispositivo* (dentro de «Opciones avanzadas») deja de sincronizar pero conserva tus juegos. *Borrar datos de la nube* elimina la copia en la nube y desconecta este dispositivo; otros dispositivos con el mismo código la volverían a crear al sincronizar.

## Dominio propio (p. ej. backlogmgr.app)

La app se puede servir desde una dirección propia. Como los datos locales se guardan por dirección, lo cómodo es **sincronizar antes de cambiar**: al abrir la app en la dirección nueva, conectas con el código (o con el enlace) y vuelve todo.

1. Añade la dirección nueva a `ALLOWED_ORIGINS` del Worker (este `worker.js` ya incluye `https://backlogmgr.github.io`; si compras un dominio propio, añádelo también).
2. Conéctalo a la app (con Cloudflare: *Workers & Pages* → el Worker que sirve la app → *Settings* → *Domains & Routes* → *Add* → *Custom domain*; con GitHub Pages: *Settings → Pages → Custom domain* y registros DNS).
3. En el móvil, reinstala la app desde la dirección nueva.

## Configurar SteamGridDB

1. Consigue tu clave en https://www.steamgriddb.com/profile/preferences/api
2. En la app: Ajustes → pégala → **Probar conexión**. Si falla, comprueba que el Worker esté desplegado y que la dirección desde la que abres la app esté en `ALLOWED_ORIGINS` del Worker.

La clave se guarda solo en tu navegador. No la subas al repositorio.

## Pendiente

Importar desde Steam, el resto de la hoja de ruta y, más adelante, cuentas con inicio de sesión. La integración con tu cuenta de Backloggd queda descartada: no ofrece API ni exportación oficial.

- **Barra de búsqueda compacta (móvil):** 3 filas bajitas como máximo; se esconde siguiendo el dedo al bajar y vuelve al subir un poco.

## Novedades de la versión 34
- Buscador con ✕ y sin distinguir tildes.
- Los filtros muestran cuántos juegos hay por plataforma y por tag; nuevas opciones «Sin plataforma» y «Sin tags». Las plataformas más usadas salen primero.
- La cabecera y las pestañas cuentan lo que se ve con los filtros («3 de 20 juegos»).
- Completados: orden por fecha de fin o de inicio (sin fecha, al final) y filtro por año.
- Pulsación larga en una portada para empezar a seleccionar; «Horas» salta los juegos que ya tienen datos.
- Horas a mano con ✎, las de HowLongToBeat con «~». Deseados → botón «Al backlog». Aleatorio también desde Jugando.

## Novedades de la versión 35
- Etiquetas con lista central (color, renombrar, fusionar, borrar en todos los juegos): Ajustes → Datos y copias → Gestionar etiquetas.
- Autocompletado al escribir una etiqueta en la ficha del juego; el botón «Etiquetas» de la selección múltiple las pone o quita a varios juegos a la vez.
- Filtro de etiquetas con incluir (✓) / excluir (✕) y modo «todas» o «cualquiera».
- Historial de cambios por versión en Ajustes → Datos y copias. Para versiones futuras, añade una entrada al principio de `CHANGELOG` y sube `APP_VER`.

## Novedades de la versión 36
- Marcar etiquetas en el filtro o en la selección múltiple ya no devuelve la lista al principio.
- Las etiquetas se buscan por relevancia (exacta, empieza por, palabra que empieza, contiene) y el filtro y la selección múltiple tienen buscador propio.

## Novedades de la versión 37
- «Editar y añadir»: en Añadir juego, el botón ✎ de cada resultado (o el botón junto a «sin buscar») abre la ficha completa antes de guardar; no se guarda nada hasta pulsar «Añadir».
- Varias etiquetas a la vez en la ficha (marcar sugeridas o escribirlas separadas por comas).
- Sagas: campo por juego, filtro, orden por saga, asignación masiva desde la selección múltiple y columna `saga` en las importaciones.
- El filtro de duración y el orden por tiempo pueden usar un tipo de horas concreto (Historia / Extras / Completista).
- Etiquetas en su propia sección de Ajustes.

## Novedades de la versión 38
- Ficha: etiquetas más usadas a la vista (con «Ver todas»), sugerencias de saga propias, barra de progreso rediseñada.
- Selección múltiple: «Etiquetas y saga» (etiquetas y saga para todos los seleccionados).
- Etiquetas: rueda de color personalizado además de los colores de la lista.
- Plantillas de ejemplo CSV / JSON / TXT (Ajustes → Datos y copias, y en la pantalla de importar).
- «Añadir y seguir buscando» en «Editar y añadir». Filtro de sagas traducido.

## Novedades de la versión 43
- **Importar la biblioteca de Steam**: en «Importar lista» pon tu perfil (nombre, ID de 17 cifras o enlace). Pasa por la pantalla de revisión (avisos de repetidos y de lo que ya tienes), con las horas jugadas, filtro «solo jugados / solo sin jugar» y las bandas sonoras, demos y herramientas sin marcar. El perfil y los «Detalles del juego» deben estar en **Público**.
- **Hay que actualizar el Worker**: pega el nuevo `worker.js` en Cloudflare (ruta nueva `/steam`, sin clave de API; usa la lista pública del perfil).
- Colecciones por saga o etiqueta: se puede quitar un juego concreto (detalle y selección múltiple); los quitados a mano se ven en la colección para devolverlos.

## Novedades de la versión 42
- Colecciones propias con nombre y color: sagas, etiquetas y juegos sueltos; en el panel lateral («Mis colecciones»), con «Editar» dentro de cada una y su selector en el detalle del juego.
- Selección múltiple: botón «Colecciones» (Coronado, Casual y las tuyas) para varios juegos a la vez.

## Novedades de la versión 41
- Barra lateral en PC (logo, listas, colecciones, herramientas). En móvil, panel lateral deslizante (botón ☰ o desde el borde izquierdo) con logo, colecciones y herramientas, y barra inferior de iconos con las 6 listas.
- Colecciones fijas: Todos (turquesa), Casual (marrón claro) y Coronados (oro, corona en la miniatura; aviso opcional «¿Al 100 %?» al completar).
- Progreso con dos modos (botón en el detalle): porcentaje con máximo por juego (112 %, 300 %) o por capítulos.
- Varias plataformas por juego, registro de partidas e importar con «;» (venía de la v40, que no llegó a publicarse).

## Cambios que venían de la versión 40
- Varias plataformas por juego (la principal ★ sale en la tarjeta como «Switch +1»; el filtro busca en todas).
- Registro de partidas con inicio y fin; las fechas antiguas pasan a ser la primera partida; rejugar añade una nueva.
- Importar: plataformas separadas por «;».
- Las estadísticas por plataforma usan la principal; el resumen anual usa la fecha de fin de la última partida.

## Novedades de la versión 39
- Filtro de sagas igual que el de etiquetas (hoja con buscador, incluir ✓ / excluir ✕).
- Selección múltiple: etiquetas y sagas más usadas a la vista con «Ver todas»; tocar una saga la aplica a todos; se ve qué saga tienen los seleccionados.
- La flecha que despliega los filtros va junto a la de orden ↑/↓.
- Barra de búsqueda con X propia (algunos móviles no mostraban la del navegador) y barra de selección múltiple reordenada en una cuadrícula de tres filas.
