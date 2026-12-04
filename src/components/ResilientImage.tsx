import { useState } from 'react';
import { ScanLine } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  imgStyle?: React.CSSProperties;
  draggable?: boolean;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = 'w-full h-full object-cover',
  imgStyle,
  draggable = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-100 via-slate-200/80 to-amber-50/70 text-slate-600 p-6 text-center"
      >
        <ScanLine className="w-8 h-8 text-amber-600" aria-hidden="true" />
        <p className="text-sm font-medium text-slate-700 max-w-xs">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      draggable={draggable}
      style={imgStyle}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
