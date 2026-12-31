# Gaymer Optimizer

Aplicación educativa y de broma hecha con Electron. Esta versión pública usa
solamente efectos visuales y sonoros dentro de la interfaz y ventanas
auxiliares.

## Consentimiento

Al descargar, compilar o ejecutar esta aplicación, confirmas que aceptas
mostrar efectos visuales y reproducir sonidos dentro del equipo. No uses la
aplicación con personas que no hayan dado su consentimiento. Cierra la
aplicación normalmente en cualquier momento desde el botón X o el menú de
ventana.

## Comportamiento seguro

Esta versión:

- No modifica el fondo de pantalla.
- No crea ni escribe archivos finales en el escritorio.
- No elimina archivos, carpetas, instalación, ejecutables o datos de usuario.
- No reinicia ni apaga el equipo.
- No bloquea el cierre de la aplicación.
- No transmite datos ni recolecta información.
- Permite cerrar ventanas y salir normalmente.

## Efectos incluidos

- Ventanas flotantes con imágenes locales.
- Audio y reproducción de videos locales.
- Gotas de sangre animadas.
- Alertas falsas dentro de la aplicación.
- Flash, inversión de color y efectos visuales.
- Interfaz disponible en varios idiomas.

## Desarrollo

Requisitos: Node.js 18+ y npm.

```bash
npm install
npm start
npm run dist
```

`npm start` ejecuta Electron en modo desarrollo. `npm run dist` genera
instaladores y ejecutables para Windows en `dist/`.

## Estructura

```text
gaymer-optimizer/
├── assets/       Imágenes, audios y videos locales
├── build/        Recursos e iconos del ejecutable
├── windows/      Ventanas auxiliares
├── index.html    Interfaz principal
├── locales.js    Traducciones
├── main.js       Proceso principal de Electron
├── preload.js    Puente limitado con aislamiento de contexto
└── LICENSE       Licencia MIT
```

## Licencia

Código abierto bajo licencia MIT. Copyright (c) 2026 Zenon.
