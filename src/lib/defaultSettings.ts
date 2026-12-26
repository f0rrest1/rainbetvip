export interface FloatingBox {
  id: string;
  title: string;
  description: string;
  badge: string;
  color: string;
  visible: boolean;
}

export interface SiteSettings {
  socialLinks: {
    discord: { url: string; visible: boolean };
    instagram: { url: string; visible: boolean };
    youtube: { url: string; visible: boolean };
    twitter: { url: string; visible: boolean };
  };
  trackingPixel: {
    url: string;
    enabled: boolean;
  };
  heroContent: {
    mainHeading: string;
    subHeading: string;
    statusBadge: string;
    description: string;
    bonusMessage: string;
  };
  floatingBoxes?: FloatingBox[];
}

export const defaultSiteSettings: SiteSettings = {
  socialLinks: {
    discord: { url: '', visible: false },
    instagram: { url: '', visible: false },
    youtube: { url: '', visible: false },
    twitter: { url: 'https://x.com/witsgg', visible: true },
  },
  trackingPixel: {
    url: '',
    enabled: false,
  },
  heroContent: {
    mainHeading: 'Elevate Your Play',
    subHeading: 'with VIP Bonuses',
    statusBadge: 'VIP Exclusive Offers Available Now',
    description: 'Join thousands of VIP players and unlock premium rewards, exclusive bonuses, and personalized gaming experiences.',
    bonusMessage: 'Exclusive bonus codes available below - Limited time offers!'
  },
  floatingBoxes: [
    {
      id: 'rakeback-boost',
      title: '20% Rakeback Boost',
      description: 'Lasts 72 hours. Check Rainbet for the current terms.',
      badge: 'CURRENT OFFER',
      color: 'from-cyan-400 to-blue-500',
      visible: true
    }
  ],
};

// Deposit bonuses that are no longer offered. Saved settings may still list them.
const RETIRED_BOX_IDS = ['bonus-100', 'bonus-250'];

/** Saved boxes without the retired offers, or the default offer if none are left. */
export function currentFloatingBoxes(saved?: FloatingBox[]): FloatingBox[] {
  const boxes = (saved ?? []).filter((box) => !RETIRED_BOX_IDS.includes(box.id));
  return boxes.length > 0 ? boxes : defaultSiteSettings.floatingBoxes ?? [];
}
