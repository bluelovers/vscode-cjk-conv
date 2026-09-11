#!/usr/bin/env node
import { _convAll } from "../lib/conv";

const word = process.argv[2];

if (!word)
{
	console.error('Usage: tsx test/scripts/conv.ts <word>');
	process.exit(1);
}

_convAll(word);
