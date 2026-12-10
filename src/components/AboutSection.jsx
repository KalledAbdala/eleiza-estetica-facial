import client from "../data/client.js";
import SectionHeading from "./SectionHeading.jsx";

export default function AboutSection() {
  return (
    <section className="about-section" id="sobre" aria-labelledby="about-title">
      <div className="about-inner section-wrap">
        <div className="about-mark" data-reveal>
          <div className="about-mark-card">
            {client.logo ? <img src={client.logo} alt={`Logo de ${client.name}`} loading="lazy" /> : <span className="about-monogram" aria-label="Espaço para a marca da profissional">EG</span>}
          </div>
          <i aria-hidden="true" />
        </div>
        <div className="about-copy" data-reveal>
          <SectionHeading eyebrow="Quem cuida de você" title="Sua pele é única. O cuidado também." />
          <p>Eleiza se apresenta como esteticista cosmetóloga e compartilha uma abordagem humanizada: ouvir a história da pele, observar a rotina e pensar em cuidados que façam sentido para cada pessoa.</p>
          <div className="about-tags"><span>Estética facial</span><span>Cosmetologia</span><span>Protocolos personalizados</span><span>{client.location}</span></div>
        </div>
      </div>
    </section>
  );
}
