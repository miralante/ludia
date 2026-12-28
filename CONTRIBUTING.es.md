# Contribuir a Ludia

> 🌐 **Otros idiomas:** [English](CONTRIBUTING.md)
>
> **Parte de la suite [Miralante](https://apptonomia.uk)** —
> Ludia es uno de los ocho proyectos hermanos (Apptonomia, Calculia,
> Ludia, Memofun, Okeymoney, Routime, Sinonimia, Teclatlon).

Gracias por ayudar a mejorar las lecciones y los juegos.

## 🔀 Flujo de trabajo en GitHub

1. Busca o crea un issue (en español o inglés).
2. Comenta y acuerda el alcance. Describe un cambio concreto y un ejemplo.
3. Crea una rama (haz un fork si no tienes permiso de push).
4. Haz los cambios.
5. Abre una Pull Request que cite el issue.
6. Espera la revisión de una persona mantenedora; se integra al aprobarse.

### Convenciones de ramas

- `feat/<slug>`: funciones nuevas
- `fix/<slug>`: correcciones
- `docs/<slug>`: solo documentación
- `content/<slug>`: solo contenidos
- `i18n/<code>`: traducción a un idioma

### Commits

- Mensaje en **inglés**, resumen en imperativo.
- Una cosa por commit.
- Si cierra un issue, incluir `Closes #123` al final.
- El asunto tiene 72 caracteres como máximo; el hook `commit-msg` rechaza los más largos.
- Activa los hooks de Git una vez en cada clon: `node scripts/checks/check-version-bump.js --install-hooks`.

## ✅ Checklist antes de abrir PR

- [ ] `node scripts/checks/check.js` pasa en local.
- [ ] El texto es de lectura fácil y coincide en español e inglés.
- [ ] Si cambió un fichero en caché, subiste `VERSION` en `sw.js`.
- [ ] Sin dependencias nuevas ni llamadas a terceros.
- [ ] Sin datos personales en ejemplos, capturas ni informes.

Los cambios de lectura fácil y de accesibilidad necesitan revisión con personas usuarias y con sus personas de apoyo; las pruebas automáticas no certifican la accesibilidad ni los avances de aprendizaje. Revisa los contenidos con ellas antes de atribuir beneficios de aprendizaje.

Este proyecto sigue [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md).
