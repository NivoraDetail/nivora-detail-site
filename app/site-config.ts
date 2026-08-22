import settings from "../site-settings.json";

export const siteConfig = {
  releaseApi: "https://api.github.com/repos/NivoraDetail/nivora-detail-releases/releases/latest",
  releasesUrl: "https://github.com/NivoraDetail/nivora-detail-releases/releases/latest",
  fallbackRelease: settings.fallbackRelease,
  content: settings.content,
  theme: settings.theme,
  changelog: settings.changelog,
  requirements: settings.requirements,
};

type GithubRelease = {
  tag_name: string;
  published_at: string;
  assets: Array<{ name: string; size: number; browser_download_url: string }>;
};

export async function getReleaseInfo() {
  try {
    const response = await fetch(siteConfig.releaseApi, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "Nivora-Detail-Distribution-Site" },
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Release indisponível");
    const release = (await response.json()) as GithubRelease;
    const installer = release.assets.find((asset) => asset.name.endsWith(".exe"));
    if (!installer) throw new Error("Instalador não encontrado");
    return {
      version: release.tag_name.replace(/^v/, ""),
      downloadUrl: installer.browser_download_url,
      releaseDate: new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long", year: "numeric" }).format(new Date(release.published_at)),
      installerSize: `${Math.round(installer.size / 1024 / 1024)} MB`,
    };
  } catch {
    return {
      version: siteConfig.fallbackRelease.version,
      downloadUrl: siteConfig.releasesUrl,
      releaseDate: siteConfig.fallbackRelease.releaseDate,
      installerSize: siteConfig.fallbackRelease.installerSize,
    };
  }
}
