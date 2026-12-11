const base = import.meta.env.BASE_URL;
const image = (file) => `${base}images/${file}`;

export const client = {
  name: "Eleiza Guedes",
  brandLine: "ESTÉTICA FACIAL",
  logo: image("Logo.jpg"),
  portrait: image("Eleiza.jpg"),
  location: "Parque Campolim · Sorocaba / SP",
  address: "Rua Estela Campolim, 31 · Parque Campolim · Sorocaba / SP · 18047-600",
  phone: "(11) 94315-8633",
  whatsappPhone: "5511943158633",
  instagram: "https://www.instagram.com/eleiza.esteticafacial/",
  maps: "https://maps.app.goo.gl/MRWdFPfmAgDm5BKJ6",
  mapsEmbed: "https://www.google.com/maps?q=Rua+Estela+Campolim,+31,+Parque+Campolim,+Sorocaba,+SP&output=embed",
  rating: "5,0",
  reviewCount: 56,
  tagline: "Sua pele renovada o ano todo.",
  intro: "Esteticista cosmetóloga com um olhar cuidadoso para cada pele. Protocolos personalizados, construídos a partir de uma conversa e de uma avaliação individual.",
  bookingUrl: `https://wa.me/5511943158633?text=${encodeURIComponent("Olá, Eleiza! Encontrei seu site e gostaria de conversar sobre um cuidado para minha pele.")}`,
  mediaBase: `${base}images/`,
  videoBase: `${base}videos/`,
};

export default client;
