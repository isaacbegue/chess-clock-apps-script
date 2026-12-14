# Reloj de Ajedrez (Google Apps Script)

<p align="center">
  <img src="assets/icon.png" alt="Icono Reloj de Ajedrez" width="128" height="128">
</p>

Aplicación web móvil de temporizador de turnos de ajedrez construida con **Google Apps Script** y gestionada con **clasp**.

## Características

- **Diseño pensado para celular (`100dvh`)**: dos botones grandes (Jugador 1 arriba, Jugador 2 abajo) con respuesta táctil instantánea (`pointerdown`) y barra central de controles.
- **Rotación 180° opcional**: el reloj del jugador superior se muestra invertido por defecto para jugar frente a frente.
- **Ritmos rápidos y personalizados**: presets de Bullet, Blitz y Rápida (`1+0`, `2+1`, `3+0`, `3+2`, `5+0`, `5+3`, `10+0`, `10+5`, `15+10`) más configuración personalizada de minutos, segundos e incremento Fischer (igual para ambos o **distinto por jugador**).
- **Controles centrales**: pausar/reanudar, reiniciar, silenciar sonido y abrir configuración.
- **Alarmas diferenciadas y vibración**: tonos sintetizados con Web Audio API con **alarmas distintas al llegar a cero** para Jugador 1 (sirena aguda descendente) y Jugador 2 (zumbador grave pulsante), con botones de prueba en configuración.

## Estructura

- `src/Code.gs`: punto de entrada `doGet()` de Google Apps Script.
- `src/Index.html`: interfaz y lógica completa del reloj.
- `src/appsscript.json`: manifiesto de Apps Script configurado como aplicación web.
- `.clasp.json`: configuración de enlace con el proyecto en Google Drive.

## Uso con `clasp`

```bash
npm install -g @google/clasp
clasp login
clasp push
```
