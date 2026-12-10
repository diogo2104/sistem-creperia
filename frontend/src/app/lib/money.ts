interface Line {
  produto: { preco: number };
  quantidade: number;
  adicionais?: { preco: number }[];
}

export function toCents(value: number): number {
  if (!Number.isFinite(value) || value < 0) throw new RangeError('Valor inválido');
  const cents = Math.round(value * 100);
  if (!Number.isSafeInteger(cents)) throw new RangeError('Valor inválido');
  return cents;
}

export function lineTotalCents(item: Line): number {
  if (!Number.isSafeInteger(item.quantidade) || item.quantidade <= 0) {
    throw new RangeError('Quantidade inválida');
  }
  const unit = toCents(item.produto.preco) + (item.adicionais ?? []).reduce((sum, extra) => sum + toCents(extra.preco), 0);
  const total = unit * item.quantidade;
  if (!Number.isSafeInteger(total)) throw new RangeError('Total inválido');
  return total;
}

export function orderTotalCents(items: Line[]): number {
  const total = items.reduce((sum, item) => sum + lineTotalCents(item), 0);
  if (!Number.isSafeInteger(total)) throw new RangeError('Total inválido');
  return total;
}

export function cashPayment(total: number, input: string): { paid: number; change: number } {
  const normalized = input.trim().replace(',', '.');
  if (!/^\d+(?:\.\d{1,2})?$/.test(normalized)) throw new RangeError('Valor pago inválido');
  const paid = toCents(Number(normalized));
  const due = toCents(total);
  if (paid < due) throw new RangeError('Valor pago insuficiente!');
  return { paid: paid / 100, change: (paid - due) / 100 };
}
