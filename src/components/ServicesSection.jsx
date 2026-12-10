import { serviceGroups } from "../data/services.js";
import client from "../data/client.js";
import { safeExternalUrl } from "../utils/links.js";
import SectionHeading from "./SectionHeading.jsx";
import WorkCarousel from "./WorkCarousel.jsx";

function getServiceWhatsAppUrl(service) {
  const url = new URL(`https://wa.me/${client.whatsappPhone}`);
  url.searchParams.set("text", `Olá, Eleiza! Vi seu site e gostaria de saber mais sobre ${service.name}. Você pode me explicar como funciona e se esse cuidado é indicado para mim?`);
  return safeExternalUrl(url.toString());
}

export default function ServicesSection() {
  return (
    <section className="services-section section-wrap" id="servicos" aria-labelledby="services-title">
      <SectionHeading titleId="services-title" eyebrow="Cuidado individual" title="A sua pele conta uma história." description="Os conteúdos públicos da Eleiza mostram um trabalho que começa pela escuta e avaliação da pele. Converse com ela para confirmar indicações e disponibilidade." />
      <WorkCarousel />
      <div className="service-groups">
        {serviceGroups.map((group, groupIndex) => (
          <section className="service-group" key={group.id} aria-labelledby={`${group.id}-title`} data-reveal>
            <div className="service-group-heading"><span>0{groupIndex + 1}</span><div><h3 id={`${group.id}-title`}>{group.name}</h3><p>{group.intro}</p></div></div>
            <div className="service-grid">
              {group.services.map((service, index) => (
                <article className="service-card" key={service.name} style={{ "--card-delay": `${(index % 3) * 70}ms` }}>
                  <span className="service-card-index">{String(index + 1).padStart(2, "0")}</span>
                  <h4>{service.name}</h4><p>{service.description}</p>
                  <div className="service-card-bottom"><span>Indicação após avaliação</span><a href={getServiceWhatsAppUrl(service)} target="_blank" rel="noopener noreferrer" aria-label={`Consultar sobre ${service.name} pelo WhatsApp`}>Consultar ↗</a></div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
      <p className="price-note">Serviços organizados a partir das informações públicas do perfil. Consulte a Eleiza sobre protocolos, valores e agenda atualizados.</p>
    </section>
  );
}
