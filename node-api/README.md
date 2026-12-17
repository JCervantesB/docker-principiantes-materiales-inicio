# node-api

API Express de práctica para el curso **Docker para Principiantes**.

## Qué hace

- `GET /` — responde `{ "mensaje": "Hola desde Docker" }`.
- `GET /health` — responde `{ "estado": "ok" }`.
- `GET /db` — lista los mensajes guardados (requiere `DATABASE_URL`).
- `POST /db` — guarda un mensaje con `{ "texto": "..." }` (requiere `DATABASE_URL`).

La API escucha en `0.0.0.0` y usa `PORT` (por defecto `3000`), preparada para
ejecutarse dentro de un contenedor.

## Cómo correrla localmente

```bash
npm install
npm start
```

Abre `http://localhost:3000`.

## Base de datos (opcional)

Para las lecciones de Docker Compose y Render (Módulos 7 y 9):

1. Copia `.env.example` a `.env` y ajusta `DATABASE_URL`.
2. Crea las tablas:

   ```bash
   npm run db:setup
   ```

La convención de `DATABASE_URL` usa `db` como nombre de servicio, igual que en el
`docker-compose.yml` del curso:

```text
postgres://usuario:clave@db:5432/mi_app
```

## Nota para el curso

Este starter **no incluye** `Dockerfile`, `.dockerignore` ni `docker-compose.yml`:
tú los vas a crear durante las lecciones.