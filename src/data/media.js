const image = (file) => `${import.meta.env.BASE_URL}images/${file}`;
const video = (file) => `${import.meta.env.BASE_URL}videos/${file}`;

// Replace these planned file names with Eleiza's approved media when supplied.
export const workCarouselItems = [
  { src: image("Registro de um cuidado facial.jpg"), file: "Registro de um cuidado facial.jpg", alt: "Eleiza realizando um cuidado facial com equipamento", category: "Cuidado facial", title: "Cuidado com intenção.", description: "Um registro do atendimento e da atenção dedicada a cada etapa do cuidado." },
  { type: "video", src: video("Lavieen.mp4"), file: "Lavieen.mp4", alt: "Vídeo sobre o cuidado Lavieen", category: "Tecnologia facial", title: "Lavieen em foco.", description: "Conheça um pouco mais sobre a tecnologia e os cuidados apresentados pela Eleiza." },
  { src: image("limpeza-de-pele-01.jpg"), file: "limpeza-de-pele-01.jpg", alt: "Procedimento facial realizado por Eleiza", category: "Limpeza de pele", title: "Um respiro para a sua pele.", description: "Cuidado facial realizado com atenção à avaliação e às necessidades de cada cliente." },
  { type: "video", src: video("Pele iluminada.mp4"), file: "Pele iluminada.mp4", alt: "Vídeo sobre cuidados para uma pele iluminada", category: "Cuidados com a pele", title: "Pele iluminada.", description: "Um conteúdo em movimento sobre os cuidados compartilhados pela profissional." },
  { src: image("Resultado de design de sobrancelhas.jpg"), file: "Resultado de design de sobrancelhas.jpg", alt: "Antes e depois de design de sobrancelhas", category: "Olhar", title: "Detalhes que respeitam seus traços.", description: "Um resultado de design de sobrancelhas apresentado pela profissional." },
  { type: "video", src: video("Preparação de pele para um casamento.mp4"), file: "Preparação de pele para um casamento.mp4", alt: "Vídeo sobre preparação de pele para casamento", category: "Preparação especial", title: "Preparação para um casamento.", description: "Um registro de preparação para uma ocasião especial, com cuidado em cada etapa." },
  { src: image("preparacao-noiva.jpg"), file: "preparacao-noiva.jpg", alt: "Noiva pronta para o casamento", category: "Noivas", title: "Preparação com carinho.", description: "Um retrato de um momento especial compartilhado no portfólio." },
  { type: "video", src: video("Protocolo personalizado.mp4"), file: "Protocolo personalizado.mp4", alt: "Vídeo sobre protocolo personalizado de cuidados", category: "Atendimento personalizado", title: "Cada pele, um cuidado.", description: "A importância de considerar as necessidades individuais em cada protocolo." },
];

export const galleryPhotos = [
  { src: image("Eleiza.jpg"), file: "Eleiza.jpg", alt: "Eleiza sorrindo em um retrato profissional", caption: "Eleiza Guedes", category: "Sobre" },
  { src: image("eleiza-retrato.jpg"), file: "eleiza-retrato.jpg", alt: "Eleiza em seu espaço de atendimento", caption: "Um espaço de cuidado", category: "Sobre" },
  { src: image("Registro de um cuidado facial.jpg"), file: "Registro de um cuidado facial.jpg", alt: "Eleiza realizando um procedimento facial", caption: "Cuidado facial", category: "Pele" },
  { src: image("limpeza-de-pele-01.jpg"), file: "limpeza-de-pele-01.jpg", alt: "Limpeza de pele com equipamento", caption: "Limpeza de pele", category: "Pele" },
  { src: image("Design de sobrancelhas.jpg"), file: "Design de sobrancelhas.jpg", alt: "Antes e depois de design de sobrancelhas", caption: "Design de sobrancelhas", category: "Olhar" },
  { src: image("Resultado de design de sobrancelhas.jpg"), file: "Resultado de design de sobrancelhas.jpg", alt: "Resultado de cuidado com as sobrancelhas", caption: "Olhar em evidência", category: "Olhar" },
  { src: image("Micropigmentação.jpg"), file: "Micropigmentação.jpg", alt: "Resultados de micropigmentação de sobrancelhas", caption: "Micropigmentação", category: "Olhar" },
  { src: image("preparacao-noiva.jpg"), file: "preparacao-noiva.jpg", alt: "Noiva com produção finalizada", caption: "Um dia especial", category: "Momentos" },
];

export const galleryVideos = [
  { src: video("VÍDEO 01.mp4"), file: "VÍDEO 01.mp4", title: "Bastidores da clínica", caption: "Um registro em vídeo do dia a dia da profissional." },
  { src: video("VÍDEO 02.mp4"), file: "VÍDEO 02.mp4", title: "Um cuidado em movimento", caption: "Acompanhe um pouco da rotina de atendimento." },
  { src: video("VÍDEO 03.mp4"), file: "VÍDEO 03.mp4", title: "Dica para a sua pele", caption: "Conteúdo em vídeo compartilhado pela Eleiza." },
];

export const galleryContent = [
  ...galleryPhotos.map((item) => ({ type: "photo", ...item })),
  ...galleryVideos.map((item) => ({ type: "video", ...item })),
  ...workCarouselItems.filter((item) => item.type === "video").map((item) => ({
    type: "video",
    src: item.src,
    file: item.file,
    title: item.title,
    caption: item.description,
  })),
];

export const imagePath = image;
export const videoPath = video;
