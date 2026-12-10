# Pure domain calculation. Prices must come from the server-side catalog.
class PedidoTotalService
  MAX_CENTS = 2_147_483_647

  def self.call(items)
    raise ArgumentError, 'Pedido sem itens' unless items.is_a?(Array) && !items.empty?

    items.sum do |item|
      raise ArgumentError, 'Item inválido' unless item.is_a?(Hash)
      quantity = item.fetch(:quantidade, nil)
      raise ArgumentError, 'Quantidade inválida' unless quantity.is_a?(Integer) && quantity.positive?
      extras = item.fetch(:adicionais_centavos, [])
      raise ArgumentError, 'Adicionais inválidos' unless extras.is_a?(Array)
      subtotal = (cents(item.fetch(:preco_centavos, nil)) + extras.sum { |price| cents(price) }) * quantity
      cents(subtotal)
    end.then { |total| cents(total) }
  end

  def self.cents(value)
    unless value.is_a?(Integer) && value.between?(0, MAX_CENTS)
      raise ArgumentError, 'Valor em centavos inválido'
    end
    value
  end
  private_class_method :cents
end
