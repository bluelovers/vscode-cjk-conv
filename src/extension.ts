/**
 * extension.ts
 *
 * VS Code 擴展主入口。
 * 註冊所有命令、右鍵選單與 Quick Pick 選單。
 */

import * as vscode from "vscode";
import { convert, ConvertDirection } from "./converter";

// ── Quick Pick 選項 ──────────────────────────────────

interface CJKQuickPickItem extends vscode.QuickPickItem {
	direction: ConvertDirection;
}

const QUICK_PICK_ITEMS: CJKQuickPickItem[] = [
	{
		label: "$(text-size) 簡體 → 繁體",
		description: "字元級轉換 (Simplified → Traditional)",
		direction: ConvertDirection.CharS2T,
	},
	{
		label: "$(text-size) 繁體 → 簡體",
		description: "字元級轉換 (Traditional → Simplified)",
		direction: ConvertDirection.CharT2S,
	},
	{
		label: "$(book) 詞組簡轉繁",
		description: "詞組級轉換 (Phrase S→T)",
		direction: ConvertDirection.PhraseS2T,
	},
	{
		label: "$(book) 詞組繁轉簡",
		description: "詞組級轉換 (Phrase T→S)",
		direction: ConvertDirection.PhraseT2S,
	},
];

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
	direction: ConvertDirection,
): Promise<void> {
	const editor = vscode.window.activeTextEditor;
	if (!editor) {
		vscode.window.showWarningMessage("CJK Converter: 沒有開啟的編輯器");
		return;
	}

	const text = getSelectedText(editor);
	if (text === undefined) {
		vscode.window.showWarningMessage(
			"CJK Converter: 請先在編輯器中選取要轉換的文字",
		);
		return;
	}

	const converted = convert(text, direction);

	// 以單個編輯操作寫回，支援 Undo
	await editor.edit(
		(editBuilder) => {
			editBuilder.replace(editor.selection, converted);
		},
		{ undoStopBefore: true, undoStopAfter: true },
	);

	// 在狀態列簡短提示
	const directionLabel = {
		[ConvertDirection.CharS2T]: "簡→繁",
		[ConvertDirection.CharT2S]: "繁→簡",
		[ConvertDirection.PhraseS2T]: "詞簡→繁",
		[ConvertDirection.PhraseT2S]: "詞繁→簡",
	};

	vscode.window.setStatusBarMessage(
		`CJK Converter: ${directionLabel[direction]} 完成 ✓`,
		3000,
	);
}

// ── 擴展生命週期 ─────────────────────────────────────

export function activate(context: vscode.ExtensionContext): void {
	// 1) Quick Pick 選單命令（可由右鍵選單或快捷鍵觸發）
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

			const picked = await vscode.window.showQuickPick<CJKQuickPickItem>(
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

	// 2) 右鍵選單直接命令（不需要再經過 Quick Pick）
	const s2tCmd = vscode.commands.registerCommand("cjkConv.s2t", () =>
		executeConversion(ConvertDirection.CharS2T),
	);
	const t2sCmd = vscode.commands.registerCommand("cjkConv.t2s", () =>
		executeConversion(ConvertDirection.CharT2S),
	);
	const s2tPhraseCmd = vscode.commands.registerCommand(
		"cjkConv.s2tPhrase",
		() => executeConversion(ConvertDirection.PhraseS2T),
	);
	const t2sPhraseCmd = vscode.commands.registerCommand(
		"cjkConv.t2sPhrase",
		() => executeConversion(ConvertDirection.PhraseT2S),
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
