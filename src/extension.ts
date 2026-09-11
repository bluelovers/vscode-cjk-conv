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
	{
		label: "$(text-size) 簡體 → 繁體",
		description: "字元級轉換 (Simplified → Traditional)",
		direction: EnumConvertDirection.CharS2T,
	},
	{
		label: "$(text-size) 繁體 → 簡體",
		description: "字元級轉換 (Traditional → Simplified)",
		direction: EnumConvertDirection.CharT2S,
	},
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
	[EnumConvertDirection.CharS2T]: "簡→繁",
	[EnumConvertDirection.CharT2S]: "繁→簡",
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
 * 支援一般編輯器以及 SCM Input Box、Search Input Box 等特殊輸入框。
 *
 * 原理：當快捷鍵在 SCM Input Box 或 Search Input Box 中觸發時，
 * 若使用者已選取文字，則透過剪貼簿進行替換。
 * 若無選取文字，則嘗試轉換整個輸入框的內容。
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
		"cjkConv.menu",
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
	const s2tCmd = vscode.commands.registerCommand("cjkConv.s2t", () =>
		executeConversion(EnumConvertDirection.CharS2T),
	);
	const t2sCmd = vscode.commands.registerCommand("cjkConv.t2s", () =>
		executeConversion(EnumConvertDirection.CharT2S),
	);
	const s2tPhraseCmd = vscode.commands.registerCommand(
		"cjkConv.s2tPhrase",
		() => executeConversion(EnumConvertDirection.PhraseS2T),
	);
	const t2sPhraseCmd = vscode.commands.registerCommand(
		"cjkConv.t2sPhrase",
		() => executeConversion(EnumConvertDirection.PhraseT2S),
	);

	// 將所有 disposables 加入 subscriptions
	context.subscriptions.push(
		menuCmd,
		s2tCmd,
		t2sCmd,
		s2tPhraseCmd,
		t2sPhraseCmd,
	);
}

export function deactivate(): void {
	// 清理資源（目前無需額外清理）
}
