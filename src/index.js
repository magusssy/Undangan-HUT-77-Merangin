export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/rsvp") {
      if (request.method !== "POST") {
        return json({ ok: false, message: "Method not allowed." }, 405);
      }

      if (!env.APPS_SCRIPT_URL) {
        return json({ ok: false, message: "Backend RSVP belum dikonfigurasi oleh pengelola." }, 503);
      }

      let payload;
      try {
        payload = await request.json();
      } catch {
        return json({ ok: false, message: "Format data tidak valid." }, 400);
      }

      try {
        const upstream = await fetch(env.APPS_SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          redirect: "follow"
        });

        const raw = await upstream.text();
        let result;
        try {
          result = JSON.parse(raw);
        } catch {
          return json({ ok: false, message: "Respons backend tidak dapat dibaca. Periksa deployment Apps Script." }, 502);
        }

        if (!upstream.ok || !result.ok) {
          return json({ ok: false, message: result.message || "Konfirmasi gagal disimpan." }, 400);
        }

        return json({
          ok: true,
          message: result.message || "Terima kasih. Konfirmasi kehadiran Anda telah tercatat."
        });
      } catch {
        return json({ ok: false, message: "Tidak dapat menghubungi layanan RSVP. Silakan coba lagi." }, 502);
      }
    }

    return env.ASSETS.fetch(request);
  }
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}
