import { _convAll } from "./lib/conv";
import { slugify, transliterate } from '@lazy-cjk/slugify';
import { _pinyin } from "./scripts/pinyin";
import { hiraganize, katakanize, transcribeNumber } from '@lazy-cjk/japanese';
import { circle2num, roman2num, str2num } from 'normalize-num';
import { zh2num, num2zh } from '@lazy-cjk/zh2num';

let word = `不支援 𠮷𠬠𡬶𫗭𣛙𢎐 ...這類字🍔\t🍕\t🍖\t🍗\t🍘\t🍙\t🍚\t🍛[Pixiv] Judo ユフォリア (5026941)(呉マサヒロ)] 高飛車な生徒会長をアプリで従順調教 ☆﹐﹑veevee˚ㆍ ㅔㅣ ㅑㅣㅗ므ㅛㅕㅇㅁ ㅇㅜㅇ ㅏㅏ Whiskers ˶˃ᆺ˂˶`;

_convAll('余干几餘幹幾');

_pinyin('你好世界');
_pinyin('안녕하십니까');

// _convAll(word);
_pinyin(word);

// ── japanese ──
console.log('--- japanese ---');
console.log('hiraganize カタカナ:', hiraganize('カタカナ'));
console.log('katakanize ひらがな:', katakanize('ひらがな'));
console.log('transcribeNumber 123:', transcribeNumber(123));
console.log('transcribeNumber 2025:', transcribeNumber(2025));

// ── normalize-num ──
console.log('--- normalize-num ---');
console.log('circle2num ①②③:', circle2num('①②③'));
console.log('roman2num ⅠⅡⅢ:', roman2num('ⅠⅡⅢ'));
console.log('str2num all ①Ⅱ③:', str2num('①Ⅱ③', { all: true }));

// ── zh2num ──
console.log('--- zh2num ---');
console.log('zh2num 千百十七:', zh2num('千百十七'));
console.log('num2zh 1117:', num2zh(1117));
