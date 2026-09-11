/**
 * extension.ts
 *
 * VS Code 擴展主入口。
 * 註冊所有命令、右鍵選單與 Quick Pick 選單。
 *
 * 支援場景：
 *   - 編輯器：選取文字後按右鍵或快捷鍵
 *   - SCM Input Box (git commit message)：選取文字後按快捷鍵
 *   - Search Input Box：選取文字後按快捷鍵
 */

import * as vscode from "vscode";
import { convert, EnumConvertDirection } from "./converter";

// ── Quick Pick 選項 ──────────────────────────────────

interface ICJKQuickPickItem extends vscode.QuickPickItem {
	direction: EnumConvertDirection;
}

const QUICK_PICK_ITEMS: ICJKQuickPickItem[] = [
	// ── CJK Safe ──
	{
		label: "$(text-size) 簡體 → 繁體",
		description: "安全模式：保守字元對應，避免誤轉",
		direction: EnumConvertDirection.cn2tw_min,
	},
	{
		label: "$(text-size) 繁體 → 簡體",
		description: "安全模式：保守字元對應，避免誤轉",
		direction: EnumConvertDirection.tw2cn_min,
	},
	// ── JP Safe ──
	{
		label: "$(text-size) 日文 → 繁體中文",
		description: "安全模式：日文漢字轉繁體",
		direction: EnumConvertDirection.jp2zht,
	},
	{
		label: "$(text-size) 日文 → 簡體中文",
		description: "安全模式：日文漢字轉簡體",
		direction: EnumConvertDirection.jp2zhs,
	},
	{
		label: "$(text-size) 中文 → 日文",
		description: "安全模式：中文漢字轉日文",
		direction: EnumConvertDirection.zh2jp,
	},
	// ── CJK Unsafe ──
	{
		label: "$(warning) 簡體 → 繁體 (unsafe)",
		description: "不安全模式：完整對應表，多義字可能被轉換",
		direction: EnumConvertDirection.cn2tw,
	},
	{
		label: "$(warning) 繁體 → 簡體 (unsafe)",
		description: "不安全模式：完整對應表，多義字可能被轉換",
		direction: EnumConvertDirection.tw2cn,
	},
	// ── JP Unsafe ──
	{
		label: "$(warning) 日文 → 繁體中文 (unsafe)",
		description: "不安全模式：完整對應表，多義字可能被轉換",
		direction: EnumConvertDirection.jp2zht_unsafe,
	},
	{
		label: "$(warning) 日文 → 簡體中文 (unsafe)",
		description: "不安全模式：完整對應表，多義字可能被轉換",
		direction: EnumConvertDirection.jp2zhs_unsafe,
	},
	{
		label: "$(warning) 中文 → 日文 (unsafe)",
		description: "不安全模式：完整對應表，多義字可能被轉換",
		direction: EnumConvertDirection.zh2jp_unsafe,
	},
	// ── Phrase ──
	{
		label: "$(book) 詞組簡轉繁",
		description: "詞組級轉換 (Phrase S→T)",
		direction: EnumConvertDirection.PhraseS2T,
	},
	{
		label: "$(book) 詞組繁轉簡",
		description: "詞組級轉換 (Phrase T→S)",
		direction: EnumConvertDirection.PhraseT2S,
	},
	// ── Full/Half Width ──
	{
		label: "$(symbol-number) 半形 → 全形",
		description: "全形半形轉換：所有半形字元轉全形",
		direction: EnumConvertDirection.toFullWidth,
	},
	{
		label: "$(symbol-number) 半形英文 → 全形英文",
		description: "全形半形轉換：半形英文字母轉全形",
		direction: EnumConvertDirection.toFullEnglish,
	},
	{
		label: "$(symbol-number) 半形數字 → 全形數字",
		description: "全形半形轉換：半形數字轉全形",
		direction: EnumConvertDirection.toFullNumber,
	},
	{
		label: "$(symbol-number) 全形 → 半形",
		description: "全形半形轉換：所有全形字元轉半形",
		direction: EnumConvertDirection.toHalfWidth,
	},
	{
		label: "$(symbol-number) 全形英文 → 半形英文",
		description: "全形半形轉換：全形英文字母轉半形",
		direction: EnumConvertDirection.toHalfEnglish,
	},
	{
		label: "$(symbol-number) 全形數字 → 半形數字",
		description: "全形半形轉換：全形數字轉半形",
		direction: EnumConvertDirection.toHalfNumber,
	},
	// ── Chinese Number ──
	{
		label: "$(list-ordered) 中文數字 → 阿拉伯數字",
		description: "將中文數字字串轉為阿拉伯數字",
		direction: EnumConvertDirection.zh2num,
	},
	{
		label: "$(list-ordered) 阿拉伯數字 → 中文數字",
		description: "將數字轉為中文數字字串",
		direction: EnumConvertDirection.num2zh,
	},
	// ── Normalize Num ──
	{
		label: "$(number) 圈圈數字 → 阿拉伯數字",
		description: "①②③ → 123",
		direction: EnumConvertDirection.circle2num,
	},
	{
		label: "$(number) 羅馬數字 → 阿拉伯數字",
		description: "ⅠⅡⅢ → 123",
		direction: EnumConvertDirection.roman2num,
	},
	{
		label: "$(number) 所有特殊數字 → 阿拉伯數字",
		description: "圈圈 + 羅馬數字混合轉換",
		direction: EnumConvertDirection.str2num_all,
	},
	// ── Slugify ──
	{
		label: "$(symbol-letter) CJK → 連續拼音",
		description: "中文/日文/韓文 → 連續拼音",
		direction: EnumConvertDirection.transliterate,
	},
	{
		label: "$(symbol-letter) CJK → 分詞拼音",
		description: "中文/日文/韓文 → 分詞拼音",
		direction: EnumConvertDirection.slugify,
	},
	// ── Japanese ──
	{
		label: "$(symbol-letter) 片假名 → 平假名",
		description: "カタカナ → ひらがな",
		direction: EnumConvertDirection.hiraganize,
	},
	{
		label: "$(symbol-letter) 平假名 → 片假名",
		description: "ひらがな → カタカナ",
		direction: EnumConvertDirection.katakanize,
	},
	{
		label: "$(symbol-number) 日文數字 → 漢字表記",
		description: "123 → 百二十三",
		direction: EnumConvertDirection.transcribeNumber,
	},
];

