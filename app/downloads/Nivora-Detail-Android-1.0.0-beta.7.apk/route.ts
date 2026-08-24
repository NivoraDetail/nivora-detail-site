const RELEASE_URL =
  "https://github.com/NivoraDetail/nivora-detail-android/releases/download/v1.0.0-beta.7/Nivora-Detail-Android-1.0.0-beta.7.apk";

export async function GET() {
  const response = await fetch(RELEASE_URL, { redirect: "follow" });
  if (!response.ok || !response.body) {
    return new Response("Instalador Android indisponível.", { status: 502 });
  }

  const headers = new Headers(response.headers);
  headers.set("Content-Type", "application/vnd.android.package-archive");
  headers.set(
    "Content-Disposition",
    'attachment; filename="Nivora-Detail-Android-1.0.0-beta.7.apk"',
  );
  headers.set("Cache-Control", "no-store");
  return new Response(response.body, { status: 200, headers });
}
