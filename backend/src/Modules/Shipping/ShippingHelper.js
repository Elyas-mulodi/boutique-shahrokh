import ShippingConfig from "./ShippingMd.js";

const KEY = "main";

export const getShippingConfigDoc = async () => {
  let doc = await ShippingConfig.findOne({ key: KEY }).lean();
  if (doc) return doc;

  try {
    doc = (await ShippingConfig.create({ key: KEY })).toObject();
  } catch (err) {
    if (err.code !== 11000) throw err; 
    doc = await ShippingConfig.findOne({ key: KEY }).lean();
  }
  return doc;
};

export const normalizeFa = (s = "") =>
  String(s).replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/‌/g, " ").replace(/\s+/g, " ").trim();

export const isLocalAddress = (address, cfg) =>
  normalizeFa(address?.city) === normalizeFa(cfg.localCity) &&
  (!cfg.localProvince || normalizeFa(address?.province) === normalizeFa(cfg.localProvince));

export const carrierCost = (carrier, subtotal) =>
  carrier.freeThreshold > 0 && subtotal >= carrier.freeThreshold ? 0 : carrier.cost;

export const toPublicConfig = (cfg) => ({
  localCity: cfg.localCity,
  localProvince: cfg.localProvince,
  localTitle: cfg.localTitle,
  localTime: cfg.localTime,
  localMessage: cfg.localMessage,
  carriers: cfg.carriers
    .filter((c) => c.enabled)
    .map((c) => ({
      _id: String(c._id),
      name: c.name,
      cost: c.cost,
      freeThreshold: c.freeThreshold,
      deliveryTime: c.deliveryTime,
      note: c.note,
    })),
});

export const resolveShippingForOrder = async ({ address, carrierId, subtotal }) => {
  const cfg = await getShippingConfigDoc();

  if (isLocalAddress(address, cfg)) {
    return {
      ok: true,
      cost: 0,
      method: {
        type: "courier",
        carrierId: null,
        carrierName: "پیک",
        message: cfg.localMessage,
        deliveryTime: cfg.localTime || null,
      },
    };
  }

  const available = cfg.carriers.filter((c) => c.enabled);
  if (available.length === 0) {
    return {
      ok: false,
      message: "ارسال به این شهر در حال حاضر ممکن نیست؛ لطفاً با فروشگاه تماس بگیرید",
    };
  }

  const carrier = available.find((c) => String(c._id) === String(carrierId));
  if (!carrier) return { ok: false, message: "لطفاً روش ارسال را انتخاب کنید" };

  return {
    ok: true,
    cost: carrierCost(carrier, subtotal),
    method: {
      type: "carrier",
      carrierId: carrier._id,
      carrierName: carrier.name,
      message: null,
      deliveryTime: carrier.deliveryTime || null,
    },
  };
};
