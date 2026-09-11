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
		direction: EnumConvertDirection.SafeCharS2T,
	},
	{
		label: "$(text-size) 繁體 → 簡體",
		description: "安全模式：保守字元對應，避免誤轉",
		direction: EnumConvertDirection.SafeCharT2S,
	},
	// ── JP Safe ──
	{
		label: "$(text-size) 日文 → 繁體中文",
		description: "安全模式：日文漢字轉繁體",
		direction: EnumConvertDirection.SafeJp2Zht,
	},
	{
		label: "$(text-size) 日文 → 簡體中文",
		description: "安全模式：日文漢字轉簡體",
		direction: EnumConvertDirection.SafeJp2Zhs,
	},
	{
		label: "$(text-size) 中文 → 日文",
		description: "安全模式：中文漢字轉日文",
		direction: EnumConvertDirection.SafeZh2Jp,
	},
	// ── CJK Unsafe ──
	{
		label: "$(warning) 簡體 → 繁體 (unsafe)",
		description: "不安全模式：完整對應表，多義字可能被轉換",
		direction: EnumConvertDirection.UnsafeCharS2T,
	},
	{
		label: "$(warning) 繁體 → 簡體 (unsafe)",
		description: "不安全模式：完整對應表，多義字可能被轉換",
		direction: EnumConvertDirection.UnsafeCharT2S,
	},
	// ── JP Unsafe ──
	{
		label: "$(warning) 日文 → 繁體中文 (unsafe)",
		description: "不安全模式：完整對應表，多義字可能被轉換",
		direction: EnumConvertDirection.UnsafeJp2Zht,
	},
	{
		label: "$(warning) 日文 → 簡體中文 (unsafe)",
		description: "不安全模式：完整對應表，多義字可能被轉換",
		direction: EnumConvertDirection.UnsafeJp2Zhs,
	},
	{
		label: "$(warning) 中文 → 日文 (unsafe)",
		description: "不安全模式：完整對應表，多義字可能被轉換",
		direction: EnumConvertDirection.UnsafeZh2Jp,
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
];

const DIRECTION_LABEL: Record<EnumConvertDirection, string> = {
	[EnumConvertDirection.SafeCharS2T]: "簡→繁",
	[EnumConvertDirection.SafeCharT2S]: "繁→簡",
	[EnumConvertDirection.SafeJp2Zht]: "日→繁",
	[EnumConvertDirection.SafeJp2Zhs]: "日→簡",
	[EnumConvertDirection.SafeZh2Jp]: "中→日",
	[EnumConvertDirection.UnsafeCharS2T]: "簡→繁(unsafe)",
	[EnumConvertDirection.UnsafeCharT2S]: "繁→簡(unsafe)",
	[EnumConvertDirection.UnsafeJp2Zht]: "日→繁(unsafe)",
	[EnumConvertDirection.UnsafeJp2Zhs]: "日→簡(unsafe)",
	[EnumConvertDirection.UnsafeZh2Jp]: "中→日(unsafe)",
	[EnumConvertDirection.PhraseS2T]: "詞簡→繁",
	[EnumConvertDirection.PhraseT2S]: "詞繁→簡",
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
	const safeS2tCmd = vscode.commands.registerCommand("vscode-cjk-conv.safeS2t", () =>
		executeConversion(EnumConvertDirection.SafeCharS2T),
	);
	const safeT2sCmd = vscode.commands.registerCommand("vscode-cjk-conv.safeT2s", () =>
		executeConversion(EnumConvertDirection.SafeCharT2S),
	);
	const safeJp2ZhtCmd = vscode.commands.registerCommand("vscode-cjk-conv.safeJp2Zht", () =>
		executeConversion(EnumConvertDirection.SafeJp2Zht),
	);
	const safeJp2ZhsCmd = vscode.commands.registerCommand("vscode-cjk-conv.safeJp2Zhs", () =>
		executeConversion(EnumConvertDirection.SafeJp2Zhs),
	);
	const safeZh2JpCmd = vscode.commands.registerCommand("vscode-cjk-conv.safeZh2Jp", () =>
		executeConversion(EnumConvertDirection.SafeZh2Jp),
	);
	const unsafeS2tCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.unsafeS2t",
		() => executeConversion(EnumConvertDirection.UnsafeCharS2T),
	);
	const unsafeT2sCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.unsafeT2s",
		() => executeConversion(EnumConvertDirection.UnsafeCharT2S),
	);
	const unsafeJp2ZhtCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.unsafeJp2Zht",
		() => executeConversion(EnumConvertDirection.UnsafeJp2Zht),
	);
	const unsafeJp2ZhsCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.unsafeJp2Zhs",
		() => executeConversion(EnumConvertDirection.UnsafeJp2Zhs),
	);
	const unsafeZh2JpCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.unsafeZh2Jp",
		() => executeConversion(EnumConvertDirection.UnsafeZh2Jp),
	);
	const s2tPhraseCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.s2tPhrase",
		() => executeConversion(EnumConvertDirection.PhraseS2T),
	);
	const t2sPhraseCmd = vscode.commands.registerCommand(
		"vscode-cjk-conv.t2sPhrase",
		() => executeConversion(EnumConvertDirection.PhraseT2S),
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
	);
}

export function deactivate(): void {
	// 清理資源（目前無需額外清理）
}
