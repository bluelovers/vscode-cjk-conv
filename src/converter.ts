/**
 * converter.ts
 *
 * 簡繁中文轉換的核心邏輯（目前為 dummy 實作）。
 * 未來可替換為 opencc、chinese-conv 等真實轉換庫。
 */

// ── 介面 ──────────────────────────────────────────────

export enum EnumConvertDirection {
	/** 字元簡轉繁 */
	CharS2T = "char-s2t",
	/** 字元繁轉簡 */
	CharT2S = "char-t2s",
	/** 詞組簡轉繁 */
	PhraseS2T = "phrase-s2t",
	/** 詞組繁轉簡 */
	PhraseT2S = "phrase-t2s",
}

// ── Dummy 轉換函式 ────────────────────────────────────

/**
 * 將輸入文字依指定方向進行簡繁轉換。
 *
 * @param text     - 來源文字
 * @param direction - 轉換方向
 * @returns 轉換後的文字
 */
export function convert(text: string, direction: EnumConvertDirection): string {
	switch (direction) {
		case EnumConvertDirection.CharS2T:
			return dummyS2T(text);
		case EnumConvertDirection.CharT2S:
			return dummyT2S(text);
		case EnumConvertDirection.PhraseS2T:
			return dummyPhraseS2T(text);
		case EnumConvertDirection.PhraseT2S:
			return dummyPhraseT2S(text);
	}
}

// ── Dummy 實作 ────────────────────────────────────────

/**
 * 簡體 → 繁體（字元級）Dummy
 * 為了能視覺上確認轉換有生效，此 dummy 會在文字兩側加上標記。
 * 正式實作時替換為真實的字對應表或使用 opencc 即可。
 */
function dummyS2T(text: string): string {
	return `【繁】${text}【繁】`;
}

/**
 * 繁體 → 簡體（字元級）Dummy
 */
function dummyT2S(text: string): string {
	return `【简】${text}【简】`;
}

/**
 * 簡體 → 繁體（詞組級）Dummy
 */
function dummyPhraseS2T(text: string): string {
	return `【詞繁】${text}【詞繁】`;
}

/**
 * 繁體 → 簡體（詞組級）Dummy
 */
function dummyPhraseT2S(text: string): string {
	return `【詞简】${text}【詞简】`;
}
