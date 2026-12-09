# Listening Pro

ログイン不要・無料・回数制限なしで利用できる英語リスニング演習PWAです。GitHub Pagesで公開できます。

## 機能
- アカウント登録・ログイン・ID・クレジット不要
- アプリ内の利用回数制限なし
- N-Format / Base64の問題データ読み込み
- 選択問題・並べ替え問題、表・SVG図の表示
- 音声シーケンス再生、速度調整、採点、スクリプト復習
- 外部TTS API・有料API・サーバー不要。端末標準のSpeechSynthesisを使用
- Service Workerによるアプリ本体のオフライン対応
- iPhone Safariを含むモバイルブラウザー向けPWA

## スピーカーと性別指定
端末にインストールされた英語音声のうち、Enhanced / Premium / Siri / Naturalなどの名称を優先して割り当てます。音声の品質情報はブラウザーから統一形式で取得できないため、音声名・言語・ローカル音声かどうかを基準に優先順位を付けます。

話者IDがF / Female / Womanなど、またはM / Male / Manなどの場合は自動判定します。ただしA / B / Speaker 1などの中立IDは音声だけから性別を断定できません。確実に指定する場合は、従来の形式に4項目目を追加してください。

```text
#DIA:A|Hello. How are you?|こんにちは。元気ですか？|female
#DIA:B|I'm fine, thank you.|元気です。ありがとう。|male
```

従来の `#DIA:話者|英文|日本語訳` 形式もそのまま使えます。端末に指定性別の英語音声がない場合は、利用可能な別の英語音声にフォールバックします。

## PWAとして公開
GitHubの `Settings` → `Pages` で `Deploy from a branch`、`main`、`/ (root)` を選択してください。

公開URL: `https://<username>.github.io/Listening-Pro/`

iPhoneではSafariで公開URLを開き、共有メニューから「ホーム画面に追加」を選択します。

## ローカル実行
```bash
python3 -m http.server 8000
```
その後 `http://localhost:8000` を開きます。

## ディレクトリ
```text
Listening-Pro/
├── index.html
├── app.js
├── app.css
├── sw.js
├── manifest.webmanifest
└── assets/icons/
    ├── icon.svg
    └── apple-touch-icon.png
```

## 制約
「無制限」は本アプリ内にログイン・クレジット・回数制限を設けない意味です。GitHub Pagesの帯域・ブラウザー・端末ストレージ・OSの音声エンジン自体の制限は受けます。また、端末標準TTSの声・品質・性別の選択肢は端末ごとに異なります。
