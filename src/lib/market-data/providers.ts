import { Instrument, ProviderType } from '@prisma/client';
import { prisma } from '../prisma';
export type PriceResult={date:Date; close:number; currency:string; source:ProviderType};
export interface MarketDataProvider { getLatestPrice(i:Instrument):Promise<PriceResult|null>; getHistoricalPrices(i:Instrument, from:Date,to:Date):Promise<PriceResult[]>; }
export class ManualProvider implements MarketDataProvider {
  async getLatestPrice(i:Instrument){ const p=await prisma.price.findFirst({where:{instrumentId:i.id},orderBy:{date:'desc'}}); return p?{date:p.date,close:Number(p.close),currency:p.currency,source:p.source}:null; }
  async getHistoricalPrices(i:Instrument,from:Date,to:Date){ const ps=await prisma.price.findMany({where:{instrumentId:i.id,date:{gte:from,lte:to}}}); return ps.map(p=>({date:p.date,close:Number(p.close),currency:p.currency,source:p.source})); }
}
export class CoinGeckoProvider extends ManualProvider {}
export class AlphaVantageProvider extends ManualProvider {}
export class FundsProvider extends ManualProvider {}
export const getProvider=(i:Instrument)=> i.provider===ProviderType.COINGECKO?new CoinGeckoProvider(): i.provider===ProviderType.ALPHA_VANTAGE||i.provider===ProviderType.TWELVE_DATA?new AlphaVantageProvider(): i.type==='FUND'?new FundsProvider():new ManualProvider();
