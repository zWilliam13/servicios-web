# Web de servicios digitales

Sitio web + panel administrativo para un equipo pequeño que ofrece desarrollo web y
automatización básica a negocios chicos. Ver el análisis completo (requerimientos, modelo de
datos, arquitectura) en `C:\Users\William\.claude\plans\compiled-wibbling-marble.md` o pídele a
tu asistente que te lo comparta de nuevo.

## Stack

- **Next.js 16** (App Router, TypeScript) + Tailwind CSS 4
- **PostgreSQL** + **Prisma 7** (con `@prisma/adapter-pg`)
- Sesión admin con JWT propio (`jose`) — sin librería de auth externa
- **Zod** para validación, **Nodemailer** para correo, **Cloudflare Turnstile** para CAPTCHA
- **Vitest** para pruebas

> **Nota sobre Next.js 16**: esta versión trae cambios de fondo respecto a versiones
> anteriores (`middleware.ts` → `proxy.ts`, `params`/`cookies`/`headers` asíncronos, nuevo
> generador de Prisma con adaptador de driver obligatorio, etc.). Si vas a tocar código de
> bajo nivel, revisa `node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md`
> antes de asumir patrones de versiones previas.

## Requisitos

- Node.js 20.9 o superior (usado en desarrollo: Node 24)
- Docker + Docker Compose (para levantar PostgreSQL en producción/desarrollo local), **o**
  alternativamente `npx prisma dev` para una base local sin Docker (ver más abajo)

## Instalación (desarrollo local)

```bash
npm install
cp .env.example .env
# Completa .env con tus propios valores (ver comentarios en el archivo)
```

### Base de datos

**Opción A — Docker Compose (recomendada, igual a producción):**

```bash
docker compose up -d db
npx prisma migrate deploy
npx prisma db seed
```

**Opción B — sin Docker, usando el servidor de desarrollo de Prisma:**

```bash
npx prisma dev            # levanta un Postgres local y te da el DATABASE_URL a copiar en .env
npx prisma db push        # crea las tablas a partir de prisma/schema.prisma
npx prisma db seed
```

> `npx prisma dev` es útil para desarrollar sin instalar Postgres, pero en esta máquina su
> motor (Postgres compilado a WASM) no siempre tolera bien `prisma migrate dev` con varias
> conexiones simultáneas. Si te pasa lo mismo, usa `prisma db push` en desarrollo y confía en
> las migraciones reales (`prisma/migrations/`) para producción, donde corres contra un
> Postgres de verdad vía Docker.

### Levantar el proyecto

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). El usuario administrador sembrado por
`prisma db seed` es:

- **Correo**: el valor de `SEED_ADMIN_EMAIL` en tu `.env` (por defecto `admin@example.com`)
- **Contraseña**: el valor de `SEED_ADMIN_PASSWORD` en tu `.env` (por defecto `CambiarEsta123!`)

Cambia la contraseña real antes de usar esto en producción — no hay pantalla de "cambiar
contraseña" en esta v1, así que edítala directamente en la base de datos (con un hash bcrypt
nuevo) o crea un segundo usuario y desactiva el de prueba.

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm start` | Sirve el build de producción |
| `npm run lint` | ESLint |
| `npm test` | Pruebas (Vitest, una sola pasada) |
| `npm run test:watch` | Pruebas en modo watch |
| `npm run db:seed` | Vuelve a correr el seed (`prisma db seed`) |

## Despliegue con Docker

```bash
cp .env.example .env   # completa con valores reales de producción
docker compose up -d --build
```

Esto levanta PostgreSQL y la app (el contenedor de la app corre `prisma migrate deploy`
automáticamente antes de iniciar `next start`, ver `Dockerfile`). Pon un proxy inverso
(Nginx, Caddy, Traefik) delante para HTTPS — la app en sí no maneja TLS.

### Variables de entorno importantes en producción

- `DATABASE_URL`: apunta al Postgres real (o usa `POSTGRES_USER/PASSWORD/DB` con
  docker-compose, que arma la URL automáticamente).
- `SESSION_SECRET`: genera uno nuevo con `openssl rand -base64 32`. Nunca reuses el de
  desarrollo.
- `SMTP_*` y `NOTIFICATION_EMAIL`: para que lleguen los correos de nueva cotización.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY`: crea un sitio real en
  [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/) — las claves del
  `.env.example` son las de prueba oficiales de Cloudflare y siempre aprueban.
