import { jp2zhs, jp2zht, zh2jp } from '@lazy-cjk/jp-table-convert';
import { cn2tw_min, tw2cn_min } from '@lazy-cjk/zh-convert/min';
import { cn2tw, tw2cn } from '@lazy-cjk/zh-convert';
import { print_diff } from './log';

export function _convAll(word: string) {

	print_diff('cn2tw', cn2tw(word), word);
	print_diff('tw2cn', tw2cn(word), word);

	print_diff('cn2tw false', cn2tw(word, {
		safe: false,
	}), word);
	print_diff('tw2cn false', tw2cn(word, {
		safe: false,
	}), word);

	print_diff('cn2tw_min', cn2tw_min(word), word);
	print_diff('tw2cn_min', tw2cn_min(word), word);

	print_diff('cn2tw_min false', cn2tw_min(word, {
		safe: false,
	}), word);
	print_diff('tw2cn_min false', tw2cn_min(word, {
		safe: false,
	}), word);

	print_diff('jp2zht', jp2zht(word), word);
	print_diff('jp2zhs', jp2zhs(word), word);
	print_diff('zh2jp', zh2jp(word), word);

	print_diff('jp2zht false', jp2zht(word, {
		safe: false,
	}), word);
	print_diff('jp2zhs false', jp2zhs(word, {
		safe: false,
	}), word);
	print_diff('zh2jp false', zh2jp(word, {
		safe: false,
	}), word);

}

