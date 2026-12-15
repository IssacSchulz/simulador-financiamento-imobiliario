export function simular({valorImovel, entrada, taxaAnual, meses, sistema='SAC'}) {
  if (!(valorImovel>0) || !(meses>0) || entrada<0 || entrada>=valorImovel) throw new Error('parâmetros inválidos');
  const principal = valorImovel - entrada;
  const i = Math.pow(1+taxaAnual, 1/12)-1;
  let saldo=principal, totalJuros=0, primeira=null, ultima=null;
  const pmt = sistema==='PRICE' ? principal*i/(1-Math.pow(1+i,-meses)) : null;
  const amortSAC = principal/meses;
  for(let m=1;m<=meses;m++){
    const juros=saldo*i;
    const amort=sistema==='PRICE'?pmt-juros:amortSAC;
    const parcela=amort+juros;
    if(primeira===null)primeira=parcela;
    ultima=parcela; totalJuros+=juros; saldo-=amort;
  }
  return {principal, taxaMensal:i, primeiraParcela:primeira, ultimaParcela:ultima, totalJuros, totalPago:entrada+principal+totalJuros};
}
export function cenarios(base){
  return [0.09,0.105,0.12].map(taxaAnual=>({taxaAnual,...simular({...base,taxaAnual})}));
}
