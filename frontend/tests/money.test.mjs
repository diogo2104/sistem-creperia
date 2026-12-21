import test from 'node:test';
import assert from 'node:assert/strict';
import { toCents, lineTotalCents, orderTotalCents, cashPayment } from '../src/app/lib/money.ts';

test('preços de catálogo em centavos', () => {
  assert.equal(toCents(18.90), 1890);
  assert.equal(toCents(0.1 + 0.2), 30);
  assert.equal(toCents(0), 0);
});
test('adicionais multiplicados por quantidade', () => {
  assert.equal(lineTotalCents({ produto: { preco: 18.9 }, quantidade: 2, adicionais: [{ preco: 3 }] }), 4380);
});
test('pedidos antigos sem adicionais e total vazio', () => {
  assert.equal(orderTotalCents([{ produto: { preco: 18.9 }, quantidade: 2 }, { produto: { preco: 16.9 }, quantidade: 1 }]), 5470);
  assert.equal(orderTotalCents([]), 0);
});
test('troco exato e vírgula decimal', () => {
  assert.deepEqual(cashPayment(19.9, '20'), { paid: 20, change: 0.1 });
  assert.deepEqual(cashPayment(19.9, '19,90'), { paid: 19.9, change: 0 });
});
test('rejeita pagamento inválido e insuficiente', () => {
  for (const value of ['', 'abc', 'Infinity', '-1', '20abc', '20.001', '19.89']) {
    assert.throws(() => cashPayment(19.9, value), RangeError);
  }
});
test('rejeita valores e quantidades inválidos', () => {
  for (const price of [-1, NaN, Infinity]) assert.throws(() => toCents(price), RangeError);
  for (const quantity of [0, -1, 1.5, Infinity]) {
    assert.throws(() => lineTotalCents({ produto: { preco: 1 }, quantidade: quantity }), RangeError);
  }
});
