import { prisma } from '@/lib/prisma';import { instrumentSchema } from '@/lib/validation/schemas';
export async function GET(){ return Response.json(await prisma.instrument.findMany({orderBy:{name:'asc'}})); }
export async function POST(req:Request){ const data=instrumentSchema.parse(await req.json()); return Response.json(await prisma.instrument.create({data})); }
