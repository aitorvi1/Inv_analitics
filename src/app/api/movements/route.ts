import { prisma } from '@/lib/prisma';import { transactionSchema } from '@/lib/validation/schemas';
export async function GET(){ return Response.json(await prisma.transaction.findMany({include:{instrument:true},orderBy:{date:'desc'}})); }
export async function POST(req:Request){ const input=transactionSchema.parse(await req.json()); return Response.json(await prisma.transaction.create({data:{...input,date:new Date(input.date)}})); }
