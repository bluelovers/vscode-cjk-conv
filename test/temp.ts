import { _convAll } from "./lib/conv";
import { slugify, transliterate } from '@lazy-cjk/slugify';
import { _pinyin } from "./scripts/pinyin";

let word = `不支援 𠮷𠬠𡬶𫗭𣛙𢎐 ...這類字🍔\t🍕\t🍖\t🍗\t🍘\t🍙\t🍚\t🍛[Pixiv] Judo ユフォリア (5026941)(呉マサヒロ)] 高飛車な生徒会長をアプリで従順調教 ☆﹐﹑veevee˚ㆍ ㅔㅣ ㅑㅣㅗ므ㅛㅕㅇㅁ ㅇㅜㅇ ㅏㅏ Whiskers ˶˃ᆺ˂˶`;

_convAll('余干几餘幹幾');

_pinyin('你好世界');
_pinyin('안녕하십니까');

// _convAll(word);
_pinyin(word);
