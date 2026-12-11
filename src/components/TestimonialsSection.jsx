import client from "../data/client.js";
import { safeExternalUrl } from "../utils/links.js";
import SectionHeading from "./SectionHeading.jsx";

const reviews = [
  { name: "Stephanie Katarine", text: "Cliente há vários anos, destaca a dedicação e o cuidado constante da profissional." },
  { name: "Joice Brumer", text: "Relata atenção individualizada no cuidado com a acne e bons resultados nos procedimentos realizados." },
  { name: "Tatiana Libânio", text: "Conta que confia à Eleiza os cuidados com as sobrancelhas e elogia o atendimento e o espaço." },
  { name: "Ana Paula Oliveira", text: "Recomenda a profissional e destaca a qualidade do atendimento e do trabalho realizado." },
  { name: "Ana Cristina", text: "Elogia a dedicação e a simpatia da Eleiza, além do cuidado integral durante o atendimento." },
  { name: "Janaina Souza", text: "Descreve a Eleiza como uma profissional maravilhosa e recomenda seu trabalho com confiança." },
];

export default function TestimonialsSection() {
  return (
    <section className="testimonials-section section-wrap" id="avaliacoes" aria-labelledby="testimonials-title">
      <SectionHeading titleId="testimonials-title" eyebrow="Experiências compartilhadas" title="Confiança que se constrói no cuidado." description="Uma amostra das avaliações públicas deixadas no perfil da clínica no Google Maps." />
      <div className="review-summary" data-reveal><strong>{client.rating}<span> ★★★★★</span></strong><p>{client.reviewCount} avaliações públicas no Google</p><a href={safeExternalUrl(client.maps)} target="_blank" rel="noopener noreferrer">Ver perfil no Google Maps ↗</a></div>
      <div className="testimonial-grid">
        {reviews.map((review) => <article className="testimonial-card" data-reveal key={review.name}>
          <span className="quote-mark" aria-hidden="true">“</span>
          <p>{review.text}</p>
          <a href={safeExternalUrl(client.maps)} target="_blank" rel="noopener noreferrer">{review.name} · Google Maps ↗</a>
          <span className="testimonial-stars" aria-label="Avaliação cinco estrelas">★★★★★</span>
        </article>)}
      </div>
      <p className="testimonial-note">Textos resumidos das avaliações públicas do Google. Para publicar uma transcrição literal, confirmar autorização e conteúdo diretamente com a profissional.</p>
    </section>
  );
}
