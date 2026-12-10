import client from "../data/client.js";
import { safeExternalUrl } from "../utils/links.js";

export default function ContactSection() {
  return (
    <section className="contact-section section-wrap" id="contato" aria-labelledby="contact-title">
      <div className="contact-card" data-reveal>
        <div><p className="eyebrow">Seu próximo passo</p><h2 id="contact-title">Vamos conversar sobre a sua pele?</h2><p>Fale com a Eleiza, conte o que procura e tire dúvidas sobre avaliação, cuidados e horários.</p></div>
        <div className="contact-actions"><a className="button button-light" href={safeExternalUrl(client.bookingUrl)} target="_blank" rel="noopener noreferrer">Conversar pelo WhatsApp <span aria-hidden="true">↗</span></a><a className="contact-social" href={safeExternalUrl(client.instagram)} target="_blank" rel="noopener noreferrer">Acompanhar no Instagram ↗</a><span>{client.phone} · {client.location}</span></div>
        <span className="contact-orbit" aria-hidden="true" />
      </div>
      <div className="contact-location" data-reveal>
        <div><p className="eyebrow">Como chegar</p><h3>Atendimento no Campolim.</h3><p>{client.address}</p><a href={safeExternalUrl(client.maps)} target="_blank" rel="noopener noreferrer">Abrir no Google Maps ↗</a></div>
        <iframe title="Mapa da localização de Eleiza Estética Facial em Sorocaba" src={client.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
    </section>
  );
}
