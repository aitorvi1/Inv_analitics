import { describe, it, expect } from 'vitest';
import { buildPositions } from '../src/lib/finance/holdings';
import { InstrumentType, ProviderType, TransactionType } from '@prisma/client';
const instrument = {id:'i1',name:'AAPL',type:InstrumentType.STOCK,symbol:'AAPL',isin:null,provider:ProviderType.MANUAL,providerSymbol:null,currency:'EUR',broker:'B',createdAt:new Date(),updatedAt:new Date()};
describe('holdings',()=>{
 it('compra simple',()=>{ const p=buildPositions([{id:'t1',instrumentId:'i1',instrument,date:new Date(),type:TransactionType.BUY,units:10,price:100,amount:null,fee:0,currency:'EUR',broker:'B',notes:null,createdAt:new Date(),updatedAt:new Date()}],[{id:'p1',instrumentId:'i1',date:new Date(),close:110 as any,currency:'EUR',source:ProviderType.MANUAL,createdAt:new Date(),updatedAt:new Date()}]); expect(p[0].units).toBe(10); expect(Math.round(p[0].unrealized)).toBe(100);});
});
