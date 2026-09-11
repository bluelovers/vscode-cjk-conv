import { _convAll } from "./lib/conv";
import { slugify, transliterate } from '@lazy-cjk/slugify';

_convAll('余干几餘幹幾');

console.log(transliterate('你好世界'));
console.log(slugify('你好世界'));
