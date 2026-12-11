type CheckoutTarget = {
  code: string;
  slug: string;
  locale: string;
};

function readCheckoutBase(): string {
  return (
    process.env.NEXT_PUBLIC_CHECKOUT_URL ||
    process.env.POLAR_CHECKOUT_URL ||
    process.env.LEMONSQUEEZY_CHECKOUT_URL ||
    ""
  ).trim();
}

/**
 * Builds a Polar.sh or Lemon Squeezy checkout link.
 * Supports `{code}`, `{slug}`, and `{locale}` tokens in the env URL.
 * When no token is present, the tool code is appended as `checkout_code`.
 */
export function resolveCheckoutUrl(tool: CheckoutTarget): string | null {
  const base = readCheckoutBase();
  if (!base) return null;

  const replaced = base
    .replaceAll("{code}", encodeURIComponent(tool.code))
    .replaceAll("{slug}", encodeURIComponent(tool.slug))
    .replaceAll("{locale}", encodeURIComponent(tool.locale));

  try {
    const url = new URL(replaced);
    if (!base.includes("{code}")) {
      url.searchParams.set("checkout_code", tool.code);
    }
    url.searchParams.set("locale", tool.locale);
    return url.toString();
  } catch {
    return null;
  }
}
