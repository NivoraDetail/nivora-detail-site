import { ArrowDown, CalendarDays, Check, CloudDownload, Construction, Download, ExternalLink, HardDrive, Laptop, LogIn, RefreshCw, ShieldCheck, Smartphone, Wifi } from "lucide-react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { getReleaseInfo, siteConfig } from "./site-config";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const image = `${protocol}://${host}/og.png`;
  const title = "Nivora Detail — Sistema de Gestão";
  const description = "Site oficial de distribuição do sistema interno de gestão da Nivora Detail para Windows.";
  return { title, description, openGraph: { title, description, images: [image] }, twitter: { card: "summary_large_image", title, description, images: [image] } };
}

const changes = ["Nova interface de acesso", "Opção Lembrar de mim", "Status online e offline dos sócios", "Alteração segura de senha", "Confirmação para mudança de e-mail", "Encerramento de sessões em todos os dispositivos", "Perfis com nome e foto", "Autenticação e permissões reforçadas", "Atualizações automáticas"];

export default async function Home() {
  const release = await getReleaseInfo();
  return <main>
    <header className="header"><div className="shell nav"><a className="brand" href="#inicio" aria-label="Nivora Detail — Início"><img src="/nivora.ico" alt="" /><span>Nivora Detail</span></a><nav aria-label="Navegação principal"><a href="#inicio">Início</a><a href="#download">Download</a><a href="#novidades">Novidades</a><a href="#requisitos">Requisitos</a></nav><a className="nav-download" href={release.downloadUrl}>Baixar <ArrowDown size={14} /></a></div></header>

    <section className="hero shell" id="inicio"><div className="hero-copy"><span className="eyebrow">SOFTWARE INTERNO · WINDOWS</span><h1>Gestão feita para acompanhar o ritmo da operação.</h1><p>Sistema interno de gestão desenvolvido para centralizar a operação da Nivora Detail.</p><div className="hero-actions"><a className="primary" href={release.downloadUrl}>Baixar para Windows <Download size={18} /></a><a className="secondary" href="#novidades">Ver novidades</a></div><div className="version-line">Versão {release.version} <i /> Windows 10/11 x64 <i /> {release.installerSize}</div></div><div className="hero-mark" aria-hidden="true"><img src="/nivora.ico" alt="" /><span>NIVORA<br />DETAIL</span><small>EXCELÊNCIA EM CADA DETALHE</small></div></section>

    <section className="android-announcement"><div className="shell android-announcement-inner"><div className="android-icon"><Smartphone size={26} /></div><div><span className="section-label">EM BREVE · EM CONSTRUÇÃO</span><h2>Nivora Detail para Android</h2><p>Estamos desenvolvendo uma versão Android para uso interno. Ainda não há previsão de lançamento.</p></div><div className="android-status"><Construction size={15} /><span>DESENVOLVIMENTO INICIADO</span></div></div></section>

    <section className="section download-section" id="download"><div className="shell download-grid"><div><span className="section-label">DOWNLOAD OFICIAL</span><h2>Baixe a Nivora Detail</h2><p className="section-intro">Instale a versão oficial para Windows e mantenha a operação sempre atualizada.</p></div><article className="release-card"><div className="release-top"><div className="app-icon"><img src="/nivora.ico" alt="" /></div><div><strong>Nivora Detail</strong><span>Instalador oficial para Windows</span></div><span className="stable">VERSÃO ESTÁVEL</span></div><dl><div><dt>Versão</dt><dd>{release.version}</dd></div><div><dt>Plataforma</dt><dd>Windows 10/11</dd></div><div><dt>Arquitetura</dt><dd>x64</dd></div><div><dt>Tamanho</dt><dd>{release.installerSize}</dd></div><div><dt>Publicação</dt><dd>{release.releaseDate}</dd></div></dl><a className="release-button" href={release.downloadUrl}>Baixar instalador <Download size={18} /></a></article></div></section>

    <section className="section shell" id="instalacao"><span className="section-label">COMO INSTALAR</span><h2>Comece em três etapas.</h2><div className="steps"><article><b>01</b><CloudDownload /><h3>Baixe</h3><p>Faça o download do instalador oficial da Nivora Detail.</p></article><article><b>02</b><HardDrive /><h3>Instale</h3><p>Abra o instalador e escolha onde deseja instalar o sistema.</p></article><article><b>03</b><LogIn /><h3>Entre</h3><p>Abra a Nivora Detail e entre com sua conta autorizada.</p></article></div></section>

    <section className="section update-section"><div className="shell update-grid"><div className="update-icon"><RefreshCw size={36} /></div><div><span className="section-label">SEMPRE ATUALIZADO</span><h2>Atualizações automáticas</h2><p>Após a instalação inicial, novas versões da Nivora Detail podem ser baixadas e instaladas automaticamente pelo próprio aplicativo.</p><p>Algumas atualizações críticas podem ser obrigatórias para garantir compatibilidade, segurança e integridade dos dados.</p></div><ShieldCheck className="shield" size={88} /></div></section>

    <section className="section shell" id="novidades"><div className="section-heading"><div><span className="section-label">CHANGELOG</span><h2>Novidades</h2></div><a href="https://github.com/NivoraDetail/nivora-detail-releases/releases" target="_blank" rel="noreferrer">Todas as releases <ExternalLink size={14} /></a></div><article className="changelog"><div className="changelog-meta"><span>VERSÃO {release.version}</span><time><CalendarDays size={14} /> {release.releaseDate}</time></div><div><h3>Conta segura e presença em tempo real</h3><p>Uma experiência de acesso renovada, com mais controle da conta e visibilidade da equipe.</p><ul>{changes.map((change) => <li key={change}><Check size={15} /> {change}</li>)}</ul></div></article></section>

    <section className="section requirements-section" id="requisitos"><div className="shell requirements-grid"><div><span className="section-label">COMPATIBILIDADE</span><h2>Requisitos do sistema</h2><p>Os requisitos essenciais para instalar e usar a plataforma com segurança.</p></div><div className="requirements">{siteConfig.requirements.map((requirement, index) => { const Icon = [Laptop, HardDrive, Wifi, HardDrive][index]; return <div key={requirement}><Icon size={20} /><span>{requirement}</span></div>; })}</div></div></section>

    <aside className="internal shell"><ShieldCheck size={20} /><p><strong>Software de uso interno da Nivora Detail.</strong> O acesso ao sistema requer uma conta autorizada.</p></aside>
    <footer><div className="shell footer-content"><div className="brand"><img src="/nivora.ico" alt="" /><span>Nivora Detail</span></div><div><strong>EXCELÊNCIA EM CADA DETALHE</strong><span>Software interno de gestão.</span></div><small>© {new Date().getFullYear()} Nivora Detail.</small></div></footer>
  </main>;
}
