import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  aspectClass: string;
  caption?: string;
}

export function EditorialImage({ src, alt, aspectClass, caption }: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full ${aspectClass} bg-surface-container-low border border-outline-variant flex flex-col items-center justify-center gap-3 p-6 text-center`}
        role="img"
        aria-label={alt}
      >
        <Utensils className="w-6 h-6 text-outline" strokeWidth={1.25} aria-hidden="true" />
        <p className="font-body text-body-sm text-on-surface-variant max-w-xs">
          {caption || alt}
        </p>
      </div>
    );
  }

  return (
    <div className={`w-full ${aspectClass} bg-surface-container-low overflow-hidden`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover rounded-none transition-transform duration-700 ease-out hover:scale-[1.02]"
      />
    </div>
  );
}
