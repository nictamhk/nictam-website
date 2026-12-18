import type { ImageMetadata } from 'astro';
import onboarding from '../assets/screenshots/brand-onboarding.webp';
import heroJournal from '../assets/screenshots/hero-journal.webp';
import heroHome from '../assets/screenshots/hero-home.webp';

const files = import.meta.glob<ImageMetadata>('../assets/screenshots/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

// Exclude the 124 px iOS status strip in these captures before adding the frame.
const statusBarCrops: Record<string, number> = { library: 124, 'road-trip': 124, journal: 124 };
export const onboardingScreen = { image: onboarding, cropTop: 124 };
export const journalPreview = { image: heroJournal, cropTop: 124 };
export const homePreview = { image: heroHome, cropTop: 124 };

export function screenshot(name: string) {
  const image = Object.entries(files).find(([path]) => path.split('/').pop()?.split('.')[0] === name)?.[1];
  return image && { image, cropTop: statusBarCrops[name] ?? 0 };
}
