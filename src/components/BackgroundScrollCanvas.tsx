import { useCallback, useEffect, useRef, useState } from 'react';

const FRAME_COUNT = 300;
const DESKTOP_BREAKPOINT = 1024;

type QualityMode = 'mobile' | '4k';

const frameUrl = (index: number, quality: QualityMode) => {
  const frame = String(index + 1).padStart(3, '0');
  return quality === '4k'
    ? `/backgrounds/4k/ezgif-frame-${frame}.jpg`
    : `/ezgif-antunesadv/ezgif-frame-${frame}.jpg`;
};

export default function BackgroundScrollCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const requestedRef = useRef<Set<number>>(new Set());
  const qualityRef = useRef<QualityMode>('mobile');
  const targetFrameRef = useRef(0);
  const renderedFrameRef = useRef(0);
  const loadGenerationRef = useRef(0);
  const readyRef = useRef(false);
  const [ready, setReady] = useState(false);

  const getQualityMode = useCallback((): QualityMode => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    return window.innerWidth >= DESKTOP_BREAKPOINT && !connection?.saveData ? '4k' : 'mobile';
  }, []);

  const requestFrame = useCallback((index: number, priority = false) => {
    const rawIndex = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(index)));
    const normalizedIndex = qualityRef.current === '4k' ? Math.min(297, Math.round(rawIndex / 3) * 3) : rawIndex;
    if (requestedRef.current.has(normalizedIndex)) return;

    requestedRef.current.add(normalizedIndex);
    const generation = loadGenerationRef.current;
    const image = new Image();
    image.decoding = 'async';
    image.fetchPriority = priority ? 'high' : 'low';
    image.src = frameUrl(normalizedIndex, qualityRef.current);
    image.onload = () => {
      if (generation !== loadGenerationRef.current) return;
      imagesRef.current.set(normalizedIndex, image);
      if (!readyRef.current) {
        readyRef.current = true;
        setReady(true);
      }
    };
    image.onerror = () => requestedRef.current.delete(normalizedIndex);
  }, []);

  const warmFrameWindow = useCallback((center: number) => {
    requestFrame(center, true);
    const isMobile = qualityRef.current === 'mobile';
    const radius = isMobile ? 7 : 18;
    const stride = isMobile ? 2 : 3;

    for (let distance = stride; distance <= radius; distance += stride) {
      requestFrame(center + distance);
      requestFrame(center - distance);
    }
  }, [requestFrame]);

  const renderFrame = useCallback((targetIndex: number) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { alpha: false });
    if (!canvas || !context || imagesRef.current.size === 0) return;

    const rawTarget = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(targetIndex)));
    const normalizedTarget = qualityRef.current === '4k' ? Math.min(297, Math.round(rawTarget / 3) * 3) : rawTarget;
    let image = imagesRef.current.get(normalizedTarget);
    if (!image) {
      for (let distance = 1; distance < FRAME_COUNT && !image; distance += 1) {
        image = imagesRef.current.get(normalizedTarget - distance) ?? imagesRef.current.get(normalizedTarget + distance);
      }
    }
    if (!image?.naturalWidth) return;

    const cssWidth = window.innerWidth;
    const cssHeight = window.innerHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, qualityRef.current === '4k' ? 2 : 1.35);
    const width = Math.round(cssWidth * pixelRatio);
    const height = Math.round(cssHeight * pixelRatio);

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${cssHeight}px`;
    }

    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = 'high';
    const imageRatio = image.naturalWidth / image.naturalHeight;
    const canvasRatio = width / height;
    const drawWidth = canvasRatio > imageRatio ? width : height * imageRatio;
    const drawHeight = canvasRatio > imageRatio ? width / imageRatio : height;

    context.fillStyle = '#070c17';
    context.fillRect(0, 0, width, height);
    context.drawImage(image, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);
  }, []);

  useEffect(() => {
    const resetSource = () => {
      const nextQuality = getQualityMode();
      if (qualityRef.current === nextQuality && requestedRef.current.size > 0) return;
      qualityRef.current = nextQuality;
      loadGenerationRef.current += 1;
      imagesRef.current.clear();
      requestedRef.current.clear();
      readyRef.current = false;
      setReady(false);
      warmFrameWindow(targetFrameRef.current);
    };

    resetSource();
    window.addEventListener('resize', resetSource);
    return () => window.removeEventListener('resize', resetSource);
  }, [getQualityMode, warmFrameWindow]);

  useEffect(() => {
    let animationFrame: number;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animate = () => {
      const difference = targetFrameRef.current - renderedFrameRef.current;
      if (Math.abs(difference) > 0.02) {
        renderedFrameRef.current += difference * (reducedMotion ? 0.34 : 0.18);
        const frame = Math.round(renderedFrameRef.current);
        warmFrameWindow(frame);
        renderFrame(frame);
      }
      animationFrame = requestAnimationFrame(animate);
    };

    if (ready) {
      renderFrame(renderedFrameRef.current);
      animationFrame = requestAnimationFrame(animate);
    }
    return () => cancelAnimationFrame(animationFrame);
  }, [ready, renderFrame, warmFrameWindow]);

  useEffect(() => {
    let scrollFrame: number | null = null;
    const updateTarget = () => {
      if (scrollFrame !== null) return;
      scrollFrame = requestAnimationFrame(() => {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
        targetFrameRef.current = progress * (FRAME_COUNT - 1);
        warmFrameWindow(targetFrameRef.current);
        scrollFrame = null;
      });
    };
    const redraw = () => renderFrame(renderedFrameRef.current);

    window.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', redraw);
    updateTarget();
    return () => {
      window.removeEventListener('scroll', updateTarget);
      window.removeEventListener('resize', redraw);
      if (scrollFrame !== null) cancelAnimationFrame(scrollFrame);
    };
  }, [renderFrame, warmFrameWindow]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#070c17]">
      <canvas
        ref={canvasRef}
        className="h-full w-full"
        style={{ opacity: ready ? 1 : 0, transition: 'opacity 600ms ease' }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[#070c17]/55 sm:bg-[#070c17]/50" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#070c17]/20 via-transparent to-[#070c17]/55" />
    </div>
  );
}
