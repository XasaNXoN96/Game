'use strict';
// Озвучка слов для диктанта:
// 1) своя запись учителя: audio/<язык>/<слово>.mp3 (или .wav, .m4a, .ogg)
// 2) иначе голос Windows на компьютере учителя (русский, английский и т.д.)
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const { spawn } = require('child_process');

const CACHE = path.join(os.tmpdir(), 'typing-arena-tts');
const RECORDS = path.join(process.pkg ? path.dirname(process.execPath) : __dirname, 'audio');
const TYPES = { '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.m4a': 'audio/mp4', '.ogg': 'audio/ogg' };
try { fs.mkdirSync(CACHE, { recursive: true }); fs.mkdirSync(path.join(RECORDS, 'uz'), { recursive: true }); } catch { }

const SCRIPT = `
Add-Type -AssemblyName System.Speech
$s = New-Object System.Speech.Synthesis.SpeechSynthesizer
while (($line = [Console]::In.ReadLine()) -ne $null) {
  $res = 'no'
  try {
    $p = $line.Split('|')
    $v = $s.GetInstalledVoices() | Where-Object { $_.Enabled -and $_.VoiceInfo.Culture.TwoLetterISOLanguageName -eq $p[0] } | Select-Object -First 1
    if ($v) {
      $s.SelectVoice($v.VoiceInfo.Name)
      $s.Rate = -2
      $out = [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($p[1]))
      $text = [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($p[2]))
      $s.SetOutputToWaveFile($out)
      $s.Speak($text)
      $s.SetOutputToNull()
      $res = 'ok'
    }
  } catch { try { $s.SetOutputToNull() } catch {} }
  [Console]::Out.WriteLine($res)
}
`;

let worker = null, waiting = [];
function startWorker() {
  if (worker || process.platform !== 'win32') return worker;
  worker = spawn(path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe'), ['-NoProfile', '-NonInteractive', '-EncodedCommand', Buffer.from(SCRIPT, 'utf16le').toString('base64')], { stdio: ['pipe', 'pipe', 'ignore'], windowsHide: true });
  let buf = '';
  worker.stdout.on('data', d => {
    buf += d;
    let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
      if (line === 'ok' || line === 'no') { const r = waiting.shift(); if (r) r(line === 'ok'); }
    }
  });
  const dead = () => { worker = null; waiting.splice(0).forEach(r => r(false)); };
  worker.on('error', dead); worker.on('exit', dead); worker.stdin.on('error', () => { });
  return worker;
}

const b64 = s => Buffer.from(s, 'utf8').toString('base64');
const pending = new Map();
function synth(lang, text) {
  const file = path.join(CACHE, crypto.createHash('sha1').update(lang + '|' + text).digest('hex') + '.wav');
  if (fs.existsSync(file) && fs.statSync(file).size > 100) return Promise.resolve(file);
  if (pending.has(file)) return pending.get(file);
  if (!startWorker() || waiting.length > 200) return Promise.resolve(null);
  const job = new Promise(resolve => {
    waiting.push(ok => { pending.delete(file); resolve(ok && fs.existsSync(file) ? file : null); });
    worker.stdin.write(lang + '|' + b64(file) + '|' + b64(text) + '\n');
  });
  pending.set(file, job);
  return job;
}

function sendFile(res, file) {
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'audio/wav', 'Content-Length': data.length, 'Cache-Control': 'max-age=3600' });
    res.end(data);
  });
}

module.exports = async function tts(res, url) {
  const lang = ['ru', 'en', 'uz'].includes(url.searchParams.get('lang')) ? url.searchParams.get('lang') : 'ru';
  const text = String(url.searchParams.get('text') || '').toLowerCase().replace(/[^\p{L}\p{N}' -]/gu, '').trim().slice(0, 40);
  if (text) {
    for (const ext of Object.keys(TYPES)) {
      const own = path.join(RECORDS, lang, text + ext);
      if (fs.existsSync(own)) return sendFile(res, own);
    }
    const file = await synth(lang, text);
    if (file) return sendFile(res, file);
  }
  res.writeHead(404); res.end();
};
