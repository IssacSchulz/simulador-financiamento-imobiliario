import test from 'node:test'; import assert from 'node:assert/strict';
import {simular,cenarios} from '../src/simulador.js';
test('SAC primeira maior que última',()=>{const r=simular({valorImovel:735000,entrada:147000,taxaAnual:.105,meses:360});assert.ok(r.primeiraParcela>r.ultimaParcela);assert.equal(r.principal,588000)});
test('PRICE parcela constante',()=>{const r=simular({valorImovel:500000,entrada:100000,taxaAnual:.1,meses:240,sistema:'PRICE'});assert.ok(Math.abs(r.primeiraParcela-r.ultimaParcela)<0.01)});
test('cenários ordenados por taxa',()=>{const c=cenarios({valorImovel:500000,entrada:100000,meses:360});assert.ok(c[0].totalJuros<c[2].totalJuros)});
