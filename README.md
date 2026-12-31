# Gaymer Optimizer

Gaymer Optimizer es una aplicación educativa y de broma hecha con Electron.
Muestra efectos visuales y reproduce audio y video dentro de ventanas de
aplicación.

## Consentimiento

Antes de descargar, compilar o ejecutar esta aplicación, confirma el
consentimiento de todas las personas que puedan verla o escucharla. El
contenido incluye imágenes, sonidos y efectos intensos. Puedes cerrar la
aplicación normalmente en cualquier momento desde el menú de ventana.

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
