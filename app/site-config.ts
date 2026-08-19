export const siteConfig = {
  currentVersion: "1.0.4",
  downloadUrl: "https://github.com/NivoraDetail/nivora-detail-releases/releases/download/v1.0.4/Nivora-Detail-Setup-1.0.4.exe",
  releaseDate: "19 de agosto de 2026",
  installerSize: "aprox. 100 MB",
  releaseApi: "https://api.github.com/repos/NivoraDetail/nivora-detail-releases/releases/latest",
  requirements: ["Windows 10 ou Windows 11", "Arquitetura x64", "Conexão com a internet", "Espaço em disco compatível com a instalação"],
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
    return { version: siteConfig.currentVersion, downloadUrl: siteConfig.downloadUrl, releaseDate: siteConfig.releaseDate, installerSize: siteConfig.installerSize };
  }
}
