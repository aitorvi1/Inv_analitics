export const formatCurrency = (n:number, c='EUR') => new Intl.NumberFormat('es-ES',{style:'currency',currency:c}).format(n);
export const formatPct = (n:number)=> new Intl.NumberFormat('es-ES',{minimumFractionDigits:2,maximumFractionDigits:2}).format(n)+' %';
