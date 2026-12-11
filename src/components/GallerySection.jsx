import { useEffect, useRef, useState } from "react";
import { galleryContent, galleryPhotos } from "../data/media.js";
import SectionHeading from "./SectionHeading.jsx";

function PhotoCard({ item, index, onOpen }) {
  return (
    <figure className="gallery-card gallery-photo-card" data-reveal>
      <div className="gallery-image-frame">
        {item.src ? <button className="gallery-image-trigger" type="button" onClick={onOpen} aria-label={`Ampliar imagem: ${item.caption}`}>
          <img src={item.src} alt={item.alt} loading="lazy" />
          <span className="gallery-image-hint" aria-hidden="true">Ampliar ⤢</span>
        </button> : <div className="media-placeholder media-placeholder-gallery"><span>FOTO {String(index + 1).padStart(2, "0")} · {item.category}</span><strong>{item.caption}</strong><small>Coloque o arquivo em public/images/{item.file}</small></div>}
      </div>
      <figcaption><span>{item.category} · {String(index + 1).padStart(2, "0")}</span><strong>{item.caption}</strong></figcaption>
    </figure>
  );
}

function VideoCard({ item, index }) {
  const videoRef = useRef(null);
  const keepExpandedUntilRef = useRef(0);
  const [isExpanded, setIsExpanded] = useState(false);

  function preserveExpandedForControls(event) {
    const video = videoRef.current;
    if (!video) return;

    const bounds = video.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const inControlBar = y >= bounds.height - 58;
    const isPauseButton = inControlBar && x <= bounds.width * 0.14;

    if (inControlBar && !isPauseButton) {
      keepExpandedUntilRef.current = performance.now() + 1400;
    }
  }

  function handlePause() {
    const video = videoRef.current;
    if (video?.seeking || performance.now() < keepExpandedUntilRef.current) return;
    setIsExpanded(false);
  }

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape" && isExpanded) videoRef.current?.pause();
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isExpanded]);

  return (
    <figure className={`gallery-card gallery-video-card${isExpanded ? " is-expanded" : ""}`} data-reveal>
      <div className="gallery-video-frame">{item.src ? <video ref={videoRef} controls controlsList="nofullscreen" playsInline preload="metadata" aria-label={item.title} onPointerDownCapture={preserveExpandedForControls} onPlay={() => setIsExpanded(true)} onSeeking={() => { keepExpandedUntilRef.current = performance.now() + 1400; }} onPause={handlePause} onEnded={() => setIsExpanded(false)}><source src={item.src} type="video/mp4" />Seu navegador não consegue reproduzir este vídeo.</video> : <div className="media-placeholder media-placeholder-video"><span>VÍDEO {String(index + 1).padStart(2, "0")}</span><strong>{item.title}</strong><small>Coloque o arquivo em public/videos/{item.file}</small></div>}</div>
      <figcaption><span>Vídeo · {String(index + 1).padStart(2, "0")}</span><strong>{item.title}</strong><p>{item.caption}</p></figcaption>
    </figure>
  );
}

export default function GallerySection() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);
  const lightboxRef = useRef(null);
  const activePhoto = activePhotoIndex === null ? null : galleryPhotos[activePhotoIndex];

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (activePhoto && !dialog.open) dialog.showModal();
    if (!activePhoto && dialog.open) dialog.close();
  }, [activePhoto]);

  function showAdjacentPhoto(direction) {
    setActivePhotoIndex((current) => (current + direction + galleryPhotos.length) % galleryPhotos.length);
  }

  return (
    <section className="gallery-section section-wrap" id="galeria" aria-labelledby="gallery-title">
      <SectionHeading titleId="gallery-title" eyebrow="Registros de cuidado" title="Beleza nos detalhes." description="Um espaço para mostrar os resultados, os bastidores e o jeito de cuidar da Eleiza." />
      <div className="gallery-subheading"><span>01</span><h3>Conteúdos</h3><p>Fotos e vídeos de tratamentos, bastidores e resultados.</p></div>
      <div className="gallery-grid">{galleryContent.map((item, index) => item.type === "video"
        ? <VideoCard key={item.file} item={item} index={galleryContent.slice(0, index + 1).filter((contentItem) => contentItem.type === "video").length - 1} />
        : <PhotoCard key={item.file} item={item} index={galleryPhotos.findIndex((photoItem) => photoItem.file === item.file)} onOpen={() => setActivePhotoIndex(galleryPhotos.findIndex((photoItem) => photoItem.file === item.file))} />)}</div>
      <dialog
        className="gallery-lightbox"
        ref={lightboxRef}
        aria-label="Imagem ampliada"
        onClose={() => setActivePhotoIndex(null)}
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      >
        {activePhoto && (
          <div className="gallery-lightbox-content">
            <button className="gallery-lightbox-close" type="button" onClick={() => lightboxRef.current?.close()} aria-label="Fechar imagem ampliada">×</button>
            <button className="gallery-lightbox-nav gallery-lightbox-prev" type="button" onClick={() => showAdjacentPhoto(-1)} aria-label="Imagem anterior">←</button>
            <img src={activePhoto.src} alt={activePhoto.alt} />
            <button className="gallery-lightbox-nav gallery-lightbox-next" type="button" onClick={() => showAdjacentPhoto(1)} aria-label="Próxima imagem">→</button>
            <p>{activePhoto.caption} <span>· {String(activePhotoIndex + 1).padStart(2, "0")} / {String(galleryPhotos.length).padStart(2, "0")}</span></p>
          </div>
        )}
      </dialog>
    </section>
  );
}
