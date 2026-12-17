# next-app

Aplicación Next.js de práctica para el curso **Docker para Principiantes**.

## Qué hace

- Página principal en `app/page.tsx` ("Hola desde Next").
- Ruta API `GET /api/db` que consulta la tabla `messages` (requiere `DATABASE_URL`).

## Cómo correrla localmente

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Base de datos (opcional)

Para las lecciones de Postgres en Render (Módulo 9):

1. Copia `.env.example` a `.env` y ajusta `DATABASE_URL`.
2. Crea las tablas:

   ```bash
   npm run db:setup
   ```

La convención de `DATABASE_URL` usa `db` como nombre de servicio:

```text
postgres://usuario:clave@db:5432/mi_app
```

## Nota para el curso

Este starter **no incluye** `Dockerfile`, `.dockerignore` ni `docker-compose.yml`:
tú los vas a crear durante las lecciones. Además, `next.config.ts` aún **no** tiene
la salida `standalone` activada: la agregarás en la lección 6.1.