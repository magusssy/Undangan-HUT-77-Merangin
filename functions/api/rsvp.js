// Cloudflare Pages Function: proxy aman dari browser ke Google Apps Script.
// Set environment variable APPS_SCRIPT_URL pada Cloudflare Pages.
export async function onRequestPost({ request, env }) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  };
  const respond = (body, status = 200) =>
    new Response(JSON.stringify(body), { status, headers });

  if (!env.APPS_SCRIPT_URL) {
    return respond({ ok: false, message: "Backend RSVP belum dikonfigurasi oleh pengelola." }, 503);
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return respond({ ok: false, message: "Format data tidak valid." }, 400);
  }

  try {
    const upstream = await fetch(env.APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      redirect: "follow"
    });
    const raw = await upstream.text();
    let result;
    try { result = JSON.parse(raw); }
    catch { return respond({ ok: false, message: "Respons backend tidak dapat dibaca. Periksa deployment Apps Script." }, 502); }

    if (!upstream.ok || !result.ok) {
      return respond({ ok: false, message: result.message || "Konfirmasi gagal disimpan." }, 400);
    }
    return respond({ ok: true, message: result.message || "Konfirmasi berhasil dicatat." });
  } catch (error) {
    return respond({ ok: false, message: "Tidak dapat menghubungi layanan RSVP. Silakan coba lagi." }, 502);
  }
}
