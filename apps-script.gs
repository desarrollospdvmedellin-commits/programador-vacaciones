// Programador de vacaciones: guardado compartido en esta hoja de Google.
// Pegue este código en Extensiones > Apps Script, cambie la CLAVE y publíquelo como aplicación web.
const CLAVE = 'CAMBIE-ESTA-CLAVE';
const HOJA = 'datos';

function hoja_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let h = ss.getSheetByName(HOJA);
  if (!h) { h = ss.insertSheet(HOJA); h.appendRow(['ruta', 'json', 'actualizado']); h.setFrozenRows(1); }
  return h;
}
function salida_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function doGet(e) {
  if ((e.parameter.k || '') !== CLAVE) return salida_({ ok: false, error: 'clave' });
  const v = hoja_().getDataRange().getValues().slice(1).filter(r => r[0]);
  const docs = {};
  v.forEach(r => { try { docs[r[0]] = JSON.parse(r[1]); } catch (err) {} });
  return salida_({ ok: true, docs: docs });
}

function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const b = JSON.parse(e.postData.contents);
    if (b.k !== CLAVE) return salida_({ ok: false, error: 'clave' });
    const h = hoja_(), rutas = h.getRange(1, 1, h.getLastRow(), 1).getValues().map(r => r[0]);
    (b.ops || []).forEach(op => {
      let i = rutas.indexOf(op.path);
      if (op.op === 'delete') { if (i > 0) { h.deleteRow(i + 1); rutas.splice(i, 1); } return; }
      const fila = [op.path, JSON.stringify(op.data), new Date()];
      if (i > 0) h.getRange(i + 1, 1, 1, 3).setValues([fila]); else { h.appendRow(fila); rutas.push(op.path); }
    });
    return salida_({ ok: true });
  } finally { lock.releaseLock(); }
}
