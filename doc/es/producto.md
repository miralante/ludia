# Producto — Ludia

> Qué es Ludia, qué ofrece y qué no hace. Los principios de la suite están en [`spec.md`](spec.md), y para
> quién es, en [`accesibilidad.md`](accesibilidad.md): aquí solo está lo propio de Ludia.
>
> 🌐 **Other language:** [English](../en/product.md)

## 1. Qué es Ludia

Ludia nació de un proyecto de ajedrez y hoy reúne ocho juegos adaptados: Tres en raya, Cuatro en raya, Guerra de
barcos, Sudoku visual, Tetris, Dominó, Damas y Ajedrez. Su objetivo es que la persona **participe en un juego
con reglas**, sola o acompañada, gracias a reglas visuales y acciones sencillas.

El proyecto y el alojamiento conservan los identificadores anteriores para mantener la continuidad. El español
es la fuente editorial y el inglés es un espejo completo.

## 2. Recorrido de un juego

Cada juego tiene tres partes, visibles y abiertas desde el primer momento:

| Parte | Qué hace la persona |
|---|---|
| **Reglas** | Ve cada regla con un ejemplo |
| **Ejercicios** | Practica una regla, con pistas opcionales. La respuesta se queda en pantalla hasta pulsar "Siguiente" |
| **Jugar** | Juega una partida |

- **Nada está bloqueado.** No hace falta terminar una parte para abrir otra.
- Los siete juegos nuevos suman 58 reglas y 58 ejercicios. Ajedrez tiene 14 temas, 29 ejercicios, 12 retos y
  todas sus partidas.
- Se puede repetir y deshacer.

## 3. Partidas

- **Rival.** Las partidas por turnos se juegan contra el dispositivo o entre dos personas, salvo Barcos, que usa
  el rival del dispositivo. Sudoku y Tetris son individuales.
- **Nivel.** El rival tiene dos niveles cuando el juego permite elegirlo. Ajedrez conserva su rival original.
- **Tetris sin prisa.** Empieza paso a paso. La caída automática es opcional, con dos velocidades y pausa, y se
  detiene al salir del juego o cambiar de pestaña. Las metas de 5 o 10 filas son opcionales. Es la única
  excepción a "sin presión", y la elige la persona.

## 4. Retos de ajedrez

Hay doce retos opcionales, accesibles también desde Inicio: cuatro metas de movimiento en 4 × 4, cuatro caminos
y capturas en 6 × 6 y cuatro situaciones de protección del rey en 8 × 8 con pocas piezas. Ver
[`minijuegos.md`](minijuegos.md).

- Los ocho primeros simplifican las reglas: una sola pieza se mueve y las demás están quietas, sin turnos, jaque
  ni rival. La forma de mover y capturar de cada pieza es la real. Los cuatro últimos respetan el jaque.
- El primer grupo enseña los destinos; después son opcionales. La persona puede pedirlos, o pedir una pista,
  cuando quiera.
- La pista busca un camino desde la posición actual, y se acepta cualquier camino válido.
- No hay ajuste automático basado en lo que la app supone que la persona sabe hacer.

## 5. Qué se guarda

La partida y el progreso, por juego. De los retos se guarda solo la meta conseguida y si se usó una pista. No se
guardan errores, intentos, tiempos ni jugadas de los retos.

Ver las reglas no demuestra que se dominen, y resolver un ejercicio no demuestra que se sepa usar fuera. La app no
afirma ninguna de las dos cosas.

## 6. Sonido

No hay narración ni síntesis de voz. Los sonidos breves de juego son opcionales, están apagados al empezar y nunca
sustituyen a la confirmación visual.

## 7. Lo que Ludia no hace

Además de los límites comunes ([`spec.md`](spec.md) §2):

| No | Por qué |
|---|---|
| Entrenar para competir | El rival de ajedrez es un apoyo de búsqueda muy superficial |
| Árbitro, reloj ni tablas de mutuo acuerdo | No hacen falta para aprender y participar |
| Todas las reglas de torneo de ajedrez | Incluye reglas especiales, jaque mate, ahogado, tablas por material habitual, repetición y reglas de 50 y 75 movimientos. Las tablas se piden en una posición ya alcanzada, no antes de una jugada anunciada, y no se detectan todas las posiciones muertas |
| Promesas terapéuticas o diagnósticos | La guía de acompañamiento propone observar, no evaluar |
| Decir que cumple la lectura fácil o que funciona sin comprobarlo | Antes hay que validarlo con personas |
| Puntuaciones públicas ni recompensas al azar | Presión |