const DIRECTION_LABEL: Record<EnumConvertDirection, string> = {
	[EnumConvertDirection.cn2tw_min]: "簡→繁",
	[EnumConvertDirection.tw2cn_min]: "繁→簡",
	[EnumConvertDirection.jp2zht]: "日→繁",
	[EnumConvertDirection.jp2zhs]: "日→簡",
	[EnumConvertDirection.zh2jp]: "中→日",
	[EnumConvertDirection.cn2tw]: "簡→繁(unsafe)",
	[EnumConvertDirection.tw2cn]: "繁→簡(unsafe)",
	[EnumConvertDirection.jp2zht_unsafe]: "日→繁(unsafe)",
	[EnumConvertDirection.jp2zhs_unsafe]: "日→簡(unsafe)",
	[EnumConvertDirection.zh2jp_unsafe]: "中→日(unsafe)",
	[EnumConvertDirection.PhraseS2T]: "詞簡→繁",
	[EnumConvertDirection.PhraseT2S]: "詞繁→簡",
	[EnumConvertDirection.toFullWidth]: "半→全",
	[EnumConvertDirection.toFullEnglish]: "半英→全英",
	[EnumConvertDirection.toFullNumber]: "半數→全數",
	[EnumConvertDirection.toHalfWidth]: "全→半",
	[EnumConvertDirection.toHalfEnglish]: "全英→半英",
	[EnumConvertDirection.toHalfNumber]: "全數→半數",
	[EnumConvertDirection.zh2num]: "中數→123",
	[EnumConvertDirection.num2zh]: "123→中數",
	[EnumConvertDirection.circle2num]: "圈數→123",
	[EnumConvertDirection.roman2num]: "羅馬→123",
	[EnumConvertDirection.str2num_all]: "特殊→123",
	[EnumConvertDirection.transliterate]: "CJK→連續拼音",
	[EnumConvertDirection.slugify]: "CJK→分詞拼音",
	[EnumConvertDirection.hiraganize]: "片→平",
	[EnumConvertDirection.katakanize]: "平→片",
	[EnumConvertDirection.transcribeNumber]: "日數→漢字",
};

