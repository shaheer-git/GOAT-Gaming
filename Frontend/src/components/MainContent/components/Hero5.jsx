import React, { useEffect, useRef, useState } from 'react'
import GoatWallText from '../../../assets/GoatWallText.svg'
import WallPortrait1 from '../../../assets/optimized/WallPortrait-1.webp'
import WallPortrait2 from '../../../assets/optimized/WallPortrait-2.webp'
import WallPortrait3 from '../../../assets/optimized/WallPortrait-3.webp'
import WallPortrait4 from '../../../assets/optimized/WallPortrait-4.webp'
import WallPortrait5 from '../../../assets/optimized/WallPortrait-5.webp'
import WallPortrait6 from '../../../assets/WallPortrait-6.webp'
import WallPortrait7 from '../../../assets/optimized/WallPortrait-7.webp'
import WallPortrait8 from '../../../assets/optimized/WallPortrait-8.webp'
import WallPortrait9 from '../../../assets/optimized/WallPortrait-9.webp'
import {
    WallLandscape1, WallLandscape2, WallLandscape3,
    WallLandscape9, WallLandscape14, WallLandscape15
} from '../../../utils/wallImages'
import imagePreloader from '../../../utils/imagePreloader'

const Hero5 = () => {
    const portraitImages = [
        WallPortrait1, WallPortrait2, WallPortrait3, WallPortrait4,
        WallPortrait5, WallPortrait6, WallPortrait7, WallPortrait8,
        WallPortrait9
    ];

    const landscapeImages = [
        WallLandscape1, WallLandscape2, WallLandscape3,
        WallLandscape9,
        WallLandscape14, WallLandscape15
    ];

    const [portraitIndex, setPortraitIndex] = useState(0);
    const [landscapeIndex, setLandscapeIndex] = useState(0);
    const [imagesReady, setImagesReady] = useState(false);
    const sectionRef = useRef(null);

    // Load the gallery only when the visitor gets close to it
    useEffect(() => {
        const preloadImages = async () => {
            // The portrait column is hidden below the lg breakpoint
            const showsPortraits = window.matchMedia('(min-width: 1024px)').matches;
            await imagePreloader.preloadImages(
                showsPortraits ? [...landscapeImages, ...portraitImages] : landscapeImages
            );
            setImagesReady(true);
        };

        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            preloadImages();
        }, { rootMargin: '1500px 0px' });
        observer.observe(sectionRef.current);

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!imagesReady) return;

        const portraitInterval = setInterval(() => {
            setPortraitIndex((prev) => (prev + 1) % portraitImages.length);
        }, 3000);

        const landscapeInterval = setInterval(() => {
            setLandscapeIndex((prev) => (prev + 1) % landscapeImages.length);
        }, 3500);

        return () => {
            clearInterval(portraitInterval);
            clearInterval(landscapeInterval);
        };
    }, [imagesReady]);

    return (
        <div ref={sectionRef} className="p-5 text-center mt-6" id="hero5">
            {/* Title */}
            <img src={GoatWallText} alt="Goat Wall" loading="lazy" className="mx-auto mb-8" />

            <div className="w-full h-[456px] flex gap-4">
                {/* Landscape */}
                <div className="w-full h-[456px] border-[var(--goat-red)] border rounded-2xl overflow-hidden relative">
                    {landscapeImages.map((img, i) => (
                        <img
                            key={i}
                            src={img}
                            alt={`landscape ${i + 1}`}
                            loading="lazy"
                            className={`absolute top-0 left-0 w-full h-full object-cover rounded-2xl transition-opacity duration-[2000ms] ease-in-out ${i === landscapeIndex ? "opacity-100" : "opacity-0 pointer-events-none"}`}
                            style={{
                                willChange: i === landscapeIndex || i === (landscapeIndex + 1) % landscapeImages.length || i === (landscapeIndex - 1 + landscapeImages.length) % landscapeImages.length ? "opacity" : "auto"
                            }}
                        />
                    ))}
                </div>

                {/* Portrait */}
                <div className="hidden lg:block w-[30%] h-[456px] border-[var(--goat-red)] border rounded-2xl overflow-hidden relative">
                    {portraitImages.map((img, i) => (
                        <img
                            key={i}
                            src={img}
                            alt={`portrait ${i + 1}`}
                            loading="lazy"
                            className={`absolute top-0 left-0 w-full h-full object-cover rounded-2xl transition-opacity duration-[2000ms] ease-in-out ${i === portraitIndex ? "opacity-100" : "opacity-0 pointer-events-none"}`}
                            style={{
                                willChange: i === portraitIndex || i === (portraitIndex + 1) % portraitImages.length || i === (portraitIndex - 1 + portraitImages.length) % portraitImages.length ? "opacity" : "auto"
                            }}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Hero5