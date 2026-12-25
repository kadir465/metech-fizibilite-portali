import React, { useEffect, useState } from 'react';
import { Box } from 'lucide-react';
import { formatProductCode } from '../../utils/formatters';

interface ProductImageProps {
  id: string;
  name: string;
  imagePath: string;
  aspectClassName?: string;
  className?: string;
  priority?: boolean;
  fit?: 'contain' | 'cover';
}

export const ProductImage: React.FC<ProductImageProps> = ({
  id,
  name,
  imagePath,
  aspectClassName = 'aspect-[3/2]',
  className = '',
  priority = false,
  fit = 'contain',
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [imagePath]);

  const expectedFilename = imagePath.split('/').pop() || `${id}.png`;
  const showFallback = !imagePath || hasError;
  const resolvedSrc = imagePath
    ? `${import.meta.env.BASE_URL}${imagePath.replace(/^\//, '')}`
    : '';

  return (
    <div
      className={`relative w-full overflow-hidden border border-slate-200 bg-slate-50 ${aspectClassName} ${className}`}
    >
      {showFallback ? (
        <div className="blueprint-grid flex h-full w-full flex-col items-center justify-center p-4 text-center">
          <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-500">
            <Box className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          </div>
          <span className="font-mono tabular-nums rounded border border-slate-200 bg-white/90 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-slate-700">
            {formatProductCode(id)}
          </span>
          <p className="mt-2 line-clamp-2 max-w-[90%] text-xs font-medium leading-snug text-slate-700">
            {name}
          </p>
          <span className="mt-1.5 max-w-[92%] truncate font-mono text-[10px] text-slate-500">
            {expectedFilename}
          </span>
        </div>
      ) : (
        <img
          src={resolvedSrc}
          alt={name}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setHasError(true)}
          className={`h-full w-full bg-slate-50 ${fit === 'cover' ? 'object-cover' : 'object-contain'}`}
        />
      )}
    </div>
  );
};
