import {
  isOnlineVoice,
  selectPreferredVietnameseVoice,
  sortVietnameseVoices,
} from '../lib/tts';

function mockVoice(
  name: string,
  lang: string,
  localService = false
): SpeechSynthesisVoice {
  return {
    name,
    lang,
    localService,
    default: false,
    voiceURI: name,
  } as SpeechSynthesisVoice;
}

describe('Online Vietnamese TTS voice selector', () => {
  it('identifies online/natural cloud voices properly', () => {
    expect(
      isOnlineVoice(
        mockVoice('Microsoft HoaiMy Online (Natural) - Vietnamese (Vietnam)', 'vi-VN', false)
      )
    ).toBe(true);
    expect(
      isOnlineVoice(mockVoice('Google Tiếng Việt', 'vi-VN', false))
    ).toBe(true);
    expect(
      isOnlineVoice(mockVoice('Microsoft An - Vietnamese (Vietnam)', 'vi-VN', true))
    ).toBe(false);
  });

  it('prioritizes online Vietnamese voices ahead of local or non-Vietnamese voices', () => {
    const voices = [
      mockVoice('Microsoft David - English (United States)', 'en-US', true),
      mockVoice('Microsoft An - Vietnamese (Vietnam)', 'vi-VN', true),
      mockVoice('Google Tiếng Việt', 'vi-VN', false),
      mockVoice(
        'Microsoft HoaiMy Online (Natural) - Vietnamese (Vietnam)',
        'vi-VN',
        false
      ),
    ];

    const sorted = sortVietnameseVoices(voices);
    expect(sorted[0].name).toContain('HoaiMy Online');
    expect(sorted[1].name).toBe('Google Tiếng Việt');
    expect(sorted).toHaveLength(3);

    const best = selectPreferredVietnameseVoice(voices);
    expect(best?.name).toContain('HoaiMy Online');
  });

  it('returns null gracefully when no Vietnamese voice exists', () => {
    const voices = [
      mockVoice('Microsoft Zira - English (United States)', 'en-US', true),
    ];
    expect(sortVietnameseVoices(voices)).toEqual([]);
    expect(selectPreferredVietnameseVoice(voices)).toBeNull();
    expect(selectPreferredVietnameseVoice([])).toBeNull();
  });
});
