# Inv Analytics
App privada para seguimiento de inversiones con Next.js, Prisma y SQLite.

## Instalación
1. `npm install`
2. `npx prisma migrate dev`
3. `npm run dev`

## Variables entorno
Ver `.env.example`.

## Comandos
- `npm run dev`
- `npm run lint`
- `npm run build`
- `npx prisma validate`
- `npm run seed`

## Uso
- Crear activos en `/instruments`.
- Registrar movimientos en `/movements`.
- Añadir precios manuales en `/prices`.
- Sincronizar precios vía `POST /api/prices/sync`.

## Limitaciones actuales
- Proveedores externos en modo base/esqueleto.
- Conversión FX avanzada pendiente.
- UI inicial minimalista para ampliar.

## Próximas mejoras
- Importador CSV/Excel MyInvestor.
- Integración proveedores reales y cron.
- Métricas avanzadas (XIRR, volatilidad, drawdown).
