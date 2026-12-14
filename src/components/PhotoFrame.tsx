import React, { useEffect, useState } from 'react';
import { Camera } from 'lucide-react';

interface PhotoFrameProps {
  src: string;
  alt: string;
  aspectLabel: string;
  expectedFilename?: string;
  caption?: string;
  fit?: 'cover' | 'contain';
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

/**
 * Renders a real photography <img> slot wired to `public/images/...`.
 * If the local photo has not been added yet, displays a clean Solar Salvador
 * hairline guide showing the exact expected file path and aspect ratio.
 */
export const PhotoFrame: React.FC<PhotoFrameProps> = ({
  src,
  alt,
  aspectLabel,
  expectedFilename,
  caption,
  fit = 'cover',
  className = '',
  imgClassName = '',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const filePathLabel = expectedFilename ?? (src.startsWith('/') ? `public${src}` : src);

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`w-full h-full ${
            fit === 'contain' ? 'object-contain' : 'object-cover'
          } ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={`${alt} — aguardando arquivo ${filePathLabel}`}
          className="w-full h-full flex flex-col items-center justify-center p-5 text-center bg-[#F4FAFE] text-[#0F172A] select-none"
        >
          <div className="w-10 h-10 rounded-full border hairline-border bg-white flex items-center justify-center mb-3 text-[#0284C7]">
            <Camera className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#0284C7] font-semibold tabular-nums">
            Proporção {aspectLabel}
          </div>
          <code className="mt-1.5 px-2.5 py-1 rounded-md bg-white border hairline-border text-[11px] font-mono text-[#0F172A] break-all max-w-full">
            {filePathLabel}
          </code>
          {caption && (
            <p className="mt-2 text-xs text-[#475569] max-w-[28ch] leading-snug">
              {caption}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
