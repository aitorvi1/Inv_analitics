import { prisma } from '@/lib/prisma';import { priceSchema } from '@/lib/validation/schemas';
export async function GET(){ return Response.json(await prisma.price.findMany({include:{instrument:true},orderBy:{date:'desc'}})); }
export async function POST(req:Request){ const input=priceSchema.parse(await req.json()); return Response.json(await prisma.price.upsert({where:{instrumentId_date:{instrumentId:input.instrumentId,date:new Date(input.date)}},update:{close:input.close,currency:input.currency,source:input.source},create:{...input,date:new Date(input.date)}})); }
