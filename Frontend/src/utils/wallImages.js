/**
 * Wall photos shared by the hero slideshow (Hero1) and the gallery (Hero5).
 *
 * These are web-sized copies (src/assets/optimized) of the full-resolution
 * originals in src/assets. Import the optimized copies, not the originals:
 * the originals are up to 9216x6144 and several MB each.
 */
import L1 from '../assets/optimized/WallLandscape-1.webp'
import L2 from '../assets/optimized/WallLandscape-2.webp'
import L3 from '../assets/optimized/WallLandscape-3.webp'
import L4 from '../assets/optimized/WallLandscape-4.webp'
import L9 from '../assets/optimized/WallLandscape-9.webp'
import L14 from '../assets/optimized/WallLandscape-14.webp'
import L15 from '../assets/optimized/WallLandscape-15.webp'
import S1 from '../assets/optimized/WallLandscape-1-sm.webp'
import S2 from '../assets/optimized/WallLandscape-2-sm.webp'
import S3 from '../assets/optimized/WallLandscape-3-sm.webp'
import S4 from '../assets/optimized/WallLandscape-4-sm.webp'
import S9 from '../assets/optimized/WallLandscape-9-sm.webp'
import S14 from '../assets/optimized/WallLandscape-14-sm.webp'
import S15 from '../assets/optimized/WallLandscape-15-sm.webp'

// Keep this query in sync with the image preloads in index.html
const isSmallScreen = window.matchMedia('(max-width: 640px)').matches

export const WallLandscape1 = isSmallScreen ? S1 : L1
export const WallLandscape2 = isSmallScreen ? S2 : L2
export const WallLandscape3 = isSmallScreen ? S3 : L3
export const WallLandscape4 = isSmallScreen ? S4 : L4
export const WallLandscape9 = isSmallScreen ? S9 : L9
export const WallLandscape14 = isSmallScreen ? S14 : L14
export const WallLandscape15 = isSmallScreen ? S15 : L15
