# Materiales de inicio · Curso Docker para Principiantes

Estos son los proyectos de práctica que acompañan el curso. Son **dos repositorios
independientes**: `node-api` y `next-app`. Cada alumno debe clonarlos/copiarlos en su
computadora y subirlos a su propio GitHub cuando el curso lo pida.

> **Importante:** ninguno incluye `Dockerfile`, `.dockerignore` ni `docker-compose.yml`.
> Esos archivos se crean **durante las lecciones** (Módulos 4, 5, 6 y 7). Si llegaran
> incluidos, no tendría sentido el ejercicio.

---

## Cuál usar en cada lección

### `node-api` (API Express con Node.js)

| Módulo / Lección | Uso |
|---|---|
| M4 · Lección 4.2 | Dockerfile básico + `.dockerignore` + `docker build -t mi-app .` |
| M5 · Lecciones 5.1 y 5.2 | `npm ci` con `package-lock.json`, multi-stage y `USER node` |
| M7 · Lección 7.2 | `docker-compose.yml` con la app + Postgres (`DATABASE_URL` → `db`) |
| M8 · Lecciones 8.2 y 8.3 | Deploy en Render desde GitHub |
| M9 · Lección 9.2 | Conectar Postgres de Render, migraciones y persistencia |
| Proyecto final | Opción recomendada para el despliegue completo |

### `next-app` (Next.js)

| Módulo / Lección | Uso |
|---|---|
| M6 · Lecciones 6.1 y 6.2 | `output: "standalone"` + Dockerfile multi-stage (deps → builder → runner) |
| M9 · Lección 9.2 (opcional) | Conectar Postgres vía `GET /api/db` |
| Proyecto final | Alternativa al deploy con Next.js |

### Módulos sin proyecto

M1 (teoría), M2 y M3 usan imágenes oficiales (`hello-world`, `nginx`, `node:20-alpine`)
y no requieren estos proyectos.

---

## Cómo empezar

Cada proyecto es un repositorio propio:

```bash
# Desde la carpeta node-api
npm install
npm start
```

```bash
# Desde la carpeta next-app
npm install
npm run dev
```

## Base de datos

Ambos proyectos leen `DATABASE_URL` (formato `postgres://usuario:clave@db:5432/mi_app`).
El host `db` coincide con el nombre del servicio de Postgres en el `docker-compose.yml`
del curso y con la connection string interna de Render.

Para crear la tabla `messages`:

```bash
npm run db:setup   # en node-api
npm run db:setup   # en next-app
```

---

## Estructura esperada de la carpeta (referencia)

```
materiales-inicio/
├── README.md
├── node-api/
│   ├── package.json
│   ├── package-lock.json      # se genera con npm install
│   ├── .gitignore
│   ├── .env.example
│   ├── src/
│   │   ├── index.js
│   │   └── db.js
│   ├── db/
│   │   ├── setup.sql
│   │   └── setup-db.js
│   └── README.md
└── next-app/
    ├── package.json
    ├── package-lock.json      # se genera con npm install
    ├── .gitignore
    ├── .env.example
    ├── next.config.ts         # sin output standalone (se agrega en 6.1)
    ├── tsconfig.json
    ├── public/favicon.svg
    ├── app/
    │   ├── layout.tsx
    │   ├── page.tsx
    │   └── api/db/route.ts
    ├── db/
    │   ├── setup.sql
    │   └── setup-db.mjs
    └── README.md
```