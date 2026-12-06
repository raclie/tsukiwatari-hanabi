# 月渡川花火大会 | Tsukiwatari River Fireworks Festival

Webサイトやゲームに無料で組み込める、日本の花火素材です。動画やGIFではなく、ブラウザーがその場で花火を描くWebGL2プレイヤーです。川面に映る五幕の大会をそのまま載せることも、自分のページのボタンで菊や柳を一発だけ打ち上げることもできます。

A free Japanese fireworks player for websites and games. Embed a five-act riverside festival, or launch a single firework over your own page. [English quick start](#english-quick-start)

**[今すぐブラウザーで花火大会を観る](https://raclie.com/works/hanabi/)** — ダウンロードは不要です。会場を開き、「おまかせで観る」を選んでください。

商用・非商用とも個別の許可申請は不要です。**商用利用にはクレジット表記が必要です。** [利用条件と表記例](#利用条件) · [組み込み例](examples/embed.html) · [使った作品を紹介する](https://github.com/raclie/tsukiwatari-hanabi/issues/1) · [改善を提案する](https://github.com/raclie/tsukiwatari-hanabi/issues/new?template=improvement.yml)

## English quick start

- **Watch:** [Open the live fireworks festival](https://raclie.com/works/hanabi/) and choose **おまかせで観る** (“Watch the show”). To customize one act instead, choose **一幕だけ選ぶ**. The player controls are in Japanese.
- **Try it locally:** Download or clone this repository. From its root, run `python -m http.server 8000 --bind 127.0.0.1`, then [open the player](http://127.0.0.1:8000/works/hanabi/). No npm install or build step is needed.
- **Embed the festival:** Host the entire [player folder](works/hanabi/) on your server and use the [iframe example](examples/embed.html). Link to the official demo to share it; do not use the demo URL as your iframe source.
- **Add a fireworks effect to a game or page:** [Run the interactive recipes locally](http://127.0.0.1:8000/examples/recipes.html) to launch a single shell or a short sequence over your own background. The JavaScript control API requires WebGL2; the standalone festival also has a lightweight 2D version.
- **Reuse:** Free for commercial and non-commercial use under the [terms of use](LICENSE). For commercial use, credit the player where your audience can see it, for example in your credits, About screen, or on the distribution page: “Fireworks powered by Tsukiwatari River Fireworks Festival (RACLIE AI WORKS).” [Telling us about your project on GitHub](https://github.com/raclie/tsukiwatari-hanabi/issues/1) is optional and does not replace that credit.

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

上演中、右上の「設定」が見えないときも、その場所をタップすると設定パネルが開き、音量などを変えられます。パネルの外をタップするか、Esc キーを押すと閉じます。

**第三景だけ、川にナイアガラの幕をかけてみる。** 「一幕だけ選ぶ」から第三景を開き、「ナイアガラ滝と柳」を選びます。「無音で試演」でひと幕を観て、「番組表に戻る」で同じ場所に戻れます。気に入ったら「五幕の番組で開演」へ。ほかの四景を選び直す必要はありません。

試演だけでは番組は変わりません。「この幕の変更を取り消す」で元の選択に戻せます。開演前に変更を残したまま番組表を閉じたときは、同じページの「編集を続ける」から下書きに戻れます。上演中に設定から番組表を開いた場合は、「次の周に予約する」を押すまで次の番組は変わりません。

WebGL2 が使えない場合は自動で軽量版のタイトル画面に移ります。そこから「軽量版で観る」を押すと開演します。本編が動く端末でも、設定から軽量版に切り替えられます。

**軽量版を選ぶ場合：** [手元で2D版を開く](http://127.0.0.1:8000/works/hanabi/classic.html)と、自動で上がる花火を眺めたり、空をタップして一発足したりできます。五幕の番組表・試演・録画は本編の機能で、軽量版にはありません。「軽量版で観る」はタップでもキーボードでも押せます。開演後の音・全画面はボタンまたは S・F で切り替えます（全画面は対応環境のみ）。

どちらの版にも花火の閃光があります。軽量版では、端末の「動きを減らす」設定に合わせて画面の揺れを止めます。花火の光や動きそのものを消す設定ではありません。

## 自分のページに置く

**大会を丸ごと置くか、自分のボタンで一発だけ上げるか**を選べます。後者を試すには、上の手順でサーバーを起動し、[組み込みレシピを実行](http://127.0.0.1:8000/examples/recipes.html)します。自分のページの文字に花火を重ね、一発の打ち上げ、三発のミニ番組、残りの取り消しを同じ画面で試せます。コピー用のHTMLは実行画面の「持ち帰るには」にあります。[GitHubでレシピのソースを読む](examples/recipes.html)こともできます。

組み込みの最小例は [examples/embed.html](examples/embed.html) です。ローカルサーバーの [組み込み例](http://127.0.0.1:8000/examples/embed.html) を開くと、花火がページの中で動きます。番組表・音・開演の操作はプレイヤー内に任せ、親ページが花火の内部関数を呼ぶ必要はありません。

大会を紹介するだけなら、[公式サイト](https://raclie.com/works/hanabi/) に普通のリンクを張れます。自分のページに埋め込むときは、公式サイトのURLを枠の `src` にせず、このリポジトリから取得したプレイヤーを自分のサーバーに置いてください。配布版に公式サイト用の埋め込み制限は含まれません。

自分のページで花火を見せたい場所（`body` の中）に、次の例を貼ります。幅は親ページに合わせて縮みます。

~~~html
<iframe src="./works/hanabi/index.html" title="月渡川花火大会"
        width="960" height="540" allow="fullscreen" allowfullscreen
        style="display:block;width:100%;max-width:960px;height:min(72vh,540px);height:min(72svh,540px);border:0"></iframe>
<a href="./works/hanabi/index.html">プレイヤーだけを開く</a>
~~~

`src` と、その下のリンクの `href` は、どちらもホスト側のページから見た相対パスです。持ち出す単位は **[works/hanabi/](works/hanabi/) フォルダーごと**。本体は [index.html](works/hanabi/index.html)、WebGL2 非対応時の切替先は [classic.html](works/hanabi/classic.html)、番組表で選べる見本映像は [samples/](works/hanabi/samples/) にあります。HTML だけをコピーすると見本映像は再生できません。GitHub のファイル表示用 URL は配信用 URL ではありません。

組み込み先で本編の描画を開始できない場合は、同じ枠の中で軽量版に切り替わります。番組表・試演・録画は使えません（試演だけが失敗した場合は、番組表に戻れます）。上演途中で描画が中断されたときは、表示される案内から本編を読み込み直すか軽量版を選んでください。途中の場面からの再開はできません。

貼ったページをスマホ幅（例：360px）で開き、本編の「一幕だけ選ぶ」で番組表を開き、「閉じる」で戻るまで横スクロールせずに操作できるか確かめてください。枠が狭いときは、貼り付けたページの枠の下にあるリンクで同じタブにプレイヤーだけを表示できます。端末の全画面表示とは別の操作です。

### 物語の場面だけ、背景を変える

親ページの背景をそのまま見せたい場合は、操作APIの `background: 'transparent'`（既定）で花火の光だけを重ねます。街・水面・反射・煙の背景層は表示しません。自分のボタンで月渡川の街に花火を上げる場合は、後述の `mountHanabi` の第2引数で街を選びます。次は、大会を丸ごと置く枠で背景を指定する方法です。

通常の鑑賞画面は今の月渡川です。ストーリーモードなど、別の時代を見せたい場面では、枠の `src` と直リンクの `href` の両方に `background=1970s` を付けてください。高層住宅が並ぶ現代の対岸が、低い屋根の商店街、町工場、銭湯の煙突と暖色の街明かりに替わります。架空の町の演出で、特定の実在都市の復元ではありません。打ち上げる花火や番組は別に選べます。

~~~html
<iframe src="./works/hanabi/index.html?background=1970s" title="1970年代の月渡川"
        width="960" height="540" allow="fullscreen" allowfullscreen
        style="display:block;width:100%;max-width:960px;height:min(72vh,540px);height:min(72svh,540px);border:0"></iframe>
<a href="./works/hanabi/index.html?background=1970s">1970年代の街並みでプレイヤーだけを開く</a>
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

### 組み込み済みの作品を更新するとき

1. 今使っている版は上書きせず、新しい公開コミットのZIPを別のフォルダーに展開します。旧版と新版の **公開コミットのURL** を組み込み先の記録に残してください。GitHub の `compare/旧コミット...新コミット` では、本体だけでなく説明や見本の差分も確認できます。
2. 新版のフォルダーで `node tools/verify.mjs --receipt` を実行します。未改変の旧版があれば同じように検査し、それぞれの出力を配布フォルダーの外に保存します。結果には検査日時、件数、`player.json` のハッシュが入ります。一覧内のファイルに手を加えると不一致になります。READMEや組み込み先独自のファイルは検査の対象外です。ZIPでは `localCheckoutCommit` は `null` です。ダウンロード元の公開コミットを控えてください。この公開リポジトリを `origin` にした作業コピーで一覧が `HEAD` と一致するときは、手元のコミット番号が入ります。検査中にGitHubへの照会はしません。
3. 組み込み先のテストページで、枠と直リンクを両方とも新版に向けます。本編では第三景の「ナイアガラ滝と柳」を選んで無音で試演し、番組表へ戻ります。「五幕の番組で開演」を押し、その番組で開演することを確かめます。軽量版は `classic.html` を直接開き、「軽量版で観る」で花火が始まるか確かめます。背景を指定した作品は、枠と直リンクで同じ街並みになることも確認してください。
4. 問題がなければ、作品側の枠と直リンクもそろえて新版に向けます。切り替え後に不具合が出たら、両方を旧版に戻し、旧版の再生と背景を確かめてください。これで戻るのはプレイヤーのファイルです。ブラウザーに保存された利用者の設定までは巻き戻りません。

鑑賞中や組み込み時に動作不良があれば、[不具合を報告する](https://github.com/raclie/tsukiwatari-hanabi/issues/new?template=bug.yml)からお知らせください。分かる場合は使った公開コミットのURLを添えてください。演出の提案はこれまでどおり改善要望へどうぞ。

## 親ページから一発・短い番組を指定する

同梱の [hanabi-player.js](examples/hanabi-player.js) はブラウザー用のESモジュールです。npmのインストール、ビルド、本体へのスクリプト注入は不要です。`mountHanabi` に**高さを指定した要素**を渡すと、その中に無音のプレイヤーを置きます。ホストの文字の上に重ねる配置も[レシピのHTML](examples/recipes.html)で確認できます。

~~~js
import {mountHanabi} from './examples/hanabi-player.js';
const show = mountHanabi(document.querySelector('#sky'));
await show.ready; // 読み込みとWebGL2の初期化を待つ
await show.launch({type:'peony', go:5, x:.35});
~~~

別のボタンで短い番組を始めるなら、次のように打ち上げ順を渡します。`at` は番組開始からの秒数で、開花ではなく**打ち上げ**の時刻です。

~~~js
await show.playProgram([
  {at:0, type:'chrysanthemum', go:5, x:.3},
  {at:2, type:'ring', go:6, x:.7},
  {at:4, type:'kamuro', go:8, x:.5}
]);
~~~

| 指定 | v1で使える値 |
| --- | --- |
| 玉種 `type` | 菊 `chrysanthemum`、芯なし牡丹 `peony`、冠菊 `kamuro`、輪 `ring`、土星 `saturn`、柳 `willow` |
| 号数 `go` | 3・4・5・6・7・8・10 |
| 狙う横位置 `x` | 左から0.1〜0.9。省略すると中央。開花点を画素単位で固定するものではありません。 |
| 短い番組 | 1〜16発。0〜30秒の時刻を昇順で指定し、間隔は0.25秒以上。 |

返事は**予約の受付**を示し、開花や上演終了を知らせるものではありません。まだ予約が残っている間や直前の受付から0.25秒未満は `busy`、入力が上の条件から外れると `invalid-cue` でPromiseが失敗します。`await show.stop()` は未発射分だけを取り消します。ページから演出を外すときは `show.destroy()` を呼んで枠ごと片づけてください。

街並みも描くには作成時に `{background:'modern'}` または `{background:'1970s'}` を渡します。プレイヤーを別の場所に置く場合は `{src:'https://自分の配信先/works/hanabi/index.html'}` を指定します。親子ともHTTP(S)で配信し、配信先がその親ページへの埋め込みを許している必要があります。モジュールは `embed=1` と親のオリジンを設定し、指定した枠とのみ `postMessage` で通信します。GitHubのファイル表示URLには向けないでください。

操作APIはWebGL2本編向けです。使えない環境で不透明な軽量版へ勝手に切り替えることはありません。`show.ready` の失敗時はボタンを無効にして通常の鑑賞リンクを案内してください。五幕の番組表をそのまま使いたい方は、上の鑑賞用iframeをお使いください。

## 利用条件

この花火プレイヤーは商用・非商用とも無料で、自作に組み込んで公開・配布できます。組み込みに必要なコピーや変更に個別の許可は要りません。[利用条件の全文（日・英）](LICENSE)

**商用で使う場合**は、作品のクレジット、About画面、配布ページなど、利用者が見られる場所に、このプレイヤーを使っていることを明記してください。非商用の場合、この表記は任意です。

表記例：花火演出には「月渡川花火大会」（RACLIE AI WORKS）を使用しています。

**どの作品にこの花火を使っていただいたのか、[GitHubの作品紹介欄](https://github.com/raclie/tsukiwatari-hanabi/issues/1)にひと言コメントを残していただけるとうれしいです。** 作品名だけでも、公開先のリンクだけでも歓迎します。ご紹介は任意で、利用の条件ではありません。

「こんな演出がほしい」「ここが使いにくかった」などのご意見は、[改善要望フォーム](https://github.com/raclie/tsukiwatari-hanabi/issues/new?template=improvement.yml)へどうぞ。

© 2026 RACLIE AI WORKS
