/**
 * Identifies cloud/online natural neural voices (Edge Online, Google Chrome voices, etc.).
 */
export function isOnlineVoice(voice: SpeechSynthesisVoice): boolean {
  const name = voice.name.toLowerCase();
  return (
    !voice.localService ||
    name.includes('online') ||
    name.includes('natural') ||
    name.includes('google')
  );
}

function scoreVietnameseVoice(voice: SpeechSynthesisVoice): number {
  const lang = voice.lang.toLowerCase();
  if (!lang.startsWith('vi')) return -1;

  let score = 10;
  const name = voice.name.toLowerCase();
  if (isOnlineVoice(voice)) score += 50;
  if (name.includes('natural')) score += 20;
  if (name.includes('hoaimy') || name.includes('namminh')) score += 15;
  if (name.includes('google')) score += 10;
  if (lang === 'vi-vn') score += 5;
  return score;
}

/**
 * Returns Vietnamese voices sorted from highest-quality online voice to local fallback.
 */
export function sortVietnameseVoices(
  voices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice[] {
  return voices
    .filter((voice) => voice.lang.toLowerCase().startsWith('vi'))
    .sort((a, b) => scoreVietnameseVoice(b) - scoreVietnameseVoice(a));
}

/**
 * Selects the best available Vietnamese voice, prioritizing online neural voices.
 */
export function selectPreferredVietnameseVoice(
  voices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice | null {
  const sorted = sortVietnameseVoices(voices);
  return sorted[0] ?? null;
}
