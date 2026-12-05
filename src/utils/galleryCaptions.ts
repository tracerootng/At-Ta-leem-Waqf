import { GALLERY_ITEMS, GalleryItem } from '../data/foundationData';

const STORAGE_KEY = 'at_taleem_gallery_captions_v1';

export interface CustomPlateCaption {
  title: string;
  caption: string;
}

export type CaptionOverrideMap = Record<string, CustomPlateCaption>;

export function loadCaptionOverrides(): CaptionOverrideMap {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object') {
      return parsed as CaptionOverrideMap;
    }
    return {};
  } catch {
    return {};
  }
}

export function saveCaptionOverride(
  itemId: string,
  title: string,
  caption: string
): CaptionOverrideMap {
  const current = loadCaptionOverrides();
  const cleanTitle = title.trim();
  const cleanCaption = caption.trim();

  if (!cleanTitle && !cleanCaption) {
    delete current[itemId];
  } else {
    current[itemId] = { title: cleanTitle, caption: cleanCaption };
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
  return current;
}

export function mergeGalleryWithOverrides(overrides: CaptionOverrideMap): GalleryItem[] {
  return GALLERY_ITEMS.map((item) => {
    const custom = overrides[item.id];
    if (!custom) return item;
    return {
      ...item,
      title: custom.title || undefined,
      caption: custom.caption || undefined,
    };
  });
}

export function getMergedGalleryItems(): GalleryItem[] {
  return mergeGalleryWithOverrides(loadCaptionOverrides());
}
