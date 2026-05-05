# Inv Analytics
App privada para seguimiento de inversiones (acciones, ETFs, fondos, cripto y cash).

## Stack
Next.js App Router, TypeScript, Prisma, PostgreSQL, Tailwind, Zod, decimal.js, Vitest.

## Setup local
1. Clona el repo.
2. `cp .env.example .env`
3. Configura `DATABASE_URL` (PostgreSQL recomendado).
4. `npm install`
5. `npx prisma migrate dev`
6. `npm run seed`
7. `npm run dev`

## Scripts
`npm run dev | build | start | lint | test | seed`
`npm run prisma:generate | prisma:migrate | prisma:deploy | prisma:studio`

## Seguridad
- APIs protegidas por header `x-app-key: AUTH_SECRET`.
- `/api/prices/sync` requiere `Authorization: Bearer CRON_SECRET`.

## CSV import
Formato soportado inicial:
`date,instrumentName,type,units,price,amount,fee,currency,broker,notes`

## Deploy Vercel
1. Crear PostgreSQL administrado.
2. Configurar `DATABASE_URL` y secretos en Vercel.
3. Ejecutar `npm run prisma:deploy` en pipeline.
4. Configurar cron diario llamando `/api/prices/sync` con `Bearer CRON_SECRET`.

## Limitaciones
- UI funcional inicial sin componentes avanzados de gráficos/tablas.
- Proveedores externos en modo básico.
