import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const usage = '使い方: node tools/verify.mjs [配布フォルダー]';
const record = v => v !== null && typeof v === 'object' && !Array.isArray(v);
async function verify() {
  const args = process.argv.slice(2);
  if (args.length === 1 && args[0] === '--help') { console.log(usage); return; }
  if (args.length > 1 || args[0]?.startsWith('-')) throw Error(usage);
  const root = args.length ? resolve(args[0]) : resolve(dirname(fileURLToPath(import.meta.url)), '..');
  let raw;
  try { raw = await readFile(join(root, 'player.json'), 'utf8'); }
  catch (e) { throw Error(e.code === 'ENOENT' ? 'player.json が見つかりません。展開した配布フォルダーを指定してください。' : 'player.json を読み込めません: '+e.code); }
  let m;
  try { m = JSON.parse(raw); } catch { throw Error('player.json が正しいJSONではありません。配布版を再取得してください。'); }
  if (m?.schema !== 1) throw Error('player.json: 対応していない形式です（対応 schema: 1）。');
  if (!record(m.files) || m.entry !== 'works/hanabi/index.html' || !Object.hasOwn(m.files,m.entry) || !Object.hasOwn(m.files,'works/hanabi/classic.html')) throw Error('player.json: 本編または軽量版の項目がありません。');
  let failures = 0;
  for (const [name, info] of Object.entries(m.files)) {
    let reason;
    if (!/^works\/hanabi\/(?:[\w-]+\/)*[\w-][\w.-]*$/.test(name) || !record(info) || !Number.isSafeInteger(info.bytes) || info.bytes < 0 || typeof info.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(info.sha256)) reason='player.json のファイル項目が不正です';
    else {
      try {
        const bytes=await readFile(join(root,name));
        if (bytes.length !== info.bytes) reason='サイズ不一致（期待 '+info.bytes+'、実際 '+bytes.length+' バイト）';
        else if (createHash('sha256').update(bytes).digest('hex') !== info.sha256) reason='SHA-256 不一致';
      } catch (e) { reason=e.code === 'ENOENT' ? 'ファイルが見つかりません' : '読み込み失敗: '+e.code; }
    }
    if (reason) { failures++; console.error(name+': '+reason); }
  }
  if (failures) throw Error(failures+' 件の不一致があります。変更していない配布版で再確認してください。');
  console.log(Object.keys(m.files).length+' 個の配布ファイルを検証しました（サイズ・SHA-256 一致）。');
}
verify().catch(e=>{console.error(e.message);process.exitCode=1;});
