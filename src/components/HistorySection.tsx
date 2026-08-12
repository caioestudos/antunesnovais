import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { Sparkles, TreePine, Award, ChevronDown, Factory, Users, Heart, Shield, Scale, TrendingUp } from 'lucide-react';

interface HistoryCard {
  year: string;
  title: string;
  description: string;
  icon: React.ElementType;
  side: 'left' | 'right';
}

// Institutional cards retained for optional scroll sections.
export const SECTION_1_CARDS: HistoryCard[] = [
  {
    year: 'Serra Talhada',
    title: 'Presença Regional',
    description: 'Escritório sediado em Serra Talhada/PE, com atendimento próximo e orientação jurídica responsável.',
    icon: Sparkles,
    side: 'left',
  },
  {
    year: 'Clareza',
    title: 'Comunicação Direta',
    description: 'Informações claras sobre os caminhos jurídicos disponíveis em cada situação.',
    icon: Factory,
    side: 'right',
  },
  {
    year: 'Proximidade',
    title: 'Atendimento Personalizado',
    description: 'Escuta cuidadosa e acompanhamento individual em todas as etapas do atendimento.',
    icon: Users,
    side: 'left',
  },
];

export const SECTION_2_CARDS: HistoryCard[] = [
  {
    year: 'Previdenciário',
    title: 'Direitos perante o INSS',
    description: 'Orientação em benefícios previdenciários, documentação e análise individual da situação.',
    icon: Scale,
    side: 'left',
  },
  {
    year: 'Imobiliário',
    title: 'Imóveis, Contratos e Distratos',
    description: 'Suporte jurídico em financiamentos, contratos, distratos e demandas relacionadas a imóveis.',
    icon: Shield,
    side: 'right',
  },
  {
    year: 'Público & Aduaneiro',
    title: 'Orientação Especializada',
    description: 'Atuação em questões relacionadas ao setor público, infraestrutura e normas aduaneiras.',
    icon: TrendingUp,
    side: 'left',
  },
];

export const SECTION_3_CARDS: HistoryCard[] = [
  {
    year: 'Técnica',
    title: 'Análise Responsável',
    description: 'Cada demanda recebe uma leitura jurídica atenta às suas particularidades.',
    icon: Users,
    side: 'left',
  },
  {
    year: 'Contato',
    title: 'Canal Direto',
    description: 'Atendimento inicial pelo WhatsApp oficial do escritório.',
    icon: Award,
    side: 'right',
  },
  {
    year: 'Compromisso',
    title: 'Segurança em Cada Etapa',
    description: 'Orientação clara e acompanhamento próximo do início ao encerramento do atendimento.',
    icon: Sparkles,
    side: 'left',
  },
];

interface ScrollAnimationProps {
  id: string;
  folderPath: string;
  filePrefix: string;
  fileExtension: 'jpg' | 'png';
  totalFrames: number;
  badge?: string;
  title?: string;
  subtitle?: string;
  cards?: HistoryCard[];
  heightVh?: number;
  children?: React.ReactNode;
}

