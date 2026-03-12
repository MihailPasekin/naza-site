'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function ParallaxHero() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // НАСТРОЙКИ ТАЙМИНГА
    const startMeeting = 0.2;
    const meetPoint = 0.4;
    const holdPoint = 0.65; // держим подольше для чтения текста
    const endPoint = 1;

    // ПОЗИЦИИ — оставляем как было при встрече
    const meetYFrame = "-8vh";   // Frame чуть выше центра при встрече
    const meetYVector = "7vh";   // Vector чуть ниже центра
    const centerPos = "0vh";     // для единого движения после holdPoint

    // ИЗМЕНЕНО: теперь уход вверх
    const exitPos = "-140vh";    // отрицательное значение = вверх за экран

    // Фон
    const yFoto = useTransform(scrollYProgress, [0, meetPoint], ["0%", "-15%"]);
    const opacityFoto = useTransform(scrollYProgress, [0, meetPoint], [1, 0]);

    // Frame: сверху → чуть выше центра → держится → уезжает ВВЕРХ
    const yFrame = useTransform(
        scrollYProgress,
        [0, meetPoint, holdPoint, endPoint],
        ["-100vh", meetYFrame, meetYFrame, exitPos]
    );

    // Vector: снизу → чуть ниже центра → держится → уезжает ВВЕРХ
    const yVector = useTransform(
        scrollYProgress,
        [0, meetPoint, holdPoint, endPoint],
        ["100vh", meetYVector, meetYVector, exitPos]
    );

    // Общая прозрачность слоёв
    const opacityLayers = useTransform(
        scrollYProgress,
        [startMeeting, meetPoint, holdPoint, endPoint],
        [0, 1, 1, 0]
    );

    // Текст: появляется в момент встречи, уходит ВВЕРХ
    const textOpacity = useTransform(
        scrollYProgress,
        [meetPoint - 0.08, meetPoint, holdPoint, holdPoint + 0.15, endPoint],
        [0, 1, 1, 0.4, 0]
    );

    const textY = useTransform(
        scrollYProgress,
        [meetPoint - 0.08, meetPoint, holdPoint, endPoint],
        ["60px", "0px", "0px", "-120px"]   // ← изменено: уход вверх
    );

    return (
        <section ref={containerRef} className="relative h-[380vh] w-full bg-[#0B1D26]">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {/* Фон */}
                <motion.img
                    src="/foto.png"
                    style={{ y: yFoto, opacity: opacityFoto }}
                    className="absolute inset-0 w-full h-full object-cover z-0"
                    alt="background"
                />

                {/* Vector — чуть ниже при встрече */}
                <motion.img
                    src="/vector3.png"
                    style={{ y: yVector, opacity: opacityLayers }}
                    className="absolute inset-0 w-full h-full object-contain z-10"
                    alt="vector-layer"
                />

                {/* Frame — чуть выше при встрече */}
                <motion.img
                    src="/frame.png"
                    style={{ y: yFrame, opacity: opacityLayers }}
                    className="absolute inset-0 w-full h-full object-contain z-20"
                    alt="frame-layer"
                />

                {/* Текст поверх всего */}
                <motion.div
                    style={{ opacity: textOpacity, y: textY }}
                    className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
                >
                    <h1
                        className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight drop-shadow-2xl max-w-4xl"
                        style={{ textShadow: "0 4px 30px rgba(0,0,0,0.8)" }}
                    >
                        Строим городскую среду, которая работает годами
                    </h1>

                    <p
                        className="mt-6 text-lg md:text-xl lg:text-2xl text-white/90 max-w-3xl font-light drop-shadow-lg"
                        style={{ textShadow: "0 2px 20px rgba(0,0,0,0.7)" }}
                    >
                        Комплексное благоустройство, надежные инженерные сети и современные павильоны — от проекта до сдачи объекта
                    </p>
                </motion.div>

                {/* Градиент снизу для плавного перехода */}
                <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0B1D26] to-transparent z-30" />
            </div>
        </section>
    );
}