import { Instrument, Price, Transaction, TransactionType } from '@prisma/client';
import Decimal from 'decimal.js';
import { Position } from './types';

type Tx = Transaction & { instrument: Instrument };
export function buildPositions(transactions: Tx[], prices: Price[]): Position[] {
  const priceMap = new Map<string, Price[]>();
  prices.forEach(p=>priceMap.set(p.instrumentId,[...(priceMap.get(p.instrumentId)||[]),p]));
  const groups = new Map<string, Tx[]>();
  transactions.forEach(t=>groups.set(t.instrumentId,[...(groups.get(t.instrumentId)||[]),t]));
  const rows: Position[] = [];
  for (const [instrumentId, txs] of groups){
    const instrument = txs[0].instrument;
    let units = new Decimal(0), cost = new Decimal(0), realized = new Decimal(0);
    txs.sort((a,b)=>a.date.getTime()-b.date.getTime()).forEach(tx=>{ const u=new Decimal(tx.units||0), p=new Decimal(tx.price||0), f=new Decimal(tx.fee||0); if ([TransactionType.BUY,TransactionType.FUND_SUBSCRIPTION,TransactionType.TRANSFER_IN].includes(tx.type)){units=units.add(u); cost=cost.add(u.mul(p)).add(f);} if ([TransactionType.SELL,TransactionType.FUND_REDEMPTION,TransactionType.TRANSFER_OUT].includes(tx.type)){const avg=units.gt(0)?cost.div(units):new Decimal(0); units=units.sub(u); cost=cost.sub(avg.mul(u)); realized=realized.add(u.mul(p.sub(avg))).sub(f);} });
    const pl = (priceMap.get(instrumentId)||[]).sort((a,b)=>b.date.getTime()-a.date.getTime());
    const current = new Decimal(pl[0]?.close||0); const previous = new Decimal(pl[1]?.close||pl[0]?.close||0);
    const value = units.mul(current); const unreal = value.sub(cost); const total=unreal.add(realized); const avg=units.gt(0)?cost.div(units):new Decimal(0);
    rows.push({instrumentId,name:instrument.name,type:instrument.type,broker:instrument.broker,currency:instrument.currency,units:units.toNumber(),averageCost:avg.toNumber(),invested:cost.toNumber(),currentPrice:current.toNumber(),previousPrice:previous.toNumber(),currentValue:value.toNumber(),realized:realized.toNumber(),unrealized:unreal.toNumber(),totalPnL:total.toNumber(),totalReturnPct:cost.gt(0)?total.div(cost).mul(100).toNumber():0,dailyChange:units.mul(current.sub(previous)).toNumber(),dailyChangePct:previous.gt(0)?current.sub(previous).div(previous).mul(100).toNumber():0,weightPct:0});
  }
  const tv = rows.reduce((a,b)=>a+b.currentValue,0); return rows.map(r=>({...r,weightPct:tv? (r.currentValue/tv)*100:0}));
}
