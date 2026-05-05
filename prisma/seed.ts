import { PrismaClient, InstrumentType, ProviderType, TransactionType } from '@prisma/client';
const prisma = new PrismaClient();
async function main(){
  await prisma.price.deleteMany(); await prisma.transaction.deleteMany(); await prisma.instrument.deleteMany();
  const aapl = await prisma.instrument.create({data:{name:'Apple',type:InstrumentType.STOCK,symbol:'AAPL',currency:'USD',broker:'MyInvestor',provider:ProviderType.MANUAL}});
  const fund = await prisma.instrument.create({data:{name:'Fondo indexado global',type:InstrumentType.FUND,isin:'ES0000000001',currency:'EUR',broker:'MyInvestor',provider:ProviderType.MANUAL}});
  const btc = await prisma.instrument.create({data:{name:'Bitcoin',type:InstrumentType.CRYPTO,symbol:'BTC',currency:'EUR',broker:'Wallet',provider:ProviderType.COINGECKO,providerSymbol:'bitcoin'}});
  const eth = await prisma.instrument.create({data:{name:'Ethereum',type:InstrumentType.CRYPTO,symbol:'ETH',currency:'EUR',broker:'Wallet',provider:ProviderType.COINGECKO,providerSymbol:'ethereum'}});
  const today = new Date();
  await prisma.transaction.createMany({data:[
    {instrumentId:aapl.id,date:new Date('2026-01-10'),type:TransactionType.BUY,units:10,price:180,currency:'USD',broker:'MyInvestor',fee:2},
    {instrumentId:aapl.id,date:new Date('2026-03-10'),type:TransactionType.SELL,units:2,price:200,currency:'USD',broker:'MyInvestor',fee:1},
    {instrumentId:aapl.id,date:new Date('2026-03-15'),type:TransactionType.DIVIDEND,amount:10,currency:'USD',broker:'MyInvestor',fee:0},
    {instrumentId:fund.id,date:new Date('2026-02-01'),type:TransactionType.FUND_SUBSCRIPTION,units:15,price:110,currency:'EUR',broker:'MyInvestor',fee:0},
    {instrumentId:btc.id,date:new Date('2026-02-15'),type:TransactionType.BUY,units:0.12,price:80000,currency:'EUR',broker:'Wallet',fee:8},
    {instrumentId:eth.id,date:new Date('2026-02-20'),type:TransactionType.BUY,units:1.5,price:4000,currency:'EUR',broker:'Wallet',fee:4}
  ]});
  for (const [id,p0,p1] of [[aapl.id,195,198],[fund.id,112,113],[btc.id,90000,92000],[eth.id,4200,4300]] as const){
    await prisma.price.create({data:{instrumentId:id,date:new Date(today.getTime()-86400000),close:p0,currency:id===aapl.id?'USD':'EUR',source:ProviderType.MANUAL}});
    await prisma.price.create({data:{instrumentId:id,date:today,close:p1,currency:id===aapl.id?'USD':'EUR',source:ProviderType.MANUAL}});
  }
}
main().finally(()=>prisma.$disconnect());
