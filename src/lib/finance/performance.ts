import { Position, PortfolioSummary } from './types';
export const summarizePortfolio = (positions: Position[]): PortfolioSummary => {
  const totalValue = positions.reduce((a,b)=>a+b.currentValue,0); const invested = positions.reduce((a,b)=>a+b.invested,0); const realized = positions.reduce((a,b)=>a+b.realized,0); const unrealized = positions.reduce((a,b)=>a+b.unrealized,0); const dailyChange = positions.reduce((a,b)=>a+b.dailyChange,0); const totalPnL = realized + unrealized;
  return { totalValue, invested, realized, unrealized, totalPnL, totalReturnPct: invested? (totalPnL/invested)*100:0, dailyChange, dailyChangePct: totalValue? (dailyChange/totalValue)*100:0 };
};
