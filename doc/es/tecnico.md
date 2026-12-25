# Arquitectura de Ludia

## Plataforma de juegos

Ludia transforma este proyecto de ajedrez en un catálogo de ocho juegos.
`ludia.js` atiende `#home` y `#ludia/<id>[/rules|exercises|play|match][/paso]`.
`app.js` conserva ajustes, privacidad y las rutas originales del ajedrez.
El ajedrez mantiene sus 14 temas, 29 ejercicios, 12 retos y partidas.
Se conservan los cambios locales del encabezado compacto y sus notas inferiores.

`games/shared.js` registra motores y ofrece azar con semilla. Los siete motores
nuevos son puros, inmutables y utilizables desde Node. Cada juego aporta motor,
contenido bilingüe y adaptador de interfaz. Véase [añadir juegos](anadir-juegos.md).
Se añaden 58 reglas y 58 ejercicios al contenido del ajedrez.

Las claves nuevas son `ludia:ludia-progress` y `ludia:ludia-sessions`.
Guardan reglas vistas y ejercicios resueltos mediante identificadores estables.
Cada juego tiene una partida independiente: versión, opciones, semilla y acciones
legales. Al recuperar, el motor repite las acciones; no confía en un tablero
serializado. Los historiales corruptos o ilegales no se recuperan. Borrar datos
limpia las claves antiguas y nuevas de la app, respetando las de otras apps.
Contra Ludia, deshacer vuelve al turno humano anterior. Entre dos personas,
retrocede una acción. Recargar o deshacer Tetris detiene la caída automática.

Variantes: los barcos pueden tocarse, hay un disparo por turno incluso al acertar
y flotas 3/2/2 en 6 × 6 o 4/3/2/2 en 8 × 8. Sudoku genera soluciones únicas en
recuadros de 2 × 2 o 2 × 3. Tetris usa bolsas de siete piezas y ajustes limitados
al girar, sin afirmar conformidad con sistemas de torneos. Dominó usa doble seis,
siete fichas por persona, salida libre del jugador 1 y robo hasta poder jugar o
agotar el montón. Dos pases comparan los puntos restantes.

