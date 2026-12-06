# 月渡川花火大会

**[今すぐブラウザーで花火大会を観る](https://raclie.com/works/hanabi/)** — ダウンロードは不要です。会場を開き、「おまかせで開演」を選んでください。

この花火プレイヤーは、[個別の許可なしで自分の作品に組み込み、公開・配布できます](#利用条件)。[組み込み例](examples/embed.html) · [使った作品を紹介する](https://github.com/raclie/tsukiwatari-hanabi/issues/1) · [改善を提案する](https://github.com/raclie/tsukiwatari-hanabi/issues/new?template=improvement.yml)

## ダウンロードした配布版を手元で動かす

**HTMLを直接開かず、ローカルサーバーから開いてください。** ファイルをダブルクリックすると、設定の保存や組み込み例が正しく動かないことがあります。ダウンロードして展開したフォルダーで次のコマンドを実行します。Python 3 はローカル配信用です。プレイヤー自体には、パッケージのインストールもビルドも不要です。

~~~sh
python -m http.server 8000 --bind 127.0.0.1
~~~

[手元のプレイヤーを開く](http://127.0.0.1:8000/works/hanabi/)と、タイトル画面から次のように進めます。

| したいこと | 最初に押すボタン |
| --- | --- |
| そのまま五幕を観る | おまかせで観る |
| 自分で一幕を選ぶ | 一幕だけ選ぶ |

WebGL2 が使えない場合は自動で軽量版のタイトル画面に移ります。そこから「軽量版で観る」を押すと開演します。本編が動く端末でも、設定から軽量版に切り替えられます。

**軽量版を選ぶ場合：** [手元で2D版を開く](http://127.0.0.1:8000/works/hanabi/classic.html)と、自動で上がる花火を眺めたり、空をタップして一発足したりできます。五幕の番組表・試演・録画は本編の機能で、軽量版にはありません。「軽量版で観る」はタップでもキーボードでも押せます。開演後の音・全画面はボタンまたは S・F で切り替えます（全画面は対応環境のみ）。

どちらの版にも花火の閃光があります。軽量版では、端末の「動きを減らす」設定に合わせて画面の揺れを止めます。花火の光や動きそのものを消す設定ではありません。

## 自分のページに置く

組み込みの最小例は [examples/embed.html](examples/embed.html) です。ローカルサーバーの [組み込み例](http://127.0.0.1:8000/examples/embed.html) を開くと、花火がページの中で動きます。番組表・音・開演の操作はプレイヤー内に任せ、親ページが花火の内部関数を呼ぶ必要はありません。

~~~html
<iframe src="./works/hanabi/index.html" title="月渡川花火大会"
        width="960" height="540" allow="fullscreen" allowfullscreen></iframe>
~~~

`src` はホスト側のページから見た相対パスです。持ち出す単位は **[works/hanabi/](works/hanabi/) フォルダーごと**。本体は [index.html](works/hanabi/index.html)、WebGL2 非対応時の切替先は [classic.html](works/hanabi/classic.html)、番組表で選べる見本映像は [samples/](works/hanabi/samples/) にあります。HTML だけをコピーすると見本映像は再生できません。GitHub のファイル表示用 URL は配信用 URL ではありません。

組み込み先で本編の描画を開始できない場合は、同じ枠の中で軽量版に切り替わります。番組表・試演・録画は使えません（試演だけが失敗した場合は、番組表に戻れます）。上演途中で描画が中断されたときは、表示される案内から本編を読み込み直すか軽量版を選んでください。途中の場面からの再開はできません。

### 物語の場面だけ、背景を変える

通常の鑑賞画面は今の月渡川です。ストーリーモードなど、別の時代を見せたい場面の iframe だけに `background=1970s` を付けてください。高層住宅が並ぶ現代の対岸が、低い屋根の商店街、町工場、銭湯の煙突と暖色の街明かりに替わります。架空の町の演出で、特定の実在都市の復元ではありません。打ち上げる花火や番組は別に選べます。

~~~html
<iframe src="./works/hanabi/index.html?background=1970s" title="1970年代の月渡川"
        width="960" height="540" allow="fullscreen" allowfullscreen></iframe>
~~~

組み込み時の背景指定は `background` です。指定を外すか `background=modern` にすると現代に戻ります。不明な名前も現代に戻り、他のページには保存されません。WebGL2が使えず軽量版へ切り替わる場合も、選んだ背景を引き継ぎます。[背景の組み込み例](examples/backgrounds.html) は一つの画面で両方を試せます。切り替えると上演は最初からです。

**自分の作品用の街を登録するには：** 手元にコピーしたプレイヤーの `index.html` と `classic.html` の `</head>` の前に、次の設定を追加します（親ページではなく iframe の中です）。`?background=port-town` でこの街を選べます。画像や外部スクリプトの読み込みは不要です。

~~~html
<script type="application/json" id="hanabi-backgrounds">
{"port-town":{"layout":"market","streetlight":"teal","seed":42}}
</script>
~~~

`layout` は `city`（現代市街）か `market`（低層の商店街）、`streetlight` は `teal`（青緑）か `amber`（暖色）。`seed` は3Dの建物配置を固定する任意の整数（0〜4294967295）で、花火の乱数とは別です。2Dの軽量版では街を簡略化して描きます。この設定は河畔の街並みを着せ替えるためのもので、任意の背景画像の読み込みや、川幅・打ち上げ位置の変更は行いません。

## 活用例 01：花火を物語とゲームに使う

[月渡川花火大会 Story](https://github.com/raclie/tsukiwatari-hanabi-story) は、ロリポップ！のコンテストに向けて、花火大会の仕組みを借りて作られた別の作品です。物語とミニゲームは Story 側、花火の描画と大会の進行はこちら側が担います。Story は使う版を固定しており、このリポジトリの更新で応募作品が自動的に変わることはありません。

## 使う版を固定する

取り込む版は、公開コミットのURL、または `git rev-parse HEAD` で得た番号で控えます。[player.json](player.json) の `sourceCommit` は非公開の開発版を指す識別子で、公開コミットの番号とは異なります。

背景などを変更する**前に**、ダウンロードしたフォルダーで `node tools/verify.mjs` を実行してください。各配布ファイルのサイズと SHA-256 を照合します。自分で編集した後に不一致が出るのは正常です。手を加えていない配布版を別に残せば、元の状態を検証できます。Node.js はこの検査を使うときだけ必要です。

検査ツールは Node.js 24 で動作確認しています。別の場所に展開した配布版を調べる場合は、`node tools/verify.mjs "配布フォルダーのパス"` と指定できます。不一致があると、対象ファイルと理由（不足、サイズ、SHA-256）が一覧で表示されます。

鑑賞中や組み込み時に動作不良があれば、[不具合を報告する](https://github.com/raclie/tsukiwatari-hanabi/issues/new?template=bug.yml)からお知らせください。演出の提案はこれまでどおり改善要望へどうぞ。

## 利用条件

利用条件の全文は [LICENSE](LICENSE) にも収録しています。

このリポジトリの花火プレイヤーを、ご自身の作品に組み込んで公開・配布できます。組み込みに必要なコピーや変更を含め、個別の許可申請は不要です。

**どの作品にこの花火を使っていただいたのか、[GitHubの作品紹介欄](https://github.com/raclie/tsukiwatari-hanabi/issues/1)にひと言コメントを残していただけるとうれしいです。** 作品名だけでも、公開先のリンクだけでも歓迎します。ご紹介は任意で、利用の条件ではありません。

「こんな演出がほしい」「ここが使いにくかった」などのご意見は、[改善要望フォーム](https://github.com/raclie/tsukiwatari-hanabi/issues/new?template=improvement.yml)へどうぞ。

© 2026 RACLIE AI WORKS
