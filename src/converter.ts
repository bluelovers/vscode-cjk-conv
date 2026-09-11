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
import {
	toFullWidth,
	toFullEnglish,
	toFullNumber,

	toHalfWidth,
	toHalfEnglish,
	toHalfNumber,
} from '@lazy-cjk/fullhalf';
import { zh2num, num2zh } from '@lazy-cjk/zh2num';
import { circle2num, roman2num, str2num } from 'normalize-num';
import { slugify, transliterate } from '@lazy-cjk/slugify';
import { hiraganize, katakanize, transcribeNumber } from '@lazy-cjk/japanese';

// ── 介面 ──────────────────────────────────────────────

export enum EnumConvertDirection {
	/** 字元簡轉繁 (safe) */
	cn2tw_min = 'safe-char-s2t',
	/** 字元繁轉簡 (safe) */
	tw2cn_min = 'safe-char-t2s',
	/** 日文 → 繁體中文 (safe) */
	jp2zht = 'safe-jp2zht',
	/** 日文 → 簡體中文 (safe) */
	jp2zhs = 'safe-jp2zhs',
	/** 中文 → 日文 (safe) */
	zh2jp = 'safe-zh2jp',
	/** 字元簡轉繁 (unsafe) — 更完整但可能誤轉 */
	cn2tw = 'unsafe-char-s2t',
	/** 字元繁轉簡 (unsafe) — 更完整但可能誤轉 */
	tw2cn = 'unsafe-char-t2s',
	/** 日文 → 繁體中文 (unsafe) */
	jp2zht_unsafe = 'unsafe-jp2zht',
	/** 日文 → 簡體中文 (unsafe) */
	jp2zhs_unsafe = 'unsafe-jp2zhs',
	/** 中文 → 日文 (unsafe) */
	zh2jp_unsafe = 'unsafe-zh2jp',
	/** 詞組簡轉繁 */
	PhraseS2T = 'phrase-s2t',
	/** 詞組繁轉簡 */
	PhraseT2S = 'phrase-t2s',
	/** 全形 → 半形 */
	toHalfWidth = 'toHalfWidth',
	/** 全形英文 → 半形英文 */
	toHalfEnglish = 'toHalfEnglish',
	/** 全形數字 → 半形數字 */
	toHalfNumber = 'toHalfNumber',
	/** 半形 → 全形 */
	toFullWidth = 'toFullWidth',
	/** 半形英文 → 全形英文 */
	toFullEnglish = 'toFullEnglish',
	/** 半形數字 → 全形數字 */
	toFullNumber = 'toFullNumber',
	/** 中文數字 → 阿拉伯數字 */
	zh2num = 'zh2num',
	/** 阿拉伯數字 → 中文數字 */
	num2zh = 'num2zh',
	/** 圈圈數字 → 阿拉伯數字 ①②③ → 123 */
	circle2num = 'circle2num',
	/** 羅馬數字 → 阿拉伯數字 ⅠⅡⅢ → 123 */
	roman2num = 'roman2num',
	/** 所有特殊數字 → 阿拉伯數字 (circle + roman) */
	str2num_all = 'str2num_all',
	/** 中文 → 拼音轉寫 */
	transliterate = 'transliterate',
	/** 中文 → URL slug */
	slugify = 'slugify',
	/** 片假名 → 平假名 */
	hiraganize = 'hiraganize',
	/** 平假名 → 片假名 */
	katakanize = 'katakanize',
	/** 日文數字 → 漢字表記 */
	transcribeNumber = 'transcribeNumber',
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
		case EnumConvertDirection.cn2tw_min:
			return cn2tw_min(text);
		case EnumConvertDirection.tw2cn_min:
			return tw2cn_min(text);
		case EnumConvertDirection.jp2zht:
			return jp2zht(text);
		case EnumConvertDirection.jp2zhs:
			return jp2zhs(text);
		case EnumConvertDirection.zh2jp:
			return zh2jp(text);

		// ── Unsafe 模式：使用完整對應表（多義字可能被轉換）──
		case EnumConvertDirection.cn2tw:
			return cn2tw(text);
		case EnumConvertDirection.tw2cn:
			return tw2cn(text);
		case EnumConvertDirection.jp2zht_unsafe:
			return jp2zht(text, { safe: false });
		case EnumConvertDirection.jp2zhs_unsafe:
			return jp2zhs(text, { safe: false });
		case EnumConvertDirection.zh2jp_unsafe:
			return zh2jp(text, { safe: false });

		// ── 詞組級：目前仍為 dummy ──
		case EnumConvertDirection.PhraseS2T:
			return dummyPhraseS2T(text);
		case EnumConvertDirection.PhraseT2S:
			return dummyPhraseT2S(text);

		// ── 全形半形轉換 ──
		case EnumConvertDirection.toHalfWidth:
			return toHalfWidth(text);
		case EnumConvertDirection.toHalfEnglish:
			return toHalfEnglish(text);
		case EnumConvertDirection.toHalfNumber:
			return toHalfNumber(text);
		case EnumConvertDirection.toFullWidth:
			return toFullWidth(text);
		case EnumConvertDirection.toFullEnglish:
			return toFullEnglish(text);
		case EnumConvertDirection.toFullNumber:
			return toFullNumber(text);

		// ── 中文數字轉換 ──
		case EnumConvertDirection.zh2num:
			return String(zh2num(text));
		case EnumConvertDirection.num2zh:
			return num2zh(text);

		// ── normalize-num：圈圈/羅馬數字轉換 ──
		case EnumConvertDirection.circle2num:
			return circle2num(text);
		case EnumConvertDirection.roman2num:
			return roman2num(text);
		case EnumConvertDirection.str2num_all:
			return str2num(text, { all: true });

		// ── slugify：中文轉拼音/slug ──
		case EnumConvertDirection.transliterate:
			return transliterate(text);
		case EnumConvertDirection.slugify:
			return slugify(text);

		// ── @lazy-cjk/japanese：假名/數字轉換 ──
		case EnumConvertDirection.hiraganize:
			return hiraganize(text);
		case EnumConvertDirection.katakanize:
			return katakanize(text);
		case EnumConvertDirection.transcribeNumber:
			return transcribeNumber(text);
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
