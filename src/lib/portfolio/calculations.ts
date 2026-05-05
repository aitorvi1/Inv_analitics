import Decimal from 'decimal.js';
import { TransactionType } from '@prisma/client';

export type Holding = { instrumentId:string; units:number; averageCost:number; investedAmount:number; realizedPnL:number; currentPrice:number; previousClose:number; currentValue:number; unrealizedPnL:number; totalPnL:number; totalReturnPercentage:number; dailyChangeAmount:number; dailyChangePercentage:number; portfolioWeightPercentage:number };

export function calculateHoldings(data:{instrumentId:string; transactions:{type:TransactionType; units:number|null; price:number|null; fee:number|null;}[]; currentPrice:number; previousClose:number;}[]): Holding[] {
  const holdings = data.map((row)=>{
    let units = new Decimal(0), cost = new Decimal(0), realized = new Decimal(0);
    row.transactions.forEach((tx)=>{
      const u = new Decimal(tx.units ?? 0), p = new Decimal(tx.price ?? 0), f = new Decimal(tx.fee ?? 0);
      if ([TransactionType.BUY,TransactionType.FUND_SUBSCRIPTION,TransactionType.TRANSFER_IN].includes(tx.type)) { cost=cost.add(u.mul(p)).add(f); units=units.add(u); }
      if ([TransactionType.SELL,TransactionType.FUND_REDEMPTION,TransactionType.TRANSFER_OUT].includes(tx.type)) {
        const avg = units.gt(0) ? cost.div(units) : new Decimal(0);
        realized = realized.add(u.mul(p.sub(avg))).sub(f); cost = cost.sub(avg.mul(u)); units = units.sub(u);
      }
    });
    const avg = units.gt(0)?cost.div(units):new Decimal(0);
    const currentValue = units.mul(row.currentPrice);
    const unrl = currentValue.sub(cost);
    const dailyAmount = units.mul(new Decimal(row.currentPrice).sub(row.previousClose));
    const dailyPct = row.previousClose ? new Decimal(row.currentPrice).sub(row.previousClose).div(row.previousClose).mul(100) : new Decimal(0);
    const total = realized.add(unrl);
    const ret = cost.gt(0)? total.div(cost).mul(100):new Decimal(0);
    return {instrumentId:row.instrumentId,units:units.toNumber(),averageCost:avg.toNumber(),investedAmount:cost.toNumber(),realizedPnL:realized.toNumber(),currentPrice:row.currentPrice,previousClose:row.previousClose,currentValue:currentValue.toNumber(),unrealizedPnL:unrl.toNumber(),totalPnL:total.toNumber(),totalReturnPercentage:ret.toNumber(),dailyChangeAmount:dailyAmount.toNumber(),dailyChangePercentage:dailyPct.toNumber(),portfolioWeightPercentage:0};
  });
  const totalValue = holdings.reduce((a,b)=>a+b.currentValue,0);
  return holdings.map(h=>({...h,portfolioWeightPercentage: totalValue? (h.currentValue/totalValue)*100 : 0}));
}
