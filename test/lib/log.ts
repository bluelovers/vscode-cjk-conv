import { array_unique } from 'array-hyper-unique';
import { UString } from 'uni-string';
import { console } from 'debug-color2';
import NodeUtil from 'util';

export function _table_each(word: string, fn: (char: string) => string[])
{
	return array_unique(UString.split(word, '')
		.reduce(function (a, b)
		{
			a.push(...fn(b));

			return a;
		}, [] as string[]))
}

export function _table_each2(word: string, fn: (char: string) => string[])
{
	return UString.split(word, '')
		.reduce(function (a, b)
		{
			a.push(fn(b));

			return a;
		}, [] as string[][])
}

export function print_diff(label: unknown | unknown[], new_text: string, src_text: string)
{
	print_log(label, diff_log(src_text, new_text));
}

export function print_obj(label: unknown | unknown[], args: unknown)
{
	let inspect = NodeUtil.inspect(args, console.inspectOptions);

	if (Array.isArray(label))
	{
		console.log(...label);
	}
	else if (typeof label === 'string')
	{
		console.log(label.replace(/\n$/, ''));
	}
	else
	{
		console.log(label);
	}

	console.log(inspect);
}

export function print_log(label: unknown | unknown[], ...args: unknown[])
{
	if (Array.isArray(label))
	{
		console.log(...label, ...args);
	}
	else
	{
		console.log(label, ...args);
	}
}

export function diff_log(src_text: string, new_text: string): string
{
	let src_arr = UString.split(src_text, '');
	let new_arr = UString.split(new_text, '');

	let diff_arr = new_arr.reduce(function (a, s, i)
	{
		if (src_arr[i] != s)
		{
			let color = 'green';
			// @ts-ignore
			let t = console[color].chalk(s);
			a.push(t);
		}
		else
		{
			a.push(s);
		}

		return a
	}, [] as string[]);

	/*
	let diff = jsdiff.diffChars(src_text, new_text);

	let diff_arr = diff
		.reduce(function (a, part)
		{
			if (part.added)
			{
				let color = part.added ? 'green' :
					part.removed ? 'red' : 'grey';

				let t = console[color].chalk(part.value);
				a.push(t);
			}
			else if (!part.removed)
			{
				a.push(part.value);
			}

			return a;
		}, [])
	;
	*/

	return diff_arr.join('');
}