Damas usa avance y captura frontal de fichas normales, damas de paso corto,
captura obligatoria, elección libre de captura y saltos múltiples completos.
Coronar acaba el turno. El movimiento sigue las
[reglas inglesas WCDF](https://wcdf.net/rules/rules_of_checkers_english.pdf).
Ludia aplica empate automático por tres repeticiones o 80 medias jugadas sin
captura ni corona. Son reglas declaradas del producto, no arbitraje de torneos.

## Arquitectura del ajedrez conservado

Sitio estático sin dependencias, compilación ni llamadas a servicios externos.
Funciona abierto como archivo; el service worker necesita HTTPS o localhost.

| Archivo | Responsabilidad |
|---|---|
| index.html | Estructura, navegación, diálogo, región de anuncios y metadatos |
| app.js | Rutas hash, lecciones, práctica, ayudas y partida |
| data.js | Orden didáctico, diagramas y ejercicios sin texto |
| strings.es.js / strings.en.js | Todos los textos, incluidas lecciones y pistas |
| assets/js/core.js | Traducción, guardado con prefijo y sonidos de juego |
| chess.js | Funciones puras de reglas, sin DOM ni almacenamiento |
| sw.js | Precaché completo, versión y aislamiento de cachés |
| scripts/checks/check.js | Validación estructural y regresiones de contenido/motor |

## Reglas y estado

Tablero: 64 entradas, a8=0 y h1=63. Mayúsculas=blancas. FEN incluye turno,
enroques, captura al paso, contador sin capturas/peones y número de jugada.
`legalMoves` filtra movimientos que dejan al rey en jaque. `play` valida
movimientos de interfaz y reanudación. `apply` es una transición interna sin validar.
No se permite capturar reyes. Promoción explícita a dama, torre, alfil o caballo.

Las tablas automáticas son ahogado, material básico insuficiente, cinco repeticiones
y 75 movimientos por lado sin peones/capturas. Mate tiene prioridad. Se puede pedir
tablas tras tres repeticiones o 50 movimientos. La clave de repetición incluye turno,
derechos de enroque y captura al paso solo si existe una captura legal. No hay
reclamación prospectiva ni análisis exhaustivo de posiciones muertas; ver spec.md.
Referencia: [FIDE, leyes del ajedrez](https://handbook.fide.com/chapter/e012023),
artículos 3, 5 y 9 (consultados 2026-09-11).

El rival local evalúa capturas, destinos amenazados y mate a una jugada. No usa IA
remota. El temporizador breve del rival se cancela al salir, abrir diálogo, ocultar
la pestaña o deshacer. Volver reanuda el turno pendiente.

## Datos y sonido

Claves: `ludia:settings`, `ludia:progress`, `ludia:game`. Guardado con try/catch;
contenido inválido se ignora. Progreso validado contra IDs del catálogo. Se conservan
solo éxitos, nunca número de errores ni duración. La partida se reanuda reproduciendo
jugadas legales desde la posición inicial, sin confiar en tableros serializados.
Deshacer elimina una jugada o el par persona/rival. Borrado con dos pasos y solo
bajo el prefijo ludia:. Sin sincronización entre pestañas concurrentes: última
escritura gana; usar una pestaña por dispositivo para conservar un recorrido coherente.

Web Audio genera tonos breves tras movimientos y metas. `sounds` es falso por defecto.
El contexto de audio solo se crea al activarlo; se detiene al silenciar u ocultar la pestaña.

## Accesibilidad y pruebas

Tablero con filas, gridcells, nombre de pieza/casilla/estado y tabindex itinerante.
Flechas, Inicio/Fin, Intro/Espacio y Escape. Alternativa por listas con controles
≥48px para casillas pequeñas. Navegación visible, foco restituido en diálogos y
anuncios breves. Revisar lector de pantalla real con personas además de pruebas.

`node scripts/checks/check.js` ejecuta sintaxis, estructura, paridad de texto y marcadores,
caché/disco, términos públicos, configuración y pruebas de reglas y lecciones.
`node scripts/browser/test-browser.cjs` es QA opcional con Playwright previamente disponible
por `PLAYWRIGHT_MODULE_PATH`; no es dependencia del producto ni requiere instalar
paquetes en este repositorio. Servir el sitio en 127.0.0.1:8080 antes de ejecutarlo.

Cambios de metadatos: editar app.config.json y ejecutar desde `apptonomia/` los generadores del suite:
`node scripts/build/build-head.js ../ludia` y `node scripts/build/build-llms-txt.js ../ludia`. No es un build para ejecutar la app. Ver CI-CD.md.

## Minijuegos

`minigames.js` contiene el catálogo y funciones puras (`start`, `moves`, `play`,
`solution`). Los tableros recortan a las casillas visibles sin cambiar las
coordenadas del ajedrez. La búsqueda en anchura calcula pistas desde el estado
actual. Los retos de jaque delegan en `chess.js`; las tareas de movimiento no
requieren reyes. `app.js` conserva el estado transitorio y el historial para
deshacer en memoria. `ludia:progress.minigames` guarda solo metas resueltas.
La carga admite datos anteriores sin ese campo. El borrado elimina también esas
metas. `scripts/checks/test-minigames.js` comprueba las 178 posiciones alcanzables y
que todas siguen siendo resolubles. `scripts/browser/test-minigames-browser.cjs` prueba
los 12 retos, navegación, listas, idiomas, tamaños y uso sin conexión.

<!-- suite:technical:begin -->
## C. Técnica común de la suite

Este bloque es el mismo en todas las apps y está bloqueado: se cambia en
`apptonomia/doc/templates/doc/es/tecnico.md` y se replica. Lo que una app hace de otra manera está en el resto
de este documento, con su motivo.

### C.1 La forma

- Cada app es un **sitio estático**: HTML, CSS y JavaScript sin frameworks y sin paso de build. La raíz del
  repositorio es lo que se publica.
- **Cada página es una dirección real.** Se navega con enlaces `<a>`. Las pantallas internas de una app de una
  sola página siguen el contrato de `apptonomia/doc/es/app-una-pagina.md`.
- `about/`, `legal/`, `celebration/` y `404.html` tienen la misma forma en todas. No hay página de ajustes: los
  ajustes y el borrado de datos están en el cajón del engranaje.
- El tipo de la app está en `shape`, dentro de `app.config.json`; `check-shape.js` comprueba lo que exige.

### C.2 El código compartido

- Un componente que usan dos apps se define **una vez** en `apptonomia/scripts/suite/` y se copia. La copia
  nunca se edita a mano: `scripts/checks/suite.lock.json` guarda su registro y el lint falla si cambia.
- Hay dos tipos de copia: el fichero entero y el bloque entre las marcas `suite:<nombre>:begin` y
  `suite:<nombre>:end`. Lo que queda fuera de las marcas es de la app.
- Los scripts son clásicos y cuelgan de `window.App`. El orden de carga es parte del contrato: primero el
  núcleo, luego los textos, luego los datos y al final la lógica.

### C.3 Datos en el dispositivo

- Solo `localStorage`, `sessionStorage` o IndexedDB. Sin servidor, sin cuentas y sin cookies.
- Todas las claves llevan el prefijo propio de la app. El borrado se limita a ese prefijo; nunca se usa
  `localStorage.clear()`, porque borraría datos de otras.
- Qué se guarda y qué no lo decide [`spec.md`](spec.md) §2.4.

### C.4 Qué no se hace

| No | Por qué |
|---|---|
| Dependencias de ejecución. `package.json` solo tiene herramientas de prueba | La app tiene que seguir funcionando sin mantenimiento |
| Recursos de otros dominios: CDN, letras, analítica o API | Privacidad y uso sin conexión |
| Módulos ES (`<script type="module">`) | La app se puede abrir desde `file://` |
| Fundir `about/` o `legal/` dentro de `index.html` | Se probó y se retiró: rompía la navegación |
| Textos de interfaz dentro del HTML o de la lógica | Van en `strings.<idioma>.js` |
| Repetir aquí `i18n.md` o `CI-CD.md` | Dos copias acaban diciendo cosas distintas |

### C.5 Navegadores

Las versiones actuales de Chrome, Edge, Firefox y **Safari, también en iPhone y iPad**. Una función que
Safari no tenga necesita una alternativa que haga lo mismo.

### C.6 Antes de dar un cambio por bueno

`npm run lint` mientras se edita y `npm run validate` antes de integrar. Después se abre en el navegador lo que
se ha tocado.
<!-- suite:technical:end -->
