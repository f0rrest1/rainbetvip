import { doc, getDoc } from 'firebase/firestore';
import { getDbInstance } from '@/lib/firebase';
import { currentFloatingBoxes, currentHeroContent, defaultSiteSettings } from '@/lib/defaultSettings';

export const GET = async () => {
  try {
    const settingsDoc = await getDoc(doc(getDbInstance(), 'settings', 'site'));

    if (!settingsDoc.exists()) {
      return Response.json({ success: true, data: defaultSiteSettings });
    }

    const data = settingsDoc.data();
    const mergedData = {
      ...defaultSiteSettings,
      ...data,
      heroContent: currentHeroContent(data.heroContent),
      socialLinks: {
        ...defaultSiteSettings.socialLinks,
        ...data.socialLinks,
      },
      trackingPixel: {
        ...defaultSiteSettings.trackingPixel,
        ...data.trackingPixel,
      },
      floatingBoxes: currentFloatingBoxes(data.floatingBoxes),
    };

    return Response.json({ success: true, data: mergedData });
  } catch (error) {
    console.error('Settings fetch error:', error);
    return Response.json({
      success: false,
      error: 'Failed to fetch settings'
    }, { status: 500 });
  }
};
