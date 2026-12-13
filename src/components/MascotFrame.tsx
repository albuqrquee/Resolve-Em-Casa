import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface MascotFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

export function MascotFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  priority = false,
}: MascotFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-[#0F1E38] shadow-xl shadow-black/30 ring-1 ring-white/10 ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setHasError(true)}
          className="h-full w-full object-cover object-center"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#102E63] to-[#0A1428] p-6 text-center text-white">
          <Wrench className="h-9 w-9 text-[#FBBF24]" aria-hidden="true" />
          <p className="max-w-xs text-sm font-medium text-slate-200">{alt}</p>
        </div>
      )}
    </div>
  );
}
