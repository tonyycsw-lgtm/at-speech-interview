# audio/ 音頻檔案說明

本目錄存放 41 段英文示範 MP3，由 Edge TTS **`en-GB-SoniaNeural`** 合成（英式英語女聲，語速 `-20%`）。
播放器優先播本地 MP3；檔案缺失或載入失敗時自動退回瀏覽器 TTS，並在按鈕旁顯示 `TTS` 標籤。

## 命名規則

```
<key>_Sonia.mp3

P02_EN_01_Sonia.mp3      P.02 英文第 1 段，Sonia 語音
P02_EN_02_Sonia.mp3
BEEP.mp3                 計時歸零 / 答題提示音（可選，目前未提供）
```

- 音頻僅英語；`_ZH_` 中文段落與 `QUIZ_` 聽音辨字題不生成播放按鈕，亦不合成 MP3。
- 序號兩位數，逐段遞增，與該頁出現順序一致。

## 自行錄製：中文／粵語段（人聲）

中文與粵語段不經 TTS，改由老師自行錄音，檔名固定為 `<key>.mp3`（**沒有** `_Sonia` 後綴），放在本目錄即可自動生效：

| 檔名 | 頁面 | 內容 |
|---|---|---|
| `P18_ZH_01.mp3` | P.18 現代文閱讀理解 | 我愛樹（節錄 賀秋寧）— ✅ 已加入（MiniMax，90.4 秒） |
| `P19_ZH_01.mp3` | P.19 朗讀技巧 1 | 蝴蝶蛹（眼神接觸示範）— ✅ 已加入（MiniMax 重錄版，59.7 秒） |
| `P20_CANTO_01.mp3` | P.20 正粵音 I–VI | 唔／gong／gw／ng-n／n-／l-n 對照 |
| `P21_CANTO_01.mp3` | P.21 正粵音 VII–IX | k-h／k-kw／入聲 -k -t 對照 |
| `P21_ZH_01.mp3` | P.21 試讀 | 吳先生係我既好朋友…… |
| `P22_ZH_01.mp3` | P.22 語氣停頓 | 敬重權威由家庭開始…… |
| `P22_ZH_02.mp3` | P.22 感情停連 | 地球正在發燒…… |
| `P22_EN_02.mp3` | P.22 英文詩朗讀 | Poem 1 — MiniMax「Female Actor」音色（30.4 秒） |
| `P22_EN_03.mp3` | P.22 英文詩朗讀 | Poem 1 — MiniMax「Graceful Lady」音色（36.3 秒） |

- 檔案不存在時按鈕會轉灰，滑鼠停留可看到「尚未加入錄音檔：audio/<key>.mp3」，不會退回機械中文 TTS。
- 建議規格：MP3、單聲道、44.1 kHz、128 kbps 以下；一段一檔，方便逐段點播。

## 重新合成

改過課文後，在專案根目錄依序執行（edge-tts 裝在 `.venv/`）：

```powershell
node _build\dump_audio_map.js      # 抽出 key 與朗讀文本 → _build/audio_map.json
node _build\update_manifest.js     # 同步 manifest 到 _build/d1.js
python _build\build.py             # 重建 js/data.js
.\.venv\Scripts\python.exe _build\gen_edge_tts.py          # 全部重製
.\.venv\Scripts\python.exe _build\gen_edge_tts.py --only P02_EN_01   # 單段重製
```

## 音訊規格

- 格式：MP3，單聲道；課室擴音足夠且檔案小。
- 語速：`-20%`（約每分鐘 130–150 字），保留書面標記的停頓。
- 每段單獨成檔（一句到三句，長示範段落另成一檔），方便逐句點播與學生跟讀。
