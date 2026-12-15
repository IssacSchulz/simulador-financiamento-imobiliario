function num(v,n){if(typeof v!=='number'||!Number.isFinite(v))throw new Error(n+' deve ser número');return v}
export function simular({valorImovel,entrada,taxaAnual,meses,sistema='SAC',seguroMensal=0,taxaAdministrativaMensal=0,trAnual=0,fgts=0}={}){
 num(valorImovel,'valorImovel');num(entrada,'entrada');num(taxaAnual,'taxaAnual');num(meses,'meses');
 if(valorImovel<=0||entrada<0||entrada>=valorImovel)throw new Error('valor/entrada inválidos');
 if(!Number.isInteger(meses)||meses<=0)throw new Error('meses deve ser inteiro positivo');
 if(taxaAnual<0||trAnual<0||seguroMensal<0||taxaAdministrativaMensal<0||fgts<0)throw new Error('taxas e custos não podem ser negativos');
 sistema=String(sistema).toUpperCase(); if(!['SAC','PRICE'].includes(sistema))throw new Error('sistema deve ser SAC ou PRICE');
 const principal=Math.max(0,valorImovel-entrada-fgts);
 const i=Math.pow(1+taxaAnual+trAnual,1/12)-1;
 let saldo=principal,totalJuros=0,primeira=null,ultima=null;const tabela=[];
 const pmt=sistema==='PRICE'?(i===0?principal/meses:principal*i/(1-Math.pow(1+i,-meses))):null;
 const amortSAC=principal/meses;
 for(let m=1;m<=meses;m++){const juros=saldo*i;const amort=sistema==='PRICE'?pmt-juros:amortSAC;const parcela=amort+juros+seguroMensal+taxaAdministrativaMensal;if(primeira===null)primeira=parcela;ultima=parcela;totalJuros+=juros;saldo-=amort;tabela.push({mes:m,parcela,juros,amortizacao:amort,saldo:Math.max(0,saldo)});}
 return {principal,taxaMensal:i,primeiraParcela:primeira,ultimaParcela:ultima,totalJuros,totalPago:entrada+fgts+principal+totalJuros+(seguroMensal+taxaAdministrativaMensal)*meses,tabela};
}
export function cenarios(base){return [0.09,0.105,0.12].map(taxaAnual=>({taxaAnual,...simular({...base,taxaAnual})}))}
export function comparar(base){return {SAC:simular({...base,sistema:'SAC'}),PRICE:simular({...base,sistema:'PRICE'})}}
