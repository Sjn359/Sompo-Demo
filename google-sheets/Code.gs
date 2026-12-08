/**
 * Berjaya Sompo AI Coach: saves results into this Google Sheet.
 * Paste into Extensions > Apps Script (replace everything), then Deploy > New deployment > Web app.
 * Set the shared secret in Project Settings > Script properties: SECRET = <a long random word>.
 * Tabs used: learners, attempts, responses (items and progress are maintained in the sheet).
 */

function doGet() {
  return json_({ ok: true });
}

function doPost(e) {
  let body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad_json' }); }
  const secret = PropertiesService.getScriptProperties().getProperty('SECRET');
  if (!secret || body.secret !== secret) return json_({ ok: false, error: 'unauthorized' });
  if (body.action === 'ping') return json_({ ok: true });
  if (body.action !== 'save') return json_({ ok: false, error: 'unknown_action' });

  const lock = LockService.getScriptLock();
  try { lock.waitLock(15000); } catch (err) { return json_({ ok: false, error: 'busy' }); }
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const now = new Date();
    const L = body.learner || {}, A = body.attempt || {}, R = Array.isArray(body.responses) ? body.responses : [];
    if (!L.id || !L.name || !A.item_id) return json_({ ok: false, error: 'missing_fields' });

    // learners: add once, keep name/team current
    const ls = ss.getSheetByName('learners');
    const lrow = findRow_(ls, 1, L.id);
    if (lrow) ls.getRange(lrow, 2, 1, 2).setNumberFormat('@').setValues([[txt_(L.name), txt_(L.team)]]);
    else appendRows_(ls, [[txt_(L.id), txt_(L.name), txt_(L.team), now]], [1, 2, 3]);

    // attempts: next id, attempt number per learner + item
    const as = ss.getSheetByName('attempts');
    const aid = nextId_(as);
    let n = 0;
    if (as.getLastRow() > 1) {
      as.getRange(2, 2, as.getLastRow() - 1, 2).getValues().forEach(r => { if (r[0] === L.id && r[1] === A.item_id) n++; });
    }
    const score = num_(A.score);
    appendRows_(as, [[aid, txt_(L.id), txt_(A.item_id), n + 1, score, !!A.passed, txt_(JSON.stringify(A.missed || [])), now]], [2, 3, 7]);

    // responses: one row per answer or conversation turn
    if (R.length) {
      const rs = ss.getSheetByName('responses');
      let rid = nextId_(rs);
      const rows = R.slice(0, 200).map((x, i) => [rid++, aid, i + 1, txt_(x.speaker || 'learner'), txt_(x.question), txt_(x.answer), num_(x.score), txt_(x.feedback), !!x.is_followup, now]);
      appendRows_(rs, rows, [4, 5, 6, 8]);
    }
    return json_({ ok: true, attempt_id: aid, attempt_no: n + 1 });
  } catch (err) {
    console.error('save failed: ' + err);
    return json_({ ok: false, error: 'save_failed' });
  } finally {
    lock.releaseLock();
  }
}

// Append rows; listed 1-based columns are stored as plain text so nothing is turned into a formula, date or number.
function appendRows_(sheet, rows, textCols) {
  const start = sheet.getLastRow() + 1;
  textCols.forEach(c => sheet.getRange(start, c, rows.length, 1).setNumberFormat('@'));
  sheet.getRange(start, 1, rows.length, rows[0].length).setValues(rows);
}
function findRow_(sheet, col, value) {
  const last = sheet.getLastRow();
  if (last < 2) return 0;
  const vals = sheet.getRange(2, col, last - 1, 1).getValues();
  for (let i = 0; i < vals.length; i++) if (vals[i][0] === value) return i + 2;
  return 0;
}
function nextId_(sheet) {
  const last = sheet.getLastRow();
  if (last < 2) return 1;
  const ids = sheet.getRange(2, 1, last - 1, 1).getValues().map(r => Number(r[0]) || 0);
  return Math.max.apply(null, ids) + 1;
}
function txt_(v) { const s = v == null ? '' : String(v).slice(0, 5000); return /^[=+\-@]/.test(s) ? "'" + s : s; }
function num_(v) { const x = Number(v); return v === '' || v == null || isNaN(x) ? '' : Math.max(0, Math.min(100, Math.round(x))); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
