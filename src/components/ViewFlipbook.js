import React, { useEffect, useRef, useState } from 'react';
import { PageFlip } from 'page-flip';

const ViewFlipbook = ({ pages }) => {
  const bookRef = useRef(null);
  const pageFlipRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let isMounted = true; // 🔐 guard against race conditions
    const container = bookRef.current;

    const cleanup = () => {
      if (pageFlipRef.current) {
        pageFlipRef.current.destroy();
        pageFlipRef.current = null;
      }
      if (container) {
        container.innerHTML = '';
      }
    };

    const renderFlipbook = async () => {
      cleanup(); // 🔁 make sure old one is gone

      try {
        // Preload all images first
        await Promise.all(
          pages.map(
            (src) =>
              new Promise((resolve, reject) => {
                const img = new Image();
                img.src = src;
                img.onload = resolve;
                img.onerror = reject;
              })
          )
        );

        if (!isMounted) return;

        const pageFlip = new PageFlip(container, {
          width: 600,
          height: 850,
          showCover: true,
          useMouseEvents: true,
          maxShadowOpacity: 0.5,
          drawShadow: true,
          startPage: 0,
          usePortrait: false,
          mobileScrollSupport: false,
        });

        pageFlipRef.current = pageFlip;

        const pageElements = pages.map((url, index) => {
          const page = document.createElement('div');
          page.classList.add('page');
          if (index === 0 || index === pages.length - 1) {
            page.classList.add('cover-page');
            page.setAttribute('data-density', 'hard');
          }

          const img = document.createElement('img');
          img.src = url;
          img.alt = `Page ${index + 1}`;
          img.style.width = '100%';
          img.style.height = '100%';
          page.appendChild(img);
          return page;
        });

        pageFlip.loadFromHTML(pageElements);
        setIsLoaded(true);
        console.log(`✅ Flipbook rendered with ${pages.length} pages`);
      } catch (error) {
        console.error('❌ Error rendering flipbook:', error);
      }
    };

    renderFlipbook();

    return () => {
      isMounted = false;
      cleanup(); // 🧹 always cleanup before unmount
    };
  }, [pages]);

  return (
    <div>
      {!isLoaded && <p>Rendering Flipbook...</p>}
      <div
        ref={bookRef}
        className="flipbook-viewer"
        style={{
          margin: '0 auto',
          maxWidth: '90vw',
          width: '600px',
          height: '850px',
        }}
      />
    </div>
  );
};

export default ViewFlipbook;
