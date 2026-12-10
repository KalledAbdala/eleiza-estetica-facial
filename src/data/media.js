const image = (file) => `${import.meta.env.BASE_URL}images/${file}`;
const video = (file) => `${import.meta.env.BASE_URL}videos/${file}`;

// Replace these planned file names with Eleiza's approved media when supplied.
export const workCarouselItems = [
  { src: null, file: "hero-eleiza.jpg", alt: "Retrato profissional de Eleiza", category: "A profissional", title: "Cuidado com intenção.", description: "Um espaço para conhecer a profissional e a forma acolhedora como ela acompanha cada pele." },
  { src: null, file: "resultado-limpeza-de-pele.jpg", alt: "Registro de um cuidado facial", category: "Limpeza de pele", title: "Um respiro para a sua pele.", description: "Registros de um cuidado realizado com atenção à avaliação e às necessidades de cada cliente." },
  { src: null, file: "resultado-sobrancelhas.jpg", alt: "Resultado de design de sobrancelhas", category: "Olhar", title: "Detalhes que respeitam seus traços.", description: "Design e cuidados com o olhar apresentados de maneira natural e personalizada." },
  { src: null, file: "preparacao-noiva.jpg", alt: "Preparação de pele para um casamento", category: "Noivas", title: "Preparação com carinho.", description: "Uma rotina de pele planejada para acompanhar os meses que antecedem um dia especial." },
];

export const galleryPhotos = [
  { src: null, file: "eleiza-retrato.jpg", alt: "Retrato de Eleiza", caption: "Retrato da profissional", category: "Sobre" },
  { src: null, file: "limpeza-de-pele-01.jpg", alt: "Registro de limpeza de pele", caption: "Cuidado facial", category: "Pele" },
  { src: null, file: "limpeza-iluminadora.jpg", alt: "Resultado de cuidado facial iluminador", caption: "Pele iluminada", category: "Pele" },
  { src: null, file: "protocolo-acne.jpg", alt: "Registro de protocolo para pele acneica", caption: "Protocolo personalizado", category: "Pele" },
  { src: null, file: "design-sobrancelhas.jpg", alt: "Resultado de design de sobrancelhas", caption: "Design de sobrancelhas", category: "Olhar" },
  { src: null, file: "micropigmentacao.jpg", alt: "Registro de micropigmentação", caption: "Micropigmentação", category: "Olhar" },
  { src: null, file: "lavieen.jpg", alt: "Registro de sessão ou equipamento Lavieen", caption: "Lavieen", category: "Tecnologia" },
  { src: null, file: "preparacao-noiva.jpg", alt: "Preparação de pele para noiva", caption: "Preparação para noivas", category: "Momentos" },
];

export const galleryVideos = [
  { src: null, file: "video-01-rotina-na-clinica.mp4", title: "Um dia de cuidado", caption: "Bastidores da clínica e da rotina de atendimento." },
  { src: null, file: "video-02-limpeza-de-pele.mp4", title: "Cuidado em movimento", caption: "Um registro curto de um cuidado facial." },
  { src: null, file: "video-03-dicas-de-skincare.mp4", title: "Dicas para a sua pele", caption: "Orientações de skincare compartilhadas pela profissional." },
];

export const imagePath = image;
export const videoPath = video;
