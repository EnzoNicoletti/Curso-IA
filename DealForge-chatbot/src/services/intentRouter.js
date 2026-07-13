export function routeIntent(message) {
  const text = message.toLowerCase();

  if (
    text.includes("preço") ||
    text.includes("barato") ||
    text.includes("promoção") ||
    text.includes("oferta")
  ) {
    return "price_comparison";
  }

  if (text.includes("deal forge") || text.includes("projeto")) {
    return "project_context";
  }

  if (
    text.includes("pc") ||
    text.includes("playstation") ||
    text.includes("xbox") ||
    text.includes("switch")
  ) {
    return "platform_filter";
  }

  return "fallback";
}