# The Maze — Scary Maze Game

Juego inspirado en Scary Maze, hecho con React 18 + Vite. No hay jump scares: el juego se centra en la precisión del cursor, la navegación y la acumulación de fallos.

## Ejecutar localmente

1. Instala dependencias:

```bash
npm install
```

2. Inicia el modo de desarrollo:

```bash
npm run dev
```

3. Abre la URL que muestre Vite, normalmente `http://localhost:5173`.

4. Para generar la versión de producción:

```bash
npm run build
```

5. Para previsualizar el build localmente:

```bash
npm run preview
```

## Nota de despliegue

- El proyecto usa `vite.config.js` con `base: './'` para rutas relativas.
- `vercel.json` redirige todas las rutas a `index.html` para que la SPA funcione bien en Vercel.
