import { funnelConfig } from '../config/funnelConfig';

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: (...args: unknown[]) => void;
    };
    _fbq?: unknown;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let trackingInitialized = false;

export function initTracking(): void {
  if (typeof window === 'undefined' || trackingInitialized) return;
  trackingInitialized = true;

  if (funnelConfig.metaPixelId) {
    initMetaPixel(funnelConfig.metaPixelId);
  }

  if (funnelConfig.ga4MeasurementId) {
    initGA4(funnelConfig.ga4MeasurementId);
  }
}

function initMetaPixel(pixelId: string): void {
  if (
    window.fbq ||
    document.querySelector('script[src*="connect.facebook.net/en_US/fbevents.js"]')
  ) {
    return;
  }

  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) {
      fbq.callMethod(...args);
    } else {
      fbq.queue?.push(args);
    }
  } as NonNullable<Window['fbq']>;

  fbq.queue = [];
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.push = fbq;

  window.fbq = fbq;
  window._fbq = fbq;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(script);

  window.fbq('init', pixelId);
}

function initGA4(measurementId: string): void {
  if (window.gtag) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function (...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    send_page_view: false,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

export function trackPageView(pagePath: string, pageTitle?: string): void {
  initTracking();

  if (window.fbq && funnelConfig.metaPixelId) {
    window.fbq('track', 'PageView');
  }

  if (window.gtag && funnelConfig.ga4MeasurementId) {
    window.gtag('event', 'page_view', {
      page_path: pagePath,
      page_title: pageTitle ?? document.title,
    });
  }
}

export function trackQuizStart(): void {
  initTracking();

  if (window.fbq && funnelConfig.metaPixelId) {
    window.fbq('trackCustom', 'QuizStart', {
      funnel: 'MamyVitta',
    });
  }

  if (window.gtag && funnelConfig.ga4MeasurementId) {
    window.gtag('event', 'quiz_start', {
      funnel_name: 'MamyVitta',
    });
  }
}

export function trackQuizComplete(profileId: string, profileTitle: string): void {
  initTracking();

  if (window.fbq && funnelConfig.metaPixelId) {
    window.fbq('trackCustom', 'QuizComplete', {
      profile_id: profileId,
      profile_name: profileTitle,
    });
  }

  if (window.gtag && funnelConfig.ga4MeasurementId) {
    window.gtag('event', 'quiz_complete', {
      profile_id: profileId,
      profile_name: profileTitle,
    });
  }
}

export function trackViewContent(profileId?: string): void {
  initTracking();

  if (window.fbq && funnelConfig.metaPixelId) {
    window.fbq('track', 'ViewContent', {
      content_name: funnelConfig.productName,
      content_category: 'eBook Digital',
      content_ids: ['mamyvitta-500-receitas'],
      content_type: 'product',
      value: funnelConfig.priceNumeric,
      currency: funnelConfig.currency,
      profile_id: profileId,
    });
  }

  if (window.gtag && funnelConfig.ga4MeasurementId) {
    window.gtag('event', 'view_item', {
      currency: funnelConfig.currency,
      value: funnelConfig.priceNumeric,
      items: [
        {
          item_id: 'mamyvitta-500-receitas',
          item_name: funnelConfig.productName,
          price: funnelConfig.priceNumeric,
        },
      ],
    });
  }
}

export function trackInitiateCheckout(profileId?: string): void {
  initTracking();

  if (window.fbq && funnelConfig.metaPixelId) {
    window.fbq('track', 'InitiateCheckout', {
      content_name: funnelConfig.productName,
      content_ids: ['mamyvitta-500-receitas'],
      content_type: 'product',
      num_items: 1,
      value: funnelConfig.priceNumeric,
      currency: funnelConfig.currency,
      profile_id: profileId,
    });
  }

  if (window.gtag && funnelConfig.ga4MeasurementId) {
    window.gtag('event', 'begin_checkout', {
      currency: funnelConfig.currency,
      value: funnelConfig.priceNumeric,
      items: [
        {
          item_id: 'mamyvitta-500-receitas',
          item_name: funnelConfig.productName,
          price: funnelConfig.priceNumeric,
          quantity: 1,
        },
      ],
    });
  }
}

/**
 * Dispara o evento Purchase APENAS quando há confirmação real de compra
 * (por exemplo, retorno confirmado da plataforma de pagamento com token/ID de transação).
 */
export function trackConfirmedPurchase(transactionId: string): void {
  initTracking();
  if (!transactionId) return;

  const dedupeKey = `mamyvitta_purchase_tracked_${transactionId}`;
  try {
    if (window.sessionStorage.getItem(dedupeKey) === '1') {
      return;
    }
    window.sessionStorage.setItem(dedupeKey, '1');
  } catch {
    // Continua mesmo se sessionStorage estiver indisponível
  }

  if (window.fbq && funnelConfig.metaPixelId) {
    window.fbq('track', 'Purchase', {
      content_name: funnelConfig.productName,
      content_ids: ['mamyvitta-500-receitas'],
      content_type: 'product',
      value: funnelConfig.priceNumeric,
      currency: funnelConfig.currency,
      order_id: transactionId,
    });
  }

  if (window.gtag && funnelConfig.ga4MeasurementId) {
    window.gtag('event', 'purchase', {
      transaction_id: transactionId,
      currency: funnelConfig.currency,
      value: funnelConfig.priceNumeric,
      items: [
        {
          item_id: 'mamyvitta-500-receitas',
          item_name: funnelConfig.productName,
          price: funnelConfig.priceNumeric,
          quantity: 1,
        },
      ],
    });
  }
}
