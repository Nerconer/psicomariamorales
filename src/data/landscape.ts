import { getImage } from 'astro:assets';
import hills from '../assets/watercolor/hills.webp';

// Both headers stretch the same landscape along the bottom of their container.
const [small, large] = await Promise.all(
  [760, hills.width].map((width) => getImage({ src: hills, width, format: 'avif', quality: 62 })),
);

export const landscape = {
  '--hills-small': `url("${small.src}")`,
  '--hills-large': `url("${large.src}")`,
};
