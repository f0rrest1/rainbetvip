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
    twitter: { url: 'https://x.com/rainbetvip', visible: true },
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
    bonusMessage: '20% rakeback boost for 72 hours'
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

// Points at the bonus codes section, which is hidden for now.
const RETIRED_BONUS_MESSAGE = 'Exclusive bonus codes available below - Limited time offers!';

// The old X account. Saved settings may still link to it.
const RETIRED_X_URL = 'https://x.com/witsgg';

/** Saved social links over the defaults, with the old X account replaced by the current one. */
export function currentSocialLinks(saved?: Partial<SiteSettings['socialLinks']>): SiteSettings['socialLinks'] {
  const links = { ...defaultSiteSettings.socialLinks, ...saved };
  if (links.twitter.url === RETIRED_X_URL) {
    links.twitter = { ...links.twitter, url: defaultSiteSettings.socialLinks.twitter.url };
  }
  return links;
}

/** Saved hero text over the defaults, minus the retired bonus message. */
export function currentHeroContent(saved?: Partial<SiteSettings['heroContent']>): SiteSettings['heroContent'] {
  const hero = { ...defaultSiteSettings.heroContent, ...saved };
  if (hero.bonusMessage === RETIRED_BONUS_MESSAGE) {
    hero.bonusMessage = defaultSiteSettings.heroContent.bonusMessage;
  }
  return hero;
}

/** Saved boxes without the retired offers, or the default offer if none are left. */
export function currentFloatingBoxes(saved?: FloatingBox[]): FloatingBox[] {
  const boxes = (saved ?? []).filter((box) => !RETIRED_BOX_IDS.includes(box.id));
  return boxes.length > 0 ? boxes : defaultSiteSettings.floatingBoxes ?? [];
}
