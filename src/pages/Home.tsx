import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');

    const tryPlay = () => {
      video.muted = true;
      video.play().catch(() => {});
    };

    tryPlay();

    const onFirstInteraction = () => {
      if (video.paused) tryPlay();
    };
    window.addEventListener('touchstart', onFirstInteraction, { once: true, passive: true });
    window.addEventListener('click', onFirstInteraction, { once: true });

    return () => {
      window.removeEventListener('touchstart', onFirstInteraction);
      window.removeEventListener('click', onFirstInteraction);
    };
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="relative min-h-screen w-full"
    >
      {/* Hero Section */}
      <div className="relative h-screen w-full overflow-hidden">
        {/* Full Screen Video */}
        <div className="absolute inset-0 w-full h-full">
          <video
            ref={videoRef}
            src="/videos/home-hq.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onLoadedData={(e) => {
              e.currentTarget.muted = true;
              e.currentTarget.play().catch(() => {});
            }}
            aria-label="Daline Ribeiro — Dança e Movimento"
            className="w-full h-full object-cover"
          />
          
          {/* Top Left Text Information */}
          <div className="absolute inset-0 flex flex-col justify-start p-8 md:p-16 pt-32 md:pt-40">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <h1
                style={{ fontFamily: "'Reenie Beanie', cursive", color: '#2E1A12' }}
                className="font-normal text-[45px] md:text-[72px] lg:text-[90px] lowercase leading-[0.85]"
              >
                daline ribeiro
              </h1>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.main>
  );
}
