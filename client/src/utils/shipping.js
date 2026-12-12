
export const normalizeFa = (s = "") =>
  String(s)
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/‌/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const isLocalAddress = (config, province, city) =>
  normalizeFa(city).length > 0 &&
  normalizeFa(city) === normalizeFa(config.localCity) &&
  (!config.localProvince || normalizeFa(province) === normalizeFa(config.localProvince));

export const carrierCost = (carrier, subtotal) =>
  carrier.freeThreshold > 0 && subtotal >= carrier.freeThreshold ? 0 : carrier.cost;


export const resolveShipping = ({ config, province, city, carrierId, subtotal }) => {
  if (!config || !normalizeFa(city)) return { kind: "pending", cost: null, carrier: null };
  if (isLocalAddress(config, province, city)) return { kind: "courier", cost: 0, carrier: null };

  const carriers = config.carriers ?? [];
  if (carriers.length === 0) return { kind: "unavailable", cost: null, carrier: null };

  const carrier = carriers.find((c) => c._id === carrierId);
  if (!carrier) return { kind: "choose", cost: null, carrier: null };

  return { kind: "carrier", cost: carrierCost(carrier, subtotal), carrier };
};