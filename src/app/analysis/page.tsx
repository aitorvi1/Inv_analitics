import { prisma } from '@/lib/prisma';import { buildPositions } from '@/lib/finance/holdings';
export default async function Analysis(){ const tx=await prisma.transaction.findMany({include:{instrument:true}}); const prices=await prisma.price.findMany(); const p=buildPositions(tx,prices); const byType=Object.entries(p.reduce((a,r)=>{a[r.type]=(a[r.type]||0)+r.currentValue;return a;},{} as Record<string,number>));
return <div><h1 className='text-2xl font-semibold'>Analysis</h1><ul>{byType.map(([k,v])=><li key={k}>{k}: {v.toFixed(2)}</li>)}</ul></div> }
