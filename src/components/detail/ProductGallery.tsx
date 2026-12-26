import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Box,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type {
  Product,
  ProductGalleryImage,
  ProductImageViewType,
} from '../../types/product';
import { formatProductCode } from '../../utils/formatters';
import { ProductImage } from '../common/ProductImage';

interface ProductGalleryProps {
  product: Product;
}

type ZoomLevel = 1 | 1.5 | 2;

const ZOOM_LEVELS: readonly ZoomLevel[] = [1, 1.5, 2];

const VIEW_TYPE_LABELS: Record<ProductImageViewType, string> = {
  genel: 'Genel Bakış',
  detay: 'Detay & Varyant',
  uretim: 'Üretim & Kalite',
  uygulama: 'Uygulama',
};

interface ThumbnailImageProps {
  src: string;
  alt: string;
  viewType: ProductImageViewType;
}

const ThumbnailImage: React.FC<ThumbnailImageProps> = ({
  src,
  alt,
  viewType,
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div className="blueprint-grid flex h-full w-full flex-col items-center justify-center gap-1 p-1.5 text-center">
        <Box className="h-4 w-4 text-slate-400" strokeWidth={1.6} aria-hidden="true" />
        <span className="truncate text-[10px] font-medium text-slate-500">
          {VIEW_TYPE_LABELS[viewType]}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src ? `${import.meta.env.BASE_URL}${src.replace(/^\//, '')}` : ''}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setHasError(true)}
      className="h-full w-full bg-slate-50 object-contain"
    />
  );
};

interface LightboxImageProps {
  productId: string;
  src: string;
  alt: string;
  zoomLevel: ZoomLevel;
  onCycleZoom: () => void;
}