export function ScrollAnimationSection({
  id,
  folderPath,
  filePrefix,
  fileExtension,
  totalFrames,
  badge,
  title,
  subtitle,
  cards = [],
  heightVh = 1000,
  children,
}: ScrollAnimationProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const loadedSetRef = useRef<Set<number>>(new Set());

  const targetFrameRef = useRef(0);
  const renderedFrameRef = useRef(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  // Build frame paths memoized
  const framePaths = useMemo(() => {
    const paths: string[] = [];
    for (let i = 1; i <= totalFrames; i++) {
      const padded = String(i).padStart(3, '0');
      paths.push(`/${folderPath}/${filePrefix}-${padded}.${fileExtension}`);
    }
    return paths;
  }, [folderPath, filePrefix, fileExtension, totalFrames]);

  // Progressive preloading
  useEffect(() => {
    const images: HTMLImageElement[] = new Array(totalFrames);
    loadedSetRef.current.clear();

    framePaths.forEach((src, index) => {
      const img = new Image();
      img.src = src;

      const onSettle = () => {
        loadedSetRef.current.add(index);
        if (index === 0) setFirstFrameReady(true);
      };

      img.onload = onSettle;
      img.onerror = onSettle;
      images[index] = img;
    });

    imagesRef.current = images;
  }, [framePaths, totalFrames]);

  // Draw frame on canvas with cover-fit scaling
  const renderFrameIndex = useCallback(
    (targetIndex: number) => {
      if (!canvasRef.current) return;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let frameToRender = Math.max(0, Math.min(totalFrames - 1, targetIndex));
      while (frameToRender > 0 && !loadedSetRef.current.has(frameToRender)) {
        frameToRender--;
      }

      const img = imagesRef.current[frameToRender];
      if (!img || !img.complete || !img.naturalWidth) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (canvas.width !== vw || canvas.height !== vh) {
        canvas.width = vw;
        canvas.height = vh;
      }

      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = vw / vh;

      let drawWidth: number, drawHeight: number, dx: number, dy: number;

      if (canvasRatio > imgRatio) {
        drawWidth = vw;
        drawHeight = vw / imgRatio;
        dx = 0;
        dy = (vh - drawHeight) / 2;
      } else {
        drawHeight = vh;
        drawWidth = vh * imgRatio;
        dx = (vw - drawWidth) / 2;
        dy = 0;
      }

      ctx.clearRect(0, 0, vw, vh);
      ctx.drawImage(img, dx, dy, drawWidth, drawHeight);
    },
    [totalFrames]
  );

  // Lerp loop for buttery smooth animation
  useEffect(() => {
    if (!firstFrameReady) return;

    let animId: number;

    const animLoop = () => {
      const diff = targetFrameRef.current - renderedFrameRef.current;

      if (Math.abs(diff) > 0.001) {
        renderedFrameRef.current += diff * 0.18;
        renderFrameIndex(Math.round(renderedFrameRef.current));
      } else if (renderedFrameRef.current !== targetFrameRef.current) {
        renderedFrameRef.current = targetFrameRef.current;
        renderFrameIndex(renderedFrameRef.current);
      }

      animId = requestAnimationFrame(animLoop);
    };

    animId = requestAnimationFrame(animLoop);
    return () => cancelAnimationFrame(animId);
  }, [firstFrameReady, renderFrameIndex]);

  useEffect(() => {
    if (!firstFrameReady) return;
    const handleResize = () => renderFrameIndex(Math.round(renderedFrameRef.current));
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [firstFrameReady, renderFrameIndex]);

  useEffect(() => {
    if (!firstFrameReady || !sectionRef.current) return;

    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const sectionHeight = section.offsetHeight - window.innerHeight;

      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / sectionHeight));

      const targetIndex = Math.min(
        totalFrames - 1,
        Math.floor(progress * totalFrames)
      );

      targetFrameRef.current = targetIndex;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [firstFrameReady, totalFrames]);

  const getCardOpacity = (cardIndex: number): number => {
    const totalCards = cards.length;
    const cardStart = cardIndex / totalCards;
    const progress = scrollProgress;

    const fadeInStart = Math.max(0, cardStart - 0.05);
    const fadeInEnd = Math.min(1, cardStart + 0.12);

    if (progress < fadeInStart) return 0;
    if (progress >= fadeInStart && progress <= fadeInEnd) {
      const t = (progress - fadeInStart) / (fadeInEnd - fadeInStart);
      return t * t * (3 - 2 * t);
    }
    return 1;
  };

  const getCardTransform = (cardIndex: number, side: 'left' | 'right'): string => {
    const opacity = getCardOpacity(cardIndex);
    const translateX = side === 'left' ? -50 + opacity * 50 : 50 - opacity * 50;
    const translateY = 25 - opacity * 25;
    return `translate(${translateX}px, ${translateY}px)`;
  };

  return (
    <div
      ref={sectionRef}
      className="relative bg-transparent"
      id={id}
      style={{ height: `${heightVh}vh` }}
    >
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center">
        {/* Top Smooth Transition Gradient */}
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-transparent via-black/40 to-transparent pointer-events-none z-30" />

        {/* Bottom Smooth Transition Gradient */}
        <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-transparent via-black/40 to-transparent pointer-events-none z-30" />

        {/* GPU Accelerated Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{
            opacity: firstFrameReady ? 1 : 0,
            transition: 'opacity 0.6s ease',
            willChange: 'transform',
            transform: 'translateZ(0)',
          }}
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40 pointer-events-none" />

        {children ? (
          <div className="relative z-20 w-full h-full flex flex-col justify-center pointer-events-auto">
            {children}
          </div>
        ) : (
          <>
            {/* Section Header */}
            {title && (
              <div
                className="absolute top-20 sm:top-24 left-0 right-0 z-20 text-center pointer-events-none px-4"
                style={{
                  opacity: firstFrameReady ? 1 : 0,
                  transition: 'opacity 1s ease 0.3s',
                }}
              >
                {badge && (
                  <span className="text-[10px] font-mono tracking-[0.3em] text-[#C99855] uppercase block mb-2">
                    {badge}
                  </span>
                )}
                <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white font-display">
                  {title}
                </h2>
                {subtitle && (
                  <p className="text-xs sm:text-sm text-slate-300 mt-2.5 max-w-md mx-auto leading-relaxed font-sans">
                    {subtitle}
                  </p>
                )}
              </div>
            )}

        {/* Left Side Cards */}
        <div
          className="absolute left-4 sm:left-8 md:left-12 lg:left-16 top-0 h-full flex flex-col justify-center gap-5 z-20 pointer-events-none"
          style={{ maxWidth: '320px' }}
        >
          {cards
            .filter((c) => c.side === 'left')
            .map((card) => {
              const cardIdx = cards.indexOf(card);
              const opacity = getCardOpacity(cardIdx);
              const transform = getCardTransform(cardIdx, 'left');
              const IconComponent = card.icon;

              return (
                <div
                  key={card.year}
                  className="pointer-events-auto"
                  style={{
                    opacity,
                    transform,
                    transition: 'opacity 0.15s ease, transform 0.15s ease',
                  }}
                >
                  <div className="relative glass-law-card border border-[#C99855]/35 rounded-2xl p-5 sm:p-6 shadow-2xl group hover:border-[#C99855]/60 transition-all duration-500">
                    <div className="absolute -top-3 -left-2 px-3 py-1 bg-[#C99855] text-[#0D1424] text-[10px] font-mono font-black tracking-wider rounded-full shadow-lg">
                      {card.year}
                    </div>
                    <div className="flex items-start gap-3 mt-2">
                      <div className="w-10 h-10 rounded-xl bg-[#172033] border border-[#C99855]/30 flex items-center justify-center text-[#C99855] shrink-0">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-white tracking-tight font-display leading-tight">
                          {card.title}
                        </h3>
                        <p className="text-[11px] text-slate-300 mt-1.5 leading-relaxed font-sans">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>

        {/* Right Side Cards */}
        <div
          className="absolute right-4 sm:right-8 md:right-12 lg:right-16 top-0 h-full flex flex-col justify-center gap-5 z-20 pointer-events-none"
          style={{ maxWidth: '320px' }}
        >
          {cards
            .filter((c) => c.side === 'right')
            .map((card) => {
              const cardIdx = cards.indexOf(card);
              const opacity = getCardOpacity(cardIdx);
              const transform = getCardTransform(cardIdx, 'right');
              const IconComponent = card.icon;

              return (
                <div
                  key={card.year}
                  className="pointer-events-auto"
                  style={{
                    opacity,
                    transform,
                    transition: 'opacity 0.15s ease, transform 0.15s ease',
                  }}
                >
                  <div className="relative glass-law-card border border-[#C99855]/35 rounded-2xl p-5 sm:p-6 shadow-2xl group hover:border-[#C99855]/60 transition-all duration-500">
                    <div className="absolute -top-3 -right-2 px-3 py-1 bg-[#C99855] text-[#0D1424] text-[10px] font-mono font-black tracking-wider rounded-full shadow-lg">
                      {card.year}
                    </div>
                    <div className="flex items-start gap-3 mt-2">
                      <div className="w-10 h-10 rounded-xl bg-[#172033] border border-[#C99855]/30 flex items-center justify-center text-[#C99855] shrink-0">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-white tracking-tight font-display leading-tight">
                          {card.title}
                        </h3>
                        <p className="text-[11px] text-slate-300 mt-1.5 leading-relaxed font-sans">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>

        {/* Scroll Progress Indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3"
          style={{
            opacity: firstFrameReady ? 1 : 0,
            transition: 'opacity 0.6s ease',
          }}
        >
          <div className="w-32 h-[3px] bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#C99855] rounded-full"
              style={{
                width: `${scrollProgress * 100}%`,
                transition: 'width 0.05s linear',
              }}
            />
          </div>
          <div className="flex items-center gap-2">
            <ChevronDown className="w-3.5 h-3.5 text-[#C99855] animate-bounce" />
            <span className="text-[10px] font-mono text-slate-400 tracking-widest uppercase">
              Role para explorar
            </span>
          </div>
        </div>
      </>
    )}
      </div>
    </div>
  );
}

// First Scroll Section wrapper (justi no background canvas)
export function FirstScrollSection({ children }: { children?: React.ReactNode }) {
  return <div className="relative z-10 w-full">{children}</div>;
}

// Second optional scroll section wrapper.
export function SecondScrollSection({ children }: { children?: React.ReactNode }) {
  return <div className="relative z-10 w-full">{children}</div>;
}

export default function HistorySection() {
  return <FirstScrollSection />;
}
