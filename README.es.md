# <img src="assets/img/logo.svg" alt="" height="40"> Ludia

> 🌐 **Otros idiomas:** [English](README.md)
>
> 🚀 **Pruébalo en vivo:** [ludia.apptonomia.uk](https://ludia.apptonomia.uk/)

[![Licencia GNU AGPL v3.0](https://img.shields.io/badge/licencia-AGPL--3.0-blue.svg)](LICENSE)
[![Sin dependencias](https://img.shields.io/badge/dependencias-ninguna-success.svg)](#-caracter%C3%ADsticas)
[![Sitio estático](https://img.shields.io/badge/build-ninguno-informational.svg)](#-caracter%C3%ADsticas)
[![PWA](https://img.shields.io/badge/PWA-instalable-5A0FC8.svg)](manifest.json)
[![i18n](https://img.shields.io/badge/i18n-es%20%7C%20en-yellow.svg)](#-documentaci%C3%B3n-del-proyecto-biling%C3%BCe)
[![CI](https://img.shields.io/badge/CI-node%20scripts%2Fcheck.js-blue.svg)](.github/workflows/validate.yml)
[![Pacto del colaborador](https://img.shields.io/badge/Pacto%20del%20colaborador-2.1-4baaaa.svg)](CODE_OF_CONDUCT.es.md)

Ludia es una aplicación web gratuita, estática y sin dependencias que pone en juego ocho juegos de mesa y
de ingenio, cada uno con reglas visuales, ejercicios interactivos y partidas completas en local. Sin cuentas,
sin cookies y sin analítica: todo se ejecuta en el navegador y el progreso solo se guarda en `localStorage`,
en el dispositivo de la persona usuaria.

- 🌐 **Aplicación**: [ludia.apptonomia.uk](https://ludia.apptonomia.uk/)
- 📦 **Repositorio**: [github.com/miralante/ludia](https://github.com/miralante/ludia)
- 💻 **Ejecutar en local**: abre `index.html` en un navegador, o sirve la carpeta con cualquier servidor
  estático (`npx serve .` / `python -m http.server 8080`).

---

## 📖 Acerca de

Ludia es un **catálogo de juegos adaptados**: ocho juegos (tres en raya, cuatro en raya, guerra de barcos,
sudoku visual, tetris, dominó, damas y ajedrez). Cada uno tiene su sección de reglas, ejercicios interactivos
que las ensayan paso a paso y una partida local completa contra el motor integrado, o contra otra persona en
el mismo dispositivo. La definición del producto está en [`doc/es/producto.md`](doc/es/producto.md).

Ludia es una de las siete apps de la suite **Miralante**; ver
[🌐 La suite Miralante](#-la-suite-miralante--proyectos-del-grupo) más abajo.

---

## 🎯 Objetivos

- ♟️ **Ofrecer ocho juegos con reglas, ejercicios y partidas**, enseñados paso a paso.
- 🎮 **Dejar que una persona usuaria nueva juegue en minutos**, sin tutorial.
- 🌐 **Mantenerse bilingüe**: el español es la fuente de verdad; el inglés mantiene paridad.
- 🔒 **Guardar el progreso en el dispositivo**: las partidas guardadas viven en `localStorage`, bajo el prefijo `ludia:`.
- 📦 **Funcionar sin conexión** como PWA, y mantenerse sin dependencias.
- 🖐️ **Cumplir la base de accesibilidad de la suite**: texto grande, alto contraste, controles por teclado, pistas opcionales, deshacer y partidas guardadas; sonidos desactivados por defecto.

Cada objetivo está respaldado por una sección de [`doc/es/spec.md`](doc/es/spec.md).

---

## 👥 Audiencia y roles

Ludia está pensada para el usuario/persona tipo: quien quiera aprender y jugar a juegos adaptados en su propio dispositivo, sin cuenta ni presión. Los tres roles están definidos una sola vez, en [`doc/es/roles.md`](doc/es/roles.md). Para este repositorio:

| Rol | Qué hace aquí |
|---|---|
| 👤 **Persona usuaria** | Juega en el navegador. No hace falta leer nada más. |
| ❤️ **Apoyo** | Ayuda a elegir juegos, o usa Ludia con un grupo. Ver [`CONTRIBUTING.es.md`](CONTRIBUTING.es.md). |
| 💻 **Construcción** | Implementa, mantiene y despliega. Empieza por [`CLAUDE.md`](CLAUDE.md). |

---

## ✨ Características

- ♟️ **Ocho juegos**, cada uno con reglas visuales, ejercicios interactivos y juego local para una o dos personas.
- 🖐️ **Accesibilidad**: controles por teclado, texto grande, alto contraste, pistas y deshacer opcionales; sonidos desactivados por defecto.
- 📦 **PWA instalable** con uso sin conexión, bilingüe y sin dependencias en tiempo de ejecución.

La lista de juegos y sus reglas está en [`doc/es/actividades.md`](doc/es/actividades.md) y [`doc/es/minijuegos.md`](doc/es/minijuegos.md).

---

## 📚 Documentación del proyecto (bilingüe)

Empieza por este índice y abre el documento que responde a tu pregunta.

| Quiero… | Leer |
|---|---|
| Conocer los principios generales de la suite | [`doc/es/spec.md`](doc/es/spec.md) |
| Entender qué es Ludia y para quién es | [`doc/es/producto.md`](doc/es/producto.md) |
| Ver el diseño y la interfaz | [`doc/es/diseno.md`](doc/es/diseno.md) |
| Conocer las reglas de accesibilidad y a la persona usuaria | [`doc/es/accesibilidad.md`](doc/es/accesibilidad.md) |
| Saber quién hace qué | [`doc/es/roles.md`](doc/es/roles.md) |
| Ver cómo está construida la app | [`doc/es/tecnico.md`](doc/es/tecnico.md) |
| Añadir un juego nuevo | [`doc/es/anadir-juegos.md`](doc/es/anadir-juegos.md) |
| Revisar validación y pruebas | [`doc/es/validacion.md`](doc/es/validacion.md) |
| Añadir o cambiar un idioma | [`doc/es/i18n.md`](doc/es/i18n.md) |
| Saber cómo se despliega | [`CI-CD.md`](CI-CD.md) |
| Ver todos los documentos | [`doc/es/indice.md`](doc/es/indice.md) |

La versión en inglés de cada documento está en `doc/en/` (índice: [`doc/en/index.md`](doc/en/index.md)).

### 📄 Otros documentos del repo

| Documento | Para quién |
|---|---|
| [`CONTRIBUTING.es.md`](CONTRIBUTING.es.md) | Cualquiera que quiera contribuir |
| [`CODE_OF_CONDUCT.es.md`](CODE_OF_CONDUCT.es.md) | Pacto del colaborador (Contributor Covenant 2.1) |
| [`CLAUDE.md`](CLAUDE.md) | Agentes de IA: flujo operativo y aprobaciones |

---

## 🛠️ Añadir o ampliar contenido

Ludia es un registro de juegos independientes. Un juego nuevo es un conjunto de archivos registrado en el
catálogo, en el enrutador y en el service worker. Sigue [`doc/es/anadir-juegos.md`](doc/es/anadir-juegos.md)
paso a paso; léelo antes para las reglas de diseño, el tono y los requisitos de accesibilidad para nuestra
audiencia.

---

## ✅ Validar cambios

```bash
node scripts/checks/check.js
node scripts/checks/check-version-bump.js
```

No hace falta `npm install`: los scripts solo usan la biblioteca estándar de Node. El primero comprueba la
sintaxis JS, la anatomía de los archivos, la paridad de idiomas y el catálogo de juegos. El segundo confirma
que un cambio en un archivo cacheado viene con un `VERSION` subido en `sw.js`. Las pruebas en navegador se
describen en [`doc/es/validacion.md`](doc/es/validacion.md).

---

## ☁️ Despliegue

Este proyecto es un sitio totalmente estático (HTML/CSS/JS, sin necesidad de paso de build para ejecutarlo), por lo que se publica directamente en **[Cloudflare Workers (static assets)](https://developers.cloudflare.com/workers/static-assets/)** mediante su integración nativa con GitHub. Las cabeceras de seguridad HTTP están en [`_headers`](_headers) y los metadatos del proyecto en [`wrangler.toml`](wrangler.toml). Consulta [`CI-CD.md`](CI-CD.md) para el runbook completo (rebuild, rollback, dominio propio, rotación de credenciales).

---

## 🛡️ Seguridad

Este proyecto es un sitio estático puramente del lado del cliente: sin backend, sin base de datos, sin telemetría y sin runtime de terceros. El modelo de amenaza es, esencialmente, «lo que una página maliciosa sin conexión podría hacer sobre el mismo origen», algo que el navegador ya aísla. Consulta [`SECURITY.es.md`](SECURITY.es.md) (o [`SECURITY.md`](SECURITY.md)) para saber cómo reportar de forma privada un posible problema.

---

## 📄 Licencia

GNU AGPL v3.0 — ver [`LICENSE`](LICENSE).

Las fuentes Atkinson Hyperlegible y Nunito incluidas son propiedad de sus autores y se distribuyen bajo sus propias licencias.

---

## 🤝 Contribuir

Las issues y las pull requests son bienvenidas. Consulta [`CONTRIBUTING.es.md`](CONTRIBUTING.es.md) para el flujo de trabajo (y [`CONTRIBUTING.md`](CONTRIBUTING.md) para la versión en inglés). Se espera que todas las personas participantes sigan [`CODE_OF_CONDUCT.es.md`](CODE_OF_CONDUCT.es.md).

Los cambios de lectura fácil y accesibilidad necesitan revisión con personas usuarias y de apoyo; las pruebas automáticas no certifican accesibilidad ni mejoras de aprendizaje.

---

## 🧹 Mantenimiento

`node_modules` y los artefactos de compilación están ignorados por git y nunca se suben al repositorio. Para limpiar la caché PWA local durante el desarrollo, desregistra el service worker desde DevTools (`Application → Service workers → Unregister`) y borra los datos del sitio.

---

## 🌐 La suite Miralante — proyectos del grupo

Ludia es una de las **siete apps** de la suite **Miralante**. Apptonomia es el portal que presenta la suite;
las apps son iguales, cada una con su propio repositorio.

| Proyecto | Qué es | Repositorio |
|---|---|---|
| **Apptonomia** *(portal — landing, no es app)* | Landing que presenta la suite Miralante | [github.com/miralante/apptonomia](https://github.com/miralante/apptonomia) |
| [Calculia](https://calculia.apptonomia.uk/) | Cálculo y razonamiento lógico | [github.com/miralante/calculia](https://github.com/miralante/calculia) |
| **Ludia** *(este repo)* | Juegos adaptados con reglas, ejercicios y partidas | [github.com/miralante/ludia](https://github.com/miralante/ludia) |
| [Memofun](https://memofun.apptonomia.uk/) | Tarjetas de memoria con aprendizaje significativo | [github.com/miralante/memofun](https://github.com/miralante/memofun) |
| [Okeymoney](https://okeymoney.apptonomia.uk/) | Finanzas personales y autonomía cotidiana | [github.com/miralante/okeymoney](https://github.com/miralante/okeymoney) |
| [Routime](https://routime.apptonomia.uk/) | Actividades para rutinas y vida cotidiana | [github.com/miralante/routime](https://github.com/miralante/routime) |
| [Sinonimia](https://sinonimia.apptonomia.uk/) | Diccionario en lectura fácil | [github.com/miralante/sinonimia](https://github.com/miralante/sinonimia) |
| [Teclatlon](https://teclatlon.apptonomia.uk/) | Mecanografía con el teclado físico | [github.com/miralante/teclatlon](https://github.com/miralante/teclatlon) |
