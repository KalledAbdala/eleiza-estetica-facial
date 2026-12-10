import client from "../data/client.js";
import { safeExternalUrl } from "../utils/links.js";

function followPointer(event) {
  if (event.pointerType !== "mouse") return;

  const art = event.currentTarget;
  const bounds = art.getBoundingClientRect();
  const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
  const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;

  art.style.setProperty("--pointer-x", x.toFixed(3));
  art.style.setProperty("--pointer-y", y.toFixed(3));
}

function resetPointer(event) {
  event.currentTarget.style.setProperty("--pointer-x", "0");
  event.currentTarget.style.setProperty("--pointer-y", "0");
}

export default function Hero() {
  return (
    <section className="hero section-wrap" id="inicio" aria-labelledby="hero-title">
      <div className="hero-copy" data-reveal>
        <p className="eyebrow"><span /> Estética facial · Sorocaba</p>
        <p className="hero-brandline">{client.brandLine}</p>
        <h1 id="hero-title">Sua pele,<br /><em>no seu tempo.</em></h1>
        <p className="hero-description">{client.intro}</p>
        <div className="hero-actions">
          <a className="button button-dark" href={safeExternalUrl(client.bookingUrl)} target="_blank" rel="noopener noreferrer">Agendar pelo WhatsApp <span aria-hidden="true">↗</span></a>
          <a className="text-link" href="#servicos">Conheça os serviços <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-proof"><strong>{client.rating} ★</strong><span>avaliação média no Google · {client.reviewCount} avaliações públicas</span></div>
      </div>
      <div className="hero-art" data-reveal onPointerMove={followPointer} onPointerLeave={resetPointer} onPointerCancel={resetPointer}>
        <div className="hero-orbit orbit-one" aria-hidden="true" /><div className="hero-orbit orbit-two" aria-hidden="true" />
        <div className="hero-photo">{client.portrait ? <img src={client.portrait} alt={`Retrato profissional de ${client.name}`} fetchPriority="high" /> : <div className="media-placeholder media-placeholder-hero"><span>FOTO 01 · HERO</span><strong>Eleiza em seu espaço de atendimento</strong><small>Substitua por public/images/hero-eleiza.jpg</small></div>}</div>
        <div className="hero-note"><span>ESTÉTICA · AUTOCUIDADO</span><strong>Sua pele renovada o ano todo</strong></div>
        <span className="hero-side-caption">ELEIZA GUEDES · SOROCABA / SP</span>
      </div>
    </section>
  );
}
