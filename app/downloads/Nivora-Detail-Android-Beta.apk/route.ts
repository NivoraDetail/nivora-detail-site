const APK_URL =
  "https://github.com/NivoraDetail/nivora-detail-android-releases/releases/download/v1.0.0-beta.5/Nivora-Detail-Android-1.0.0-beta.5.apk";

export async function GET() {
  const upstream = await fetch(APK_URL, { redirect: "follow" });

  if (!upstream.ok || !upstream.body) {
    return new Response("APK temporariamente indisponível.", { status: 502 });
  }

  const headers = new Headers();
  headers.set("Content-Type", "application/vnd.android.package-archive");
  headers.set("Content-Disposition", 'attachment; filename="Nivora-Detail-Android-Beta.apk"');
  headers.set("Cache-Control", "public, max-age=3600");

  const contentLength = upstream.headers.get("Content-Length");
  if (contentLength) headers.set("Content-Length", contentLength);

  return new Response(upstream.body, { status: 200, headers });
}
