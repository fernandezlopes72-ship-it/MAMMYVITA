export interface FunnelConfig {
  brandName: string;
  productName: string;
  priceFormatted: string;
  priceNumeric: number;
  currency: string;
  checkoutUrl: string;
  metaPixelId: string;
  ga4MeasurementId: string;
}

const DEFAULT_CHECKOUT_URL = 'https://pay.cakto.com.br/rp7km5o_1345717';
const META_PIXEL_ID = '1155526833547030';

const rawCheckoutUrl = (import.meta.env.VITE_CHECKOUT_URL ?? '').trim() || DEFAULT_CHECKOUT_URL;
const rawMetaPixelId = META_PIXEL_ID;
const rawGa4Id = (import.meta.env.VITE_GA4_MEASUREMENT_ID ?? '').trim();

export const funnelConfig: FunnelConfig = {
  brandName: 'MamyVitta',
  productName: '500 Receitas para Introdução Alimentar',
  priceFormatted: 'R$ 9,90',
  priceNumeric: 9.9,
  currency: 'BRL',
  checkoutUrl: rawCheckoutUrl,
  metaPixelId: rawMetaPixelId,
  ga4MeasurementId: rawGa4Id,
};

export function isCheckoutConfigured(): boolean {
  if (!funnelConfig.checkoutUrl) return false;
  try {
    const parsed = new URL(funnelConfig.checkoutUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function buildCheckoutUrl(profileId?: string): string {
  if (!isCheckoutConfigured()) return '';
  try {
    const url = new URL(funnelConfig.checkoutUrl);
    if (profileId) {
      url.searchParams.set('src', `quiz_${profileId}`);
    }
    return url.toString();
  } catch {
    return funnelConfig.checkoutUrl;
  }
}