- `NEXT_PUBLIC_SITE_URL`: dominio real, se usa en metadata, sitemap y Open Graph.

### Backups

No hay backup automático incluido. En el servidor de producción, agrega un cron simple:

```bash
0 3 * * * docker exec <contenedor_db> pg_dump -U app web_servicios_digitales | gzip > /ruta/backups/db-$(date +\%F).sql.gz
```

## Estructura del proyecto

```
prisma/                       schema, migraciones, seed
src/
  app/
    (public)/                 páginas de marketing (inicio, servicios, paquetes, contacto...)
    admin/
      login/                  login (fuera del layout protegido)
      (protected)/            todo lo que requiere sesión admin (dashboard, CRUDs)
    api/                      endpoints públicos (cotizaciones) y de administración (export)
    sitemap.ts, robots.ts
  modules/                    lógica de negocio (cotizaciones, contenido, configuración)
  data/                       cliente Prisma (singleton)
  lib/                        sesión/JWT, DAL, rate limiting, captcha, correo, validación, CSV
  components/                 componentes de UI (marketing y admin)
  config/                     nombre de marca y constantes del sitio
  generated/prisma/           cliente Prisma generado (no se edita a mano, no se commitea)
  proxy.ts                    chequeo optimista de sesión para /admin (no reemplaza el DAL)
```

La autenticación admin sigue el patrón recomendado por Next.js 16: `proxy.ts` hace un
chequeo optimista (solo mira si existe la cookie), y la verificación real ocurre en
`src/lib/dal.ts` (`verifyAdminSession`), llamada desde el layout protegido y desde cada
Server Action de mutación — nunca confíes solo en el proxy.

## Qué queda pendiente de verificar con datos reales

Este proyecto se construyó y probó de punta a punta (build, lint, pruebas automatizadas y
navegación real con Playwright) usando una base de datos PostgreSQL local. Antes de
considerarlo listo para producción, verifica con **tu** infraestructura real:

- [ ] `docker compose up -d --build` completo en un entorno limpio.
- [ ] Envío real de correo (con credenciales SMTP reales, no las de prueba).
- [ ] CAPTCHA con tu propio sitio de Cloudflare Turnstile (no las claves de prueba).
- [ ] HTTPS a través de tu proxy inverso.
- [ ] Backup y restauración de la base de datos.

## Mejoras futuras (fuera del alcance de esta v1)

Preparadas en el modelo de datos y la arquitectura, pero no construidas:

- Portal de clientes / seguimiento de proyecto para el cliente final
- Pagos en línea y generación automática de cotizaciones en PDF
- Firma digital de propuestas
- Facturación
- Soporte por tickets / chat en vivo
- CRM completo
- Integración con WhatsApp Business API (hoy solo hay un botón `wa.me`)
- Automatización real de correos/Google Sheets como *servicio ofrecido a clientes* (hoy es
  parte de lo que el negocio vende, no algo que el propio sitio ejecute)
- Roles y permisos múltiples (el modelo ya tiene `rol` en `UsuarioAdministrador`, pero v1
  solo usa `ADMIN`)
- Auditoría completa de cambios (hoy solo se audita el historial de estado de solicitudes)
- Rate limiting distribuido (Redis) si el sitio se despliega en más de una instancia
- Subida de imágenes para el portafolio (hoy son URLs pegadas a mano)
