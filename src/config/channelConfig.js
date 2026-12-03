import siteData from './siteData.json';
import { getSecureStreamUrl } from '../utils/security';

export const buildChannelConfig = (rawData = siteData) => {
  const merged = {
    ...siteData,
    ...rawData,
    contact: { ...siteData.contact, ...(rawData?.contact || {}) },
    social: { ...siteData.social, ...(rawData?.social || {}) },
    donation: { ...siteData.donation, ...(rawData?.donation || {}) },
    youtubeStream: { ...siteData.youtubeStream, ...(rawData?.youtubeStream || {}) },
    pageHeaders: { ...siteData.pageHeaders, ...(rawData?.pageHeaders || {}) }
  };

  const hlsBase = { ...siteData.hlsStream, ...(rawData?.hlsStream || {}) };
  merged.hlsStream = {
    ...hlsBase,
    get url() {
      return getSecureStreamUrl(this.token);
    }
  };

  return merged;
};

export const CHANNEL_CONFIG = buildChannelConfig(siteData);
