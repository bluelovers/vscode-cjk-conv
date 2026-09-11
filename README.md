# CJK Converter - 簡繁中文轉換

在 VS Code 編輯器中，將選取的中文文字在**簡體**與**繁體**之間快速互相轉換。

## 功能

| 命令 | 說明 |
|---|---|
| `CJK: 簡體 → 繁體` | 字元級：簡體中文 → 繁體中文 |
| `CJK: 繁體 → 簡體` | 字元級：繁體中文 → 簡體中文 |
| `CJK: 詞組簡轉繁` | 詞組級：簡體中文 → 繁體中文 |
| `CJK: 詞組繁轉簡` | 詞組級：繁體中文 → 簡體中文 |
| `CJK 簡繁轉換...` | 開啟 Quick Pick 選單選擇轉換方向 |

## 使用方式

### 右鍵選單

1. 在編輯器中**選取**要轉換的中文文字
2. **按右鍵** → 找到以 `CJK` 開頭的選項
3. 點選想要的轉換方向即可

### Quick Pick 選單

1. 選取文字後，按 `Ctrl+Shift+C`（Mac: `Cmd+Shift+C`）
2. 在彈出的選單中選擇轉換方向

### Command Palette

1. 開啟 Command Palette (`Ctrl+Shift+P`)
2. 輸入 `CJK` 尋找相關命令

## 設定

在 `settings.json` 中可設定預設轉換方向：

```json
{
  "vscode-cjk-conv.defaultDirection": "s2t"
}
```

| 選項 | 說明 |
|---|---|
| `s2t` | Quick Pick 選單預設選取「簡→繁」 |
| `t2s` | Quick Pick 選單預設選取「繁→簡」 |

## 開發

```bash
# 安裝依賴
pnpm install

# 編譯
pnpm run compile

# 啟動除錯 (F5)
# 在 VS Code 中按 F5 啟動 Extension Development Host
```

## 目前狀態

> ⚠️ 轉換邏輯目前為 **dummy 實作**，會在文字兩側加上標記以確認流程正確。
> 正式版將整合 `opencc` 或 `chinese-conv` 等函式庫實現真實轉換。
