require 'bigdecimal'

# Calculates a proposed balance only; does not persist or reserve stock.
class EstoqueService
  def self.call(saldos:, consumos:)
    raise ArgumentError, 'Saldos inválidos' unless saldos.is_a?(Hash)
    raise ArgumentError, 'Consumos inválidos' unless consumos.is_a?(Array) && !consumos.empty?

    remaining = saldos.transform_values { |value| quantity(value) }
    consumos.each do |item|
      raise ArgumentError, 'Consumo inválido' unless item.is_a?(Hash)
      id = item[:item_id]
      raise ArgumentError, 'Item inexistente' unless remaining.key?(id)
      used = quantity(item[:quantidade])
      raise ArgumentError, 'Consumo deve ser positivo' unless used.positive?
      raise ArgumentError, 'Estoque insuficiente' if remaining[id] < used
      remaining[id] -= used
    end
    remaining
  end

  def self.quantity(value)
    unless value.is_a?(Integer) || value.is_a?(String) || value.is_a?(BigDecimal)
      raise ArgumentError, 'Quantidade inválida'
    end
    number = BigDecimal(value.to_s, exception: false)
    raise ArgumentError, 'Quantidade inválida' unless number&.finite? && number >= 0
    number
  end
  private_class_method :quantity
end