// ── 輔助函式 ─────────────────────────────────────────

/**
 * 取得目前編輯器選取的文字；若無選取則回傳 undefined。
 */
function getSelectedText(editor: vscode.TextEditor): string | undefined {
	const selection = editor.selection;
	if (selection.isEmpty) {
		return undefined;
	}
	return editor.document.getText(selection);
}

/**
 * 執行轉換：讀取選取文字 → 轉換 → 寫回編輯器。
 */
async function executeConversion(
	direction: EnumConvertDirection,
): Promise<void> {
	const editor = vscode.window.activeTextEditor;

	// ── 場景 A：一般編輯器有選取文字 ──
	if (editor && !editor.selection.isEmpty) {
		const text = getSelectedText(editor);
		if (text === undefined) {
			return;
		}

		const converted = convert(text, direction);

		await editor.edit(
			(editBuilder) => {
				editBuilder.replace(editor.selection, converted);
			},
			{ undoStopBefore: true, undoStopAfter: true },
		);

		vscode.window.setStatusBarMessage(
			`CJK Converter: ${DIRECTION_LABEL[direction]} 完成 ✓`,
			3000,
		);
		return;
	}

	// ── 場景 B：SCM Input Box / Search Input Box ──
	// VS Code 不提供直接讀寫 SCM/Search input box 的 API。
	// 當快捷鍵在這些輸入框中觸發時，提供使用者操作指引。
	vscode.window.showInformationMessage(
		`CJK Converter: 在此輸入框中，請先選取文字 → Ctrl+X 剪下 → 再執行轉換命令 → Ctrl+V 貼上`,
	);
}

// ── 擴展生命週期 ─────────────────────────────────────

