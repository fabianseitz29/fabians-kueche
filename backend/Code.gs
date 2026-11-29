/**
 * Fabians Küche – Backend für die gemeinsame Auswahl & Einkaufsliste.
 * Läuft als Google-Apps-Script-Web-App und speichert im Google Sheet "Fabians Küche".
 * Speichert den gemeinsamen Stand als JSON im Tabellenblatt "Daten" (auf mehrere Zellen verteilt).
 */
const SPREADSHEET_ID = '1lp-5cv_fF8ZHTul0XwhrwwVR9K_ctV_KbP6iT4Y6SeA'; // Google Sheet "Fabians Küche"
const SHEET_NAME = 'Daten';
const CHUNK = 40000; // Zeichen pro Zelle (Limit 50.000)
const SECTIONS = ['sel', 'ratings', 'struck', 'extras', 'last', 'custom', 'hidden', 'pantry'];

function sheet_() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  return sh;
}

function read_() {
  const sh = sheet_();
  const last = sh.getLastRow();
  if (last < 1) return {};
  const vals = sh.getRange(1, 1, last, 1).getValues().map(r => String(r[0] || ''));
  try { return JSON.parse(vals.join('') || '{}'); } catch (e) { return {}; }
}

function write_(state) {
  const sh = sheet_();
  const txt = JSON.stringify(state);
  const parts = [];
  for (let i = 0; i < txt.length; i += CHUNK) parts.push([txt.slice(i, i + CHUNK)]);
  sh.getRange('A:A').clearContent();
  if (parts.length) sh.getRange(1, 1, parts.length, 1).setValues(parts);
  sh.getRange('C1').setValue('Zuletzt geändert: ' + new Date().toLocaleString('de-DE'));
}

function apply_(state, ops) {
  (ops || []).forEach(op => {
    if (!op || SECTIONS.indexOf(op.sec) < 0) return;
    if (op.key === '*') { state[op.sec] = op.val; return; }
    if (!state[op.sec] || Array.isArray(state[op.sec])) state[op.sec] = {};
    if (op.val === null || op.val === undefined) delete state[op.sec][op.key];
    else state[op.sec][op.key] = op.val;
  });
  return state;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return out_({ ok: true, state: read_() });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const state = apply_(read_(), body.ops);
    write_(state);
    return out_({ ok: true, state: state });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
