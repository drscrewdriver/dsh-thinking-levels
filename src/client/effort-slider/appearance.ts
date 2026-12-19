/**
 * Read the three-axis slider appearance out of a `tlScope` config snapshot.
 * Thin client-side alias over the shared pure `normalizeAppearance`: every
 * axis validates independently, missing/unknown values fall back to defaults.
 */
import { normalizeAppearance, type SliderAppearance } from '../../slider-appearance.ts'

export function sliderAppearanceOf(snapshotValue: unknown): SliderAppearance {
  return normalizeAppearance(snapshotValue)
}
