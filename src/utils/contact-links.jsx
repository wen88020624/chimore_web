export function toTelHref(phone) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function toMapHref(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
