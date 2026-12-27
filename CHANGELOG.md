# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.1.7](https://github.com/bluelovers/vscode-cjk-conv/compare/vscode-cjk-conv@0.1.4...vscode-cjk-conv@0.1.7) (2026-12-27)



### 🛠　Build System

* **deps:** 新增 ncu 指令以利管理依賴版本更新 ([1e3d5d2](https://github.com/bluelovers/vscode-cjk-conv/commit/1e3d5d2554305e44820f284f1eae82805b148fce))


### ♻️　Chores

* **config:** 更新指令群組排序權重 ([81411bf](https://github.com/bluelovers/vscode-cjk-conv/commit/81411bfd8b77392ddf4135b5ad57873ffebe5265))
* **deps:** 更新專案依賴套件版本 ([c4ca316](https://github.com/bluelovers/vscode-cjk-conv/commit/c4ca316f1c49ac4343ae413970072d1f941a11a3))


### 🔖　Miscellaneous

* . ([a0e156a](https://github.com/bluelovers/vscode-cjk-conv/commit/a0e156a2d5f79daa571dfb7c50e6e577ffb63d1b))



## [0.1.4](https://github.com/bluelovers/vscode-cjk-conv/compare/vscode-cjk-conv@0.1.3...vscode-cjk-conv@0.1.4) (2026-09-11)



### 📚　Documentation

* **readme:** 更新說明文件以反映完整功能與指令集 ([fa381db](https://github.com/bluelovers/vscode-cjk-conv/commit/fa381dbc5221dfe42a6e6d8c7684f1180937afd3))



## [0.1.3](https://github.com/bluelovers/vscode-cjk-conv/compare/vscode-cjk-conv@0.1.2...vscode-cjk-conv@0.1.3) (2026-09-11)



### ✨　Features

* **jp:** 新增日文假名轉換與數字轉漢字功能 ([a8a0f2e](https://github.com/bluelovers/vscode-cjk-conv/commit/a8a0f2e6d90c778ccf271c0f82101a9039567c83))
* **num:** 新增圈圈與羅馬數字轉換功能 ([155e8e5](https://github.com/bluelovers/vscode-cjk-conv/commit/155e8e5753b2cce3d48e090c0dea3afd763020da))
* **num:** 新增全形半形轉換與數字轉換功能 ([f16fc02](https://github.com/bluelovers/vscode-cjk-conv/commit/f16fc02046b7fee642e13c81f143c33f5124b600))
* **slugify:** 新增中文拼音與 Slugify 轉換功能 ([f4a10a5](https://github.com/bluelovers/vscode-cjk-conv/commit/f4a10a5c65b64dfa4b01c3512a2d624c63e20d05))


### 💎　Styles

* **ui:** 更新 Slugify 功能描述以涵蓋更多 CJK 字元 ([90de748](https://github.com/bluelovers/vscode-cjk-conv/commit/90de74876b23e694a6da184db16e67a8b6c7635b))
* **ui:** 優化指令選單顯示名稱 ([57003fc](https://github.com/bluelovers/vscode-cjk-conv/commit/57003fc5935ec0434a4c2ba5bfb87725fee9babe))



## 0.1.2 (2026-09-11)



### ✨　Features

* **converter:** 實作真實簡繁轉換引擎並新增安全/不安全模式 ([4ff1cb2](https://github.com/bluelovers/vscode-cjk-conv/commit/4ff1cb2b05775732ff5cfa055666ca612ad0e27c))
* **ui:** 新增日文與中文互轉功能及選單分類 ([2038050](https://github.com/bluelovers/vscode-cjk-conv/commit/2038050effd97bd381950ca162adb083ccf3a204))
* **ui:** 擴充快捷鍵支援範圍並優化轉換邏輯 ([bb64f8f](https://github.com/bluelovers/vscode-cjk-conv/commit/bb64f8f96b775cba873fafefe3570a4dad374921))


### 📦　Code Refactoring

* **config:** 更新指令命名空間與優化測試腳本 ([289b3fe](https://github.com/bluelovers/vscode-cjk-conv/commit/289b3fe7e19a65170cdb8da76c69a71bbd38d759))
* **core:** 統一轉換指令與列舉值的命名規範 ([587f8c3](https://github.com/bluelovers/vscode-cjk-conv/commit/587f8c306f46936e6e4c53ac9ba234e9ac2527f6))
* **core:** 重構轉換方向枚舉與介面命名規範 ([717f8a5](https://github.com/bluelovers/vscode-cjk-conv/commit/717f8a52f5fdad4de161086873b68792478db342))
* **ui:** 重構選單結構與指令命名以實作編號排序 ([68abad2](https://github.com/bluelovers/vscode-cjk-conv/commit/68abad2493c0778ff4fc8307f976fdd5f3eaeeb6))


### 🛠　Build System

* **config:** 更新專案配置與授權資訊 ([ee39a20](https://github.com/bluelovers/vscode-cjk-conv/commit/ee39a20f5167739a21246147b5ec3dc8fbdc18ec))
* **deps:** 更新版本號並完善專案元數據資訊 ([2dde7cb](https://github.com/bluelovers/vscode-cjk-conv/commit/2dde7cbb584890aa0a6df8577d8d28d7eab5921c))
* **deps:** 新增轉換相關依賴並建立測試工具鏈 ([59722f3](https://github.com/bluelovers/vscode-cjk-conv/commit/59722f3bc3d2ffa5245e3032f11ef54fc03acb1c))


### ♻️　Chores

* **config:** 優化 VS Code 選單群組排序與命名規範 ([2791b40](https://github.com/bluelovers/vscode-cjk-conv/commit/2791b407ccf0b503d8f4649ccdb99b08100d3077))
* **ui:** 新增圖示資源並完善 package.json 配置 ([938c024](https://github.com/bluelovers/vscode-cjk-conv/commit/938c024ca58c42ee86be87037a4f6ae14779338b))


### 🔖　Miscellaneous

* **ui:** 初始化 CJK Converter 擴展專案 ([1d8e0a1](https://github.com/bluelovers/vscode-cjk-conv/commit/1d8e0a1c609c1f94fc40adccfbca0fe81f6ab90f))
