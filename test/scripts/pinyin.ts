import { slugify, transliterate } from '@lazy-cjk/slugify';

export function _pinyin(word: string) {
	console.log(`transliterate`, transliterate(word));
	console.log(`slugify`, slugify(word));
}
