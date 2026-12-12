const RSVP_HEADERS = ["Timestamp","Nama Lengkap","Instansi / Jabatan","Konfirmasi Kehadiran","Jumlah Hadir","Catatan"];

function doGet() {
  return json_({ ok: true, message: "RSVP API aktif." });
}

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (d.website) return json_({ ok: false, message: "Permintaan tidak dapat diproses." });

    const name = String(d.name || "").trim();
    const agency = String(d.agency || "").trim();
    const attendance = String(d.attendance || "").trim();
    const note = String(d.note || "").trim().slice(0, 500);
    const count = attendance === "Hadir" ? Math.max(1, Math.min(20, Number(d.count) || 1)) : 0;

    if (!name || name.length > 120) return json_({ ok: false, message: "Nama wajib diisi (maksimal 120 karakter)." });
    if (!agency || agency.length > 160) return json_({ ok: false, message: "Instansi/jabatan wajib diisi (maksimal 160 karakter)." });
    if (!["Hadir", "Tidak dapat hadir"].includes(attendance)) return json_({ ok: false, message: "Pilih status kehadiran." });

    const id = PropertiesService.getScriptProperties().getProperty("RSVP_SPREADSHEET_ID");
    if (!id) return json_({ ok: false, message: "Spreadsheet RSVP belum disiapkan oleh pengelola." });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sh = SpreadsheetApp.openById(id).getSheetByName("Konfirmasi Kehadiran");
      if (!sh) return json_({ ok: false, message: "Lembar konfirmasi tidak ditemukan." });
      sh.appendRow([new Date(), name, agency, attendance, count, note]);
    } finally {
      lock.releaseLock();
    }
    return json_({ ok: true, message: "Terima kasih. Konfirmasi kehadiran Anda telah tercatat." });
  } catch (err) {
    return json_({ ok: false, message: "Terjadi kesalahan saat menyimpan konfirmasi." });
  }
}

function setupRsvpSheet() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty("RSVP_SPREADSHEET_ID");
  const ss = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.create("RSVP Undangan Paripurna HUT 77 Merangin");
  if (!id) props.setProperty("RSVP_SPREADSHEET_ID", ss.getId());

  let sh = ss.getSheetByName("Konfirmasi Kehadiran");
  if (!sh) sh = ss.insertSheet("Konfirmasi Kehadiran");
  if (sh.getLastRow() === 0) {
    sh.appendRow(RSVP_HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, RSVP_HEADERS.length).setFontWeight("bold").setBackground("#153d63").setFontColor("#fff");
    sh.autoResizeColumns(1, RSVP_HEADERS.length);
  }
  Logger.log("Spreadsheet RSVP: " + ss.getUrl());
  return ss.getUrl();
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
