require 'minitest/autorun'
require_relative '../../app/services/pedido_total_service'
require_relative '../../app/services/estoque_service'

class DomainTest < Minitest::Test
  def test_total_includes_extras_per_unit
    assert_equal 4_380, PedidoTotalService.call([{ preco_centavos: 1890, quantidade: 2, adicionais_centavos: [300] }])
  end

  def test_total_multiple_lines
    assert_equal 5_470, PedidoTotalService.call([{ preco_centavos: 1890, quantidade: 2 }, { preco_centavos: 1690, quantidade: 1 }])
  end

  def test_zero_price
    assert_equal 0, PedidoTotalService.call([{ preco_centavos: 0, quantidade: 1 }])
  end

  def test_invalid_total_inputs
    [nil, [], [{}], [{ preco_centavos: -1, quantidade: 1 }], [{ preco_centavos: 100, quantidade: 1.5 }],
      [{ preco_centavos: 100, quantidade: 0 }], [{ preco_centavos: '100', quantidade: 1 }],
      [{ preco_centavos: 100, quantidade: 1, adicionais_centavos: [nil] }],
      [{ preco_centavos: 2_147_483_647, quantidade: 2 }]].each do |items|
      assert_raises(ArgumentError) { PedidoTotalService.call(items) }
    end
  end

  def test_fractional_stock_and_repeated_ingredient
    balances = { 1 => '1.0', 2 => '2' }
    result = EstoqueService.call(saldos: balances, consumos: [{ item_id: 1, quantidade: '0.1' }, { item_id: 1, quantidade: '0.2' }])
    assert_equal BigDecimal('0.7'), result[1]
    assert_equal BigDecimal('2'), result[2]
    assert_equal '1.0', balances[1]
  end

  def test_exact_stock_consumption
    assert_equal BigDecimal('0'), EstoqueService.call(saldos: { 1 => '0.3' }, consumos: [{ item_id: 1, quantidade: '0.3' }])[1]
  end

  def test_insufficient_stock_does_not_mutate_input
    balances = { 1 => '0.3' }
    assert_raises(ArgumentError) { EstoqueService.call(saldos: balances, consumos: [{ item_id: 1, quantidade: '0.2' }, { item_id: 1, quantidade: '0.2' }]) }
    assert_equal '0.3', balances[1]
  end

  def test_invalid_stock_inputs
    [[], [{ item_id: 2, quantidade: '1' }], [{ item_id: 1, quantidade: '0' }],
      [{ item_id: 1, quantidade: '-1' }], [{ item_id: 1, quantidade: 'NaN' }],
      [{ item_id: 1, quantidade: 'Infinity' }], [{ item_id: 1, quantidade: 0.1 }]].each do |items|
      assert_raises(ArgumentError) { EstoqueService.call(saldos: { 1 => '1' }, consumos: items) }
    end
  end
end
