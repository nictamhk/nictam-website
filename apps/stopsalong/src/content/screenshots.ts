import type { ImageMetadata } from 'astro';

const files = import.meta.glob<ImageMetadata>('../assets/screenshots/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

export function screenshot(name: string): ImageMetadata | undefined {
  return Object.entries(files).find(([path]) => path.split('/').pop()?.split('.')[0] === name)?.[1];
}