const LightboxImage: React.FC<LightboxImageProps> = ({
  productId,
  src,
  alt,
  zoomLevel,
  onCycleZoom,
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const expectedFilename = src.split('/').pop() || `${productId}.jpeg`;

  if (!src || hasError) {
    return (
      <div className="blueprint-grid m-auto flex aspect-[3/2] max-h-[75vh] w-full max-w-4xl flex-col items-center justify-center rounded-md border border-slate-700 p-8 text-center">
        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-500">
          <Box className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" />
        </div>
        <span className="font-mono tabular-nums rounded border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-700">
          {formatProductCode(productId)}
        </span>
        <p className="mt-2.5 max-w-lg text-sm font-medium text-slate-700">{alt}</p>
        <span className="mt-1.5 font-mono text-xs text-slate-500">
          {expectedFilename}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src ? `${import.meta.env.BASE_URL}${src.replace(/^\//, '')}` : ''}
      alt={alt}
      onClick={onCycleZoom}
      onError={() => setHasError(true)}
      title={
        zoomLevel === 1
          ? 'Yakınlaştırmak için tıklayın'
          : zoomLevel === 1.5
            ? '2x yakınlaştırmak için tıklayın'
            : '1x görünümüne dönmek için tıklayın'
      }
      style={
        zoomLevel > 1
          ? { height: `${Math.round(75 * zoomLevel)}vh`, width: 'auto' }
          : undefined
      }
      className={
        zoomLevel === 1
          ? 'm-auto max-h-[75vh] w-auto max-w-full cursor-zoom-in rounded-md bg-slate-100 object-contain'
          : 'm-auto max-w-none cursor-zoom-out rounded-md bg-slate-100 object-contain'
      }
    />
  );
};

export const ProductGallery: React.FC<ProductGalleryProps> = ({ product }) => {
  const images = useMemo<ProductGalleryImage[]>(() => {
    if (product.galleryImages && product.galleryImages.length > 0) {
      return product.galleryImages;
    }
    return [
      {
        src: product.imagePath,
        caption: product.name,
        viewType: 'genel',
      },
    ];
  }, [product.galleryImages, product.imagePath, product.name]);

  const printImage = useMemo<ProductGalleryImage>(() => {
    return images.find((item) => item.viewType === 'genel') ?? images[0];
  }, [images]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState<ZoomLevel>(1);

  useEffect(() => {
    setActiveIndex(0);
    setIsLightboxOpen(false);
    setZoomLevel(1);
  }, [product.id]);

  useEffect(() => {
    setZoomLevel(1);
  }, [isLightboxOpen, activeIndex]);

  const safeIndex = activeIndex < images.length ? activeIndex : 0;
  const activeImage = images[safeIndex];
  const hasMultiple = images.length > 1;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const zoomIn = useCallback(() => {
    setZoomLevel((prev) => {
      const idx = ZOOM_LEVELS.indexOf(prev);
      return idx < ZOOM_LEVELS.length - 1 ? ZOOM_LEVELS[idx + 1] : prev;
    });
  }, []);

  const zoomOut = useCallback(() => {
    setZoomLevel((prev) => {
      const idx = ZOOM_LEVELS.indexOf(prev);
      return idx > 0 ? ZOOM_LEVELS[idx - 1] : prev;
    });
  }, []);

  const cycleZoom = useCallback(() => {
    setZoomLevel((prev) => {
      const idx = ZOOM_LEVELS.indexOf(prev);
      return ZOOM_LEVELS[(idx + 1) % ZOOM_LEVELS.length];
    });
  }, []);

  useEffect(() => {
    if (!isLightboxOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLightboxOpen(false);
      } else if (event.key === 'ArrowLeft' && hasMultiple) {
        goPrev();
      } else if (event.key === 'ArrowRight' && hasMultiple) {
        goNext();
      } else if (event.key === '+' || event.key === '=') {
        event.preventDefault();
        zoomIn();
      } else if (event.key === '-' || event.key === '_') {
        event.preventDefault();
        zoomOut();
      } else if (event.key === '0') {
        event.preventDefault();
        setZoomLevel(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen, hasMultiple, goPrev, goNext, zoomIn, zoomOut]);

  return (
    <div className="space-y-2.5">
      {/* Yazdırma modunda yalnızca ana / ilk 'genel' görsel gösterilir */}
      <div className="hidden print:block">
        <ProductImage
          id={product.id}
          name={product.name}
          imagePath={printImage.src}
          aspectClassName="aspect-[3/2]"
          className="rounded-md"
          priority={true}
        />
      </div>

      {/* Etkileşimli 3:2 görsel sahnesi */}
      <div className="overflow-hidden rounded-md border border-slate-200/90 bg-white shadow-sm print:hidden">
        <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-2">
          <span className="inline-flex items-center rounded border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
            {VIEW_TYPE_LABELS[activeImage.viewType]}
          </span>

          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            aria-label="Tam ekran büyüt"
            className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-800 transition-colors hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700"
          >
            <Maximize2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Büyüt</span>
          </button>
        </div>

        <div className="group relative">
          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            aria-label={`${activeImage.caption} — görseli tam ekran büyüt`}
            className="block w-full cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-700"
          >
            <ProductImage
              id={product.id}
              name={product.name}
              imagePath={activeImage.src}
              aspectClassName="aspect-[3/2]"
              className="border-0"
              priority={safeIndex === 0}
            />
          </button>

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Önceki görsel"
                className="absolute left-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-slate-300 bg-white/90 text-slate-800 backdrop-blur-sm transition-colors hover:border-blue-300 hover:bg-white hover:text-blue-700"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Sonraki görsel"
                className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-slate-300 bg-white/90 text-slate-800 backdrop-blur-sm transition-colors hover:border-blue-300 hover:bg-white hover:text-blue-700"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-3 py-2">
          <p className="truncate text-xs font-medium text-slate-700">
            {activeImage.caption}
          </p>
          <span className="font-mono tabular-nums shrink-0 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[11px] font-semibold text-slate-600">
            {safeIndex + 1} / {images.length}
          </span>
        </div>
      </div>

      {/* Tıklanabilir küçük resim şeridi */}
      {hasMultiple && (
        <div
          className="grid grid-cols-3 gap-2.5 print:hidden"
          role="group"
          aria-label="Ürün görsel galerisi"
        >
          {images.map((image, index) => {
            const isActive = index === safeIndex;
            return (
              <button
                key={`${image.src}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`${VIEW_TYPE_LABELS[image.viewType]}: ${image.caption}`}
                aria-current={isActive ? 'true' : undefined}
                className={`group relative overflow-hidden rounded-md border bg-slate-50 shadow-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                  isActive
                    ? 'border-blue-700 ring-2 ring-blue-700'
                    : 'border-slate-200/90 opacity-85 hover:border-slate-400 hover:opacity-100'
                }`}
              >
                <div className="aspect-[3/2] w-full overflow-hidden">
                  <ThumbnailImage
                    src={image.src}
                    alt={image.caption}
                    viewType={image.viewType}
                  />
                </div>
                <span
                  className={`block truncate border-t px-1.5 py-1 text-center text-[10px] font-medium ${
                    isActive
                      ? 'border-blue-200 bg-blue-50 text-blue-800'
                      : 'border-slate-200 bg-white text-slate-600 group-hover:text-slate-900'
                  }`}
                >
                  {VIEW_TYPE_LABELS[image.viewType]}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Tam ekran Lightbox modal */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} — ${activeImage.caption}`}
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-slate-950/90 p-4 backdrop-blur-sm sm:p-6 print:hidden"
        >
          <div
            className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="font-mono tabular-nums shrink-0 rounded border border-white/20 bg-white/10 px-2 py-0.5 text-xs font-semibold text-white">
                {formatProductCode(product.id)}
              </span>
              <span className="shrink-0 rounded bg-blue-700/90 px-2 py-0.5 text-xs font-medium text-white">
                {VIEW_TYPE_LABELS[activeImage.viewType]}
              </span>
              <span className="font-mono tabular-nums shrink-0 text-xs font-medium text-slate-300">
                {safeIndex + 1} / {images.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div
                className="flex items-center gap-1 rounded-md border border-white/20 bg-white/10 p-0.5"
                role="group"
                aria-label="Yakınlaştırma seviyesi"
              >
                <button
                  type="button"
                  onClick={zoomOut}
                  disabled={zoomLevel === 1}
                  aria-label="Uzaklaştır"
                  className="inline-flex h-7 w-7 items-center justify-center rounded text-white transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                {ZOOM_LEVELS.map((level) => {
                  const isActive = zoomLevel === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setZoomLevel(level)}
                      aria-pressed={isActive}
                      className={`font-mono tabular-nums rounded px-2 py-1 text-[11px] font-semibold transition-colors ${
                        isActive
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-200 hover:bg-white/15'
                      }`}
                    >
                      {level}x
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={zoomIn}
                  disabled={zoomLevel === 2}
                  aria-label="Yakınlaştır"
                  className="inline-flex h-7 w-7 items-center justify-center rounded text-white transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Tam ekran görünümü kapat"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            className="relative mx-auto flex w-full max-w-6xl flex-1 items-center justify-center overflow-hidden py-4"
            onClick={(event) => event.stopPropagation()}
          >
            {hasMultiple && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Önceki görsel"
                className="absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-900/80 text-white transition-colors hover:bg-slate-800 sm:left-2"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}

            <div className="flex max-h-[76vh] w-full items-center justify-center overflow-auto px-12">
              <LightboxImage
                productId={product.id}
                src={activeImage.src}
                alt={activeImage.caption}
                zoomLevel={zoomLevel}
                onCycleZoom={cycleZoom}
              />
            </div>

            {hasMultiple && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Sonraki görsel"
                className="absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-900/80 text-white transition-colors hover:bg-slate-800 sm:right-2"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            className="mx-auto flex w-full max-w-4xl flex-col items-center gap-1 text-center"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="text-sm font-medium text-white">{activeImage.caption}</p>
            <p className="text-[11px] text-slate-400">
              {hasMultiple
                ? 'Esc: Kapat · Sol/Sağ ok: Geçiş · +/-/0 veya tıklama: Yakınlaştırma'
                : 'Esc: Kapat · +/-/0 veya tıklama: Yakınlaştırma'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
