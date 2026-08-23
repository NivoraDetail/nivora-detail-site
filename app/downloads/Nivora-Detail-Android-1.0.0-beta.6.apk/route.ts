const APK_URL =
  "https://github.com/NivoraDetail/nivora-detail-android-releases/releases/download/v1.0.0-beta.6/Nivora-Detail-Android-1.0.0-beta.6.apk";

export async function GET() {
  const upstream = await fetch(APK_URL, { redirect: "follow", cache: "no-store" });

  if (!upstream.ok || !upstream.body) {
    return new Response("APK temporariamente indisponível.", { status: 502 });
  }

  const headers = new Headers();
  headers.set("Content-Type", "application/vnd.android.package-archive");
  headers.set("Content-Disposition", 'attachment; filename="Nivora-Detail-Android-1.0.0-beta.6.apk"');
  headers.set("Cache-Control", "no-store, max-age=0");

  const contentLength = upstream.headers.get("Content-Length");
  if (contentLength) headers.set("Content-Length", contentLength);

  return new Response(upstream.body, { status: 200, headers });
}
