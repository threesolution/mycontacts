# mycontacts — 梁榮恩（William Leung）天藍色手機 NFC 數位名片

以 SurfCard 手機單欄數位名片為結構基準，打造專為 **NFC 感應卡** 與 **行動裝置** 優化的純靜態個人名片網站。零外部 CDN 依賴，支援一鍵匯入通訊錄（`.vcf`）、離線 QR Code、一鍵複製微信／LINE、繁簡切換與作品大圖檢視。

## 線上網址（GitHub Pages）

- 網址：`https://threesolution.github.io/mycontacts/`

## 如何修改個人資料與照片

只需要編輯 [`data/profile.js`](data/profile.js)：

- **更換個人大頭貼**：將照片放入 `assets/images/avatar.jpg`，並把 `meta.avatarUrl` 改為 `"assets/images/avatar.jpg"`。
- **更換頂部封面圖**：將圖片放入 `assets/images/cover.jpg`，並把 `meta.coverUrl` 改為 `"assets/images/cover.jpg"`。
- **補上電話號碼**：將 `contact.phone` 填入你的電話（例如 `"+853 6XXX XXXX"`），頁面會自動切換為「一鍵撥號」按鈕並寫入 `.vcf` 通訊錄檔。

## 如何把網址寫進實體 NFC 卡（NTAG215 / NTAG216）

1. 在手機下載免費 App **NFC Tools**（iOS / Android 皆支援）。
2. 打開 NFC Tools → 點選 **Write（寫入）** → **Add a record（新增記錄）** → 選擇 **URL / URI**。
3. 貼上你的名片網址：`https://threesolution.github.io/mycontacts/` → 點 **OK**。
4. 點選 **Write（寫入）**，將空白 NFC 卡貼近手機背面的 NFC 感應區（iPhone 在頂部相機旁，Android 多在背面中上方），聽到提示音即完成！
5. 測試：鎖定或解鎖手機直接輕碰 NFC 卡，即可一秒彈出你的天藍色數位名片。