export function activate(context: vscode.ExtensionContext): void {
	// 1) Quick Pick 選單命令
	const menuCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.900_quickpick",
		async () => {
			const editor = vscode.window.activeTextEditor;
			if (!editor || editor.selection.isEmpty) {
				vscode.window.showWarningMessage(
					"CJK Converter: 請先選取要轉換的文字",
				);
				return;
			}

			const picked = await vscode.window.showQuickPick<ICJKQuickPickItem>(
				QUICK_PICK_ITEMS,
				{
					placeHolder: "選擇簡繁轉換方向",
					matchOnDescription: true,
				},
			);

			if (picked) {
				await executeConversion(picked.direction);
			}
		},
	);

	// 2) 直接轉換命令（右鍵選單 + keyboard shortcut）
	const safeS2tCmd = vscode.commands.registerCommand("vscode-cjk-conv.cn2tw_min", () =>
		executeConversion(EnumConvertDirection.cn2tw_min),
	);
	const safeT2sCmd = vscode.commands.registerCommand("vscode-cjk-conv.tw2cn_min", () =>
		executeConversion(EnumConvertDirection.tw2cn_min),
	);
	const safeJp2ZhtCmd = vscode.commands.registerCommand("vscode-cjk-conv.jp2zht", () =>
		executeConversion(EnumConvertDirection.jp2zht),
	);
	const safeJp2ZhsCmd = vscode.commands.registerCommand("vscode-cjk-conv.jp2zhs", () =>
		executeConversion(EnumConvertDirection.jp2zhs),
	);
	const safeZh2JpCmd = vscode.commands.registerCommand("vscode-cjk-conv.zh2jp", () =>
		executeConversion(EnumConvertDirection.zh2jp),
	);
	const unsafeS2tCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.cn2tw",
		() => executeConversion(EnumConvertDirection.cn2tw),
	);
	const unsafeT2sCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.tw2cn",
		() => executeConversion(EnumConvertDirection.tw2cn),
	);
	const unsafeJp2ZhtCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.jp2zht_unsafe",
		() => executeConversion(EnumConvertDirection.jp2zht_unsafe),
	);
	const unsafeJp2ZhsCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.jp2zhs_unsafe",
		() => executeConversion(EnumConvertDirection.jp2zhs_unsafe),
	);
	const unsafeZh2JpCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.zh2jp_unsafe",
		() => executeConversion(EnumConvertDirection.zh2jp_unsafe),
	);
	const s2tPhraseCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.s2tPhrase",
		() => executeConversion(EnumConvertDirection.PhraseS2T),
	);
	const t2sPhraseCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.t2sPhrase",
		() => executeConversion(EnumConvertDirection.PhraseT2S),
	);
	const toFullWidthCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.toFullWidth",
		() => executeConversion(EnumConvertDirection.toFullWidth),
	);
	const toFullEnglishCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.toFullEnglish",
		() => executeConversion(EnumConvertDirection.toFullEnglish),
	);
	const toFullNumberCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.toFullNumber",
		() => executeConversion(EnumConvertDirection.toFullNumber),
	);
	const toHalfWidthCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.toHalfWidth",
		() => executeConversion(EnumConvertDirection.toHalfWidth),
	);
	const toHalfEnglishCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.toHalfEnglish",
		() => executeConversion(EnumConvertDirection.toHalfEnglish),
	);
	const toHalfNumberCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.toHalfNumber",
		() => executeConversion(EnumConvertDirection.toHalfNumber),
	);
	const zh2numCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.zh2num",
		() => executeConversion(EnumConvertDirection.zh2num),
	);
	const num2zhCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.num2zh",
		() => executeConversion(EnumConvertDirection.num2zh),
	);
	const circle2numCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.circle2num",
		() => executeConversion(EnumConvertDirection.circle2num),
	);
	const roman2numCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.roman2num",
		() => executeConversion(EnumConvertDirection.roman2num),
	);
	const str2numAllCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.str2num_all",
		() => executeConversion(EnumConvertDirection.str2num_all),
	);
	const transliterateCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.transliterate",
		() => executeConversion(EnumConvertDirection.transliterate),
	);
	const slugifyCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.slugify",
		() => executeConversion(EnumConvertDirection.slugify),
	);
	const hiraganizeCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.hiraganize",
		() => executeConversion(EnumConvertDirection.hiraganize),
	);
	const katakanizeCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.katakanize",
		() => executeConversion(EnumConvertDirection.katakanize),
	);
	const transcribeNumberCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.transcribeNumber",
		() => executeConversion(EnumConvertDirection.transcribeNumber),
	);

	// 將所有 disposables 加入 subscriptions
	context.subscriptions.push(
		menuCmd,
		safeS2tCmd,
		safeT2sCmd,
		safeJp2ZhtCmd,
		safeJp2ZhsCmd,
		safeZh2JpCmd,
		unsafeS2tCmd,
		unsafeT2sCmd,
		unsafeJp2ZhtCmd,
		unsafeJp2ZhsCmd,
		unsafeZh2JpCmd,
		s2tPhraseCmd,
		t2sPhraseCmd,
		toFullWidthCmd,
		toFullEnglishCmd,
		toFullNumberCmd,
		toHalfWidthCmd,
		toHalfEnglishCmd,
		toHalfNumberCmd,
		zh2numCmd,
		num2zhCmd,
		circle2numCmd,
		roman2numCmd,
		str2numAllCmd,
		transliterateCmd,
		slugifyCmd,
		hiraganizeCmd,
		katakanizeCmd,
		transcribeNumberCmd,
	);
}

export function deactivate(): void {
	// 清理資源（目前無需額外清理）
}
