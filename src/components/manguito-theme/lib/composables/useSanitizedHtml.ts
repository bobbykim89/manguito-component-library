import { computed, toValue, type ComputedRef, type MaybeRefOrGetter } from 'vue'
import { sanitizeHtml, type SanitizeProfile } from '../util/sanitizeHtml'

export function useSanitizedHtml(
  source: MaybeRefOrGetter<string | null | undefined>,
  profile: SanitizeProfile = 'inline',
): ComputedRef<string> {
  return computed(() => sanitizeHtml(toValue(source), profile))
}
