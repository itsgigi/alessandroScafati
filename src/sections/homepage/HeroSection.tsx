import { useEffect, useState } from "react";
import BlurText from "../../components/constants/ui/BlurText";
import type { Media } from "../../utils/types";
import GlobalApi from "../../utils/GlobalApi";
import { optimizeImage } from "../../utils/imageUrl";

const HeroSection = () => {
  const screenWidth = window.innerWidth;
  const [images, setImages] = useState<Media[]>([]);
  const [blurStrength, setBlurStrength] = useState('blur(60px)');
  const [blurSize, setBlurSize] = useState('scale(0.3)');

  useEffect(() => {
    GlobalApi.getHomeImages().then((data) => {
      setImages(data.homeImages[0].images);
    });
  }, []);

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const displayMs = 4000; // tempo visibile
    const intervalId = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, displayMs);
    return () => clearInterval(intervalId);
  }, [images.length]);

  useEffect(() => {
    setBlurSize(screenWidth > 1024 ? 'scale(0.3)' : 'scale(0.6)');
    setBlurStrength(screenWidth > 720 ? 'blur(120px)' : 'blur(60px)');
  }, [screenWidth]);
  
  return (
    <section className="h-[100svh] w-full overflow-hidden relative" aria-label="Alessandro Scafati">
        {/* Layer immagini in crossfade */}
        <div className="w-full h-full absolute inset-0">
          {images.map((src, idx) => (
            <div
              key={src.url}
              className={`absolute inset-0 transition-[opacity,transform] duration-[1600ms] ease-in-out ${idx === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]'}`}
              style={{
                backgroundImage: `url('${optimizeImage(src.url, 1920)}')`,
                backgroundSize: "cover",
                backgroundPosition: "top",
                backgroundRepeat: "no-repeat",
              }}
            />
          ))}
        </div>

        {/* Gradiente + contenuto sopra */}
        <div className="absolute bottom-0 left-0 right-0 h-3/5 bg-gradient-to-t from-black via-black/55 to-transparent flex items-end justify-center pb-14 md:pb-20">
          <div className="text-center flex flex-col items-center justify-center text-white max-w-4xl px-8">
            <div className="absolute top-20 inset-0 rounded-full z-10" style={{
                background: 'radial-gradient(circle, rgba(194, 132, 64, 0.55) 10%, rgba(194, 132, 64, 0.35) 40%, rgba(194, 132, 64, 0.18) 70%, rgba(194, 132, 64, 0) 100%)',
                filter: blurStrength,
                transform: blurSize
            }}></div>
            <img className="relative w-auto h-32 md:h-40 color-gold z-10" src="/firmaAle.svg" alt="Firma di Alessandro Scafati" fetchPriority="high" />
            <BlurText
              text="Attore • Performer • Artista"
              delay={150}
              animateBy="words"
              direction="top"
              className="relative z-10 mt-2 text-sm md:text-lg font-lato font-light uppercase tracking-[0.28em] text-white/85 drop-shadow-md"
            />
          </div>
        </div>
      </section>
  )
}

export default HeroSection;
