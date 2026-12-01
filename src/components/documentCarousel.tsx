import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { LuFileText } from 'react-icons/lu';

interface DocumentCarouselProps {
  documents: string[];
  title: string;
}

export function DocumentCarousel({ documents, title }: DocumentCarouselProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function openCarousel() {
    setActiveIndex(0);
    dialogRef.current?.showModal();
  }

  function closeCarousel() {
    dialogRef.current?.close();
  }

  function moveImage(direction: -1 | 1) {
    setActiveIndex((currentIndex) => (
      (currentIndex + direction + documents.length) % documents.length
    ));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      moveImage(-1);
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      moveImage(1);
    }
  }

  return (
    <>
      <button
        className="documents-button mt-5"
        type="button"
        aria-label={`Docs for ${title}`}
        onClick={openCarousel}
      >
        <LuFileText size="1.25em" aria-hidden="true" focusable="false" />
        Docs
      </button>
      <dialog
        ref={dialogRef}
        className="document-dialog"
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeCarousel();
        }}
        onKeyDown={handleKeyDown}
      >
        <div className="document-dialog-content">
          <header className="document-dialog-header">
            <h2 id={titleId} className="document-dialog-title">{title}</h2>
            <button
              className="document-dialog-close"
              type="button"
              aria-label="Close documents"
              onClick={closeCarousel}
              autoFocus
            >
              <span aria-hidden="true">×</span>
            </button>
          </header>
          <div className={`document-carousel${documents.length === 1 ? ' document-carousel--single' : ''}`}>
            {documents.length > 1 && (
              <button
                className="document-carousel-control"
                type="button"
                aria-label="Previous image"
                onClick={() => moveImage(-1)}
              >
                <span aria-hidden="true">←</span>
              </button>
            )}
            <figure className="document-image-frame">
              <img
                className="document-image"
                src={documents[activeIndex]}
                alt={`Document ${activeIndex + 1} for ${title}`}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="document-carousel-position" aria-live="polite">
                {activeIndex + 1} / {documents.length}
              </figcaption>
            </figure>
            {documents.length > 1 && (
              <button
                className="document-carousel-control"
                type="button"
                aria-label="Next image"
                onClick={() => moveImage(1)}
              >
                <span aria-hidden="true">→</span>
              </button>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
