/**
 * converter.ts
 *
 * 簡繁中文轉換的核心邏輯。
 * 使用 @lazy-cjk/zh-convert 與 @lazy-cjk/jp-table-convert 作為轉換引擎。
 *
 * 安全模式 (safe)：使用保守的字元對應表，避免誤轉。
 * 不安全模式 (unsafe)：使用更完整的字元對應表，可能產生多義字轉換。
 */

import { cn2tw_min, tw2cn_min } from '@lazy-cjk/zh-convert/min';
import { cn2tw, tw2cn } from '@lazy-cjk/zh-convert';
import { jp2zhs, jp2zht, zh2jp } from '@lazy-cjk/jp-table-convert';

// ── 介面 ──────────────────────────────────────────────

export enum EnumConvertDirection {
	/** 字元簡轉繁 (safe) */
	SafeCharS2T = 'safe-char-s2t',
	/** 字元繁轉簡 (safe) */
	SafeCharT2S = 'safe-char-t2s',
	/** 日文 → 繁體中文 (safe) */
	SafeJp2Zht = 'safe-jp2zht',
	/** 日文 → 簡體中文 (safe) */
	SafeJp2Zhs = 'safe-jp2zhs',
	/** 中文 → 日文 (safe) */
	SafeZh2Jp = 'safe-zh2jp',
	/** 字元簡轉繁 (unsafe) — 更完整但可能誤轉 */
	UnsafeCharS2T = 'unsafe-char-s2t',
	/** 字元繁轉簡 (unsafe) — 更完整但可能誤轉 */
	UnsafeCharT2S = 'unsafe-char-t2s',
	/** 日文 → 繁體中文 (unsafe) */
	UnsafeJp2Zht = 'unsafe-jp2zht',
	/** 日文 → 簡體中文 (unsafe) */
	UnsafeJp2Zhs = 'unsafe-jp2zhs',
	/** 中文 → 日文 (unsafe) */
	UnsafeZh2Jp = 'unsafe-zh2jp',
	/** 詞組簡轉繁 */
	PhraseS2T = 'phrase-s2t',
	/** 詞組繁轉簡 */
	PhraseT2S = 'phrase-t2s',
}

// ── 轉換實作 ──────────────────────────────────────────

/**
 * 將輸入文字依指定方向進行簡繁轉換。
 *
 * @param text      - 來源文字
 * @param direction - 轉換方向
 * @returns 轉換後的文字
 */
export function convert(
	text: string,
	direction: EnumConvertDirection,
): string {
	switch (direction) {
		// ── Safe 模式：使用 min 版本（保守對應表）──
		case EnumConvertDirection.SafeCharS2T:
			return cn2tw_min(text);
		case EnumConvertDirection.SafeCharT2S:
			return tw2cn_min(text);
		case EnumConvertDirection.SafeJp2Zht:
			return jp2zht(text);
		case EnumConvertDirection.SafeJp2Zhs:
			return jp2zhs(text);
		case EnumConvertDirection.SafeZh2Jp:
			return zh2jp(text);

		// ── Unsafe 模式：使用完整對應表（多義字可能被轉換）──
		case EnumConvertDirection.UnsafeCharS2T:
			return cn2tw(text);
		case EnumConvertDirection.UnsafeCharT2S:
			return tw2cn(text);
		case EnumConvertDirection.UnsafeJp2Zht:
			return jp2zht(text, { safe: false });
		case EnumConvertDirection.UnsafeJp2Zhs:
			return jp2zhs(text, { safe: false });
		case EnumConvertDirection.UnsafeZh2Jp:
			return zh2jp(text, { safe: false });

		// ── 詞組級：目前仍為 dummy ──
		case EnumConvertDirection.PhraseS2T:
			return dummyPhraseS2T(text);
		case EnumConvertDirection.PhraseT2S:
			return dummyPhraseT2S(text);
	}
}

// ── 詞組級 Dummy 實作 ─────────────────────────────────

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
