import { useCallback, useEffect, useRef, useState } from 'react';

const FRAME_COUNT = 300;

export default function BackgroundScrollCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const loadedRef = useRef<Set<number>>(new Set());
  const targetFrameRef = useRef(0);
  const renderedFrameRef = useRef(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const images: HTMLImageElement[] = new Array(FRAME_COUNT);
    loadedRef.current.clear();

    for (let i = 1; i <= FRAME_COUNT; i += 1) {
      const padded = String(i).padStart(3, '0');
      const image = new Image();
      const index = i - 1;
      image.src = `/ezgif-antunesadv/ezgif-frame-${padded}.jpg`;
      image.onload = () => {
        loadedRef.current.add(index);
        if (index === 0) setReady(true);
      };
      images[index] = image;
    }

    imagesRef.current = images;
  }, []);

  const renderFrame = useCallback((targetIndex: number) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    let frameIndex = Math.max(0, Math.min(FRAME_COUNT - 1, targetIndex));
    while (frameIndex > 0 && !loadedRef.current.has(frameIndex)) frameIndex -= 1;

    const image = imagesRef.current[frameIndex];
    if (!image?.complete || !image.naturalWidth) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    const imageRatio = image.naturalWidth / image.naturalHeight;
    const canvasRatio = width / height;
    const drawWidth = canvasRatio > imageRatio ? width : height * imageRatio;
    const drawHeight = canvasRatio > imageRatio ? width / imageRatio : height;

    context.clearRect(0, 0, width, height);
    context.drawImage(image, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);
  }, []);

  useEffect(() => {
    if (!ready) return;
    let animationFrame: number;

    const animate = () => {
      const difference = targetFrameRef.current - renderedFrameRef.current;
      if (Math.abs(difference) > 0.01) {
        renderedFrameRef.current += difference * 0.15;
        renderFrame(Math.round(renderedFrameRef.current));
      }
      animationFrame = requestAnimationFrame(animate);
    };

    renderFrame(0);
    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [ready, renderFrame]);

  useEffect(() => {
    if (!ready) return;

    const updateTargetFrame = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      targetFrameRef.current = progress * (FRAME_COUNT - 1);
    };
    const redraw = () => renderFrame(Math.round(renderedFrameRef.current));

    window.addEventListener('scroll', updateTargetFrame, { passive: true });
    window.addEventListener('resize', redraw);
    updateTargetFrame();
    return () => {
      window.removeEventListener('scroll', updateTargetFrame);
      window.removeEventListener('resize', redraw);
    };
  }, [ready, renderFrame]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <canvas
        ref={canvasRef}
        className="h-full w-full object-cover"
        style={{ opacity: ready ? 1 : 0, transition: 'opacity 0.8s ease' }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[#05070d]/55" />
    </div>
  );
}
