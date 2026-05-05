import { prisma } from '@/lib/prisma';
import { getProvider } from '@/lib/market-data/providers';
import { ProviderType } from '@prisma/client';

export async function POST(){
  const instruments = await prisma.instrument.findMany();
  let updated=0, omitted=0; const errors:string[]=[];
  const today = new Date(); today.setHours(0,0,0,0);
  for (const i of instruments){
    try{
      const exists = await prisma.price.findUnique({where:{instrumentId_date:{instrumentId:i.id,date:today}}});
      if(exists){ omitted++; continue; }
      const p = await getProvider(i).getLatestPrice(i);
      if(!p){ omitted++; errors.push(`${i.name}: sin precio (manual/API key)`); continue; }
      await prisma.price.create({data:{instrumentId:i.id,date:today,close:p.close,currency:p.currency,source:p.source ?? ProviderType.MANUAL}});
      updated++;
    }catch(e){errors.push(`${i.name}: ${(e as Error).message}`);}
  }
  return Response.json({updated,omitted,errors});
}
