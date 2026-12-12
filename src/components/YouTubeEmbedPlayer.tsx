import React, { useEffect, useRef, useState } from 'react';

interface YouTubeEmbedPlayerProps {
  embedUrl: string;
  title: string;
  videoId?: string;
  className?: string;
  immediate?: boolean;
}

function extractVideoIdFromEmbed(embedUrl: string): string | undefined {
  const match = embedUrl.match(/\/embed\/([A-Za-z0-9_-]{6,20})/);
  return match?.[1];
}

function normalizeEmbedSrc(embedUrl: string): string {
  if (embedUrl.includes('rel=0')) return embedUrl;
  return `${embedUrl}${embedUrl.includes('?') ? '&' : '?'}rel=0&modestbranding=1`;
}

export const YouTubeEmbedPlayer: React.FC<YouTubeEmbedPlayerProps> = ({
  embedUrl,
  title,
  videoId,
  className = 'aspect-video w-full border-0 bg-black',
  immediate = false,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldMountIframe, setShouldMountIframe] = useState(
    () => immediate || typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    if (shouldMountIframe) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldMountIframe(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMountIframe(true);
          observer.disconnect();
        }
      },
      { rootMargin: '60px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldMountIframe]);

  const resolvedId = videoId || extractVideoIdFromEmbed(embedUrl);
  const src = normalizeEmbedSrc(embedUrl);

  return (
    <div ref={containerRef} className="w-full overflow-hidden bg-black">
      {shouldMountIframe ? (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className={className}
        />
      ) : (
        <div className={`${className} relative flex items-center justify-center bg-[#141614]`}>
          {resolvedId && (
            <img
              src={`https://i.ytimg.com/vi/${resolvedId}/hqdefault.jpg`}
              alt={title}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover opacity-80"
            />
          )}
        </div>
      )}
    </div>
  );
};
