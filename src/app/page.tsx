'use client'; // Директива должна быть в самом верху, до любых импортов!

import { useEffect } from 'react';
import Header from '@/components/Header';

import ParallaxHero from '../components/ParallaxHero';
import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from '@/components/Reveal';

export default function Home() {
  useEffect(() => {
    // Этот код сработает только в браузере
    window.scrollTo(0, 0);
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, []);

  return (
    <main className="relative min-h-screen bg-[#0B1D26] text-white">
      <Header />
      {/* НОВЫЙ HERO С ЭФФЕКТОМ ПАРАЛЛАКСА */}
      <ParallaxHero />

      {/* СЕКЦИЯ 01: О КОМПАНИИ */}
      <section
        id="about"
        className="relative min-h-screen flex items-center px-20 py-20 bg-[#0B1D26] -mt-[40vh] md:-mt-[50vh] lg:-mt-[60vh]"
      >
        <div className="absolute left-[-20px] top-[18%] z-0 select-none pointer-events-none">
          <Reveal delay={0.5} y={0}>
            <span className="font-serif text-[240px] font-bold text-white opacity-[0.05] leading-none">01</span>
          </Reveal>
        </div>

        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-20 relative z-10">
          <div className="flex-1 space-y-8">
            <Reveal x={-50}>
              <div className="flex items-center gap-4">
                <div className="w-[72px] h-[2px] bg-[#FBD784]" />
                <span className="text-[#FBD784] font-bold tracking-[4px] uppercase text-sm">О компании</span>
              </div>
              <h2 className="font-serif text-[48px] font-bold leading-[1.1] text-white max-w-[555px] mt-4">«Билд-Оптимум»</h2>
            </Reveal>

            <Reveal x={-50} delay={0.2}>
              <p className="font-serif text-[18px] leading-[32px] text-white max-w-[632px] opacity-90">
                Это команда профессионалов с многолетним опытом в сфере благоустройства территорий, прокладки инженерных коммуникаций и строительства объектов инфраструктуры.
              </p>
            </Reveal>

            <div className="flex gap-16 pt-10">
              {[{ val: "15+", label: "Лет опыта" }, { val: "150+", label: "Проектов" }, { val: "98%", label: "Клиентов" }].map((item, idx) => (
                <Reveal key={idx} delay={0.3 + idx * 0.1} y={20}>
                  <div className="flex flex-col items-start w-[120px]">
                    <div className="font-serif text-[36px] font-bold text-[#FBD784] leading-none">{item.val}</div>
                    <div className="font-serif text-[14px] font-bold text-[#FBD784] mt-2 text-left">{item.label}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="flex-1 relative w-full h-[500px] min-w-[400px] z-10">
            <Reveal
              x={80}
              delay={0.3}
              className="flex-1 relative w-full h-[500px] min-w-[400px] z-10"
            >
              <Image
                src="/about-photo.png"
                alt="О компании"
                fill
                className="object-cover rounded-lg shadow-2xl"
                unoptimized
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* СЕКЦИЯ 02: СПЕЦИАЛИЗАЦИЯ */}
      <section id="specialization" className="relative min-h-screen flex items-center px-20 py-32 bg-[#0B1D26]">
        <div className="container mx-auto flex flex-col md:flex-row-reverse items-center justify-between gap-40 relative">
          <div className="flex-1 space-y-10 relative z-10">
            <div className="absolute left-[-60px] top-[-80px] z-[-1] select-none pointer-events-none">
              <Reveal delay={0.5} y={0}>
                <span className="font-serif text-[280px] font-bold text-white opacity-[0.05] leading-none">02</span>
              </Reveal>
            </div>

            <Reveal x={50}>
              <div className="flex items-center gap-4">
                <div className="w-[72px] h-[2px] bg-[#FBD784]" />
                <span className="text-[#FBD784] font-bold tracking-[4px] uppercase text-sm">Специализация</span>
              </div>
              <h2 className="font-serif text-[64px] font-bold leading-none text-white max-w-[555px] uppercase mt-6">Наши компетенции</h2>
            </Reveal>

            <div className="font-serif text-[18px] leading-[32px] text-white max-w-[632px] space-y-10 opacity-90">
              {["Благоустройство парков", "Инженерные сети", "Строительство павильонов"].map((title, idx) => (
                <Reveal key={idx} x={50} delay={0.2 + idx * 0.1}>
                  <strong className="text-[#FBD784] block mb-3 text-[20px]">{title}</strong>
                  <p className="text-sm">Профессиональные решения и современные технологии строительства.</p>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="flex-1 relative w-full h-[650px] min-w-[450px] z-10">
            <Reveal
              x={80}
              delay={0.3}
              className="flex-1 relative w-full h-[500px] min-w-[400px] z-10"
            >
              <Image
                src="/specialization-photo.png"
                alt="Специализация"
                fill
                className="object-cover rounded-lg shadow-2xl"
                unoptimized
              />
            </Reveal>

          </div>
        </div>
      </section>

      {/* СЕКЦИЯ 03: ПРОЕКТЫ */}
      <section id="projects" className="relative min-h-screen flex items-center px-20 py-20 bg-[#0B1D26]">
        <div className="absolute left-[-20px] top-[18%] z-0 select-none pointer-events-none">
          <Reveal delay={0.5} y={0}>
            <span className="font-serif text-[240px] font-bold text-white opacity-[0.05] leading-none">03</span>
          </Reveal>
        </div>

        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-32 relative z-10">
          <div className="flex-1 space-y-8">
            <Reveal x={-50}>
              <div className="flex items-center gap-4">
                <div className="w-[72px] h-[2px] bg-[#FBD784]" />
                <span className="text-[#FBD784] font-bold tracking-[6px] uppercase text-[18px]">where you go is the key</span>
              </div>
              <h2 className="font-serif text-[48px] font-bold leading-tight text-white max-w-[555px] mt-4">Understand Your Map & Timing</h2>
            </Reveal>

            <Reveal x={-50} delay={0.2}>
              <p className="font-serif text-[18px] leading-[32px] text-white max-w-[632px] opacity-90">
                To start, print out the hiking guide and map. Read over the guide, study the map, and have a good idea of what to expect.
              </p>
            </Reveal>

            <div className="flex gap-16 pt-8">
              {["15+", "150+", "98%"].map((val, idx) => (
                <Reveal key={idx} delay={0.3 + idx * 0.1} y={20}>
                  <div className="flex flex-col items-center">
                    <div className="font-serif text-[36px] font-bold text-[#FBD784] leading-none">{val}</div>
                    <div className="font-serif text-[12px] font-bold text-[#FBD784] text-center uppercase mt-1">Данные</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="flex-1 relative w-full h-[600px] min-w-[400px] z-10">
            <Reveal
              x={80}
              delay={0.3}
              className="flex-1 relative w-full h-[500px] min-w-[400px] z-10"
            >
              <Image
                src="/projects-photo.png"
                alt="Projects"
                fill
                className="object-cover rounded-lg shadow-2xl"
                unoptimized
              />
            </Reveal>

          </div>
        </div>
      </section>

      {/* ФУТЕР */}
      <footer id="contacts" className="bg-[#0B1D26] pt-28 pb-12 px-20">
        <Reveal y={30}>
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row justify-between gap-20 mb-24">
              <div className="flex-1 mt-20">
                <p className="font-serif text-[22px] leading-[40px] text-white max-w-[450px] opacity-90">
                  Ваш надёжный партнёр в создании современной инфраструктуры.
                </p>
              </div>

              <div className="flex flex-wrap gap-20">
                <div className="flex flex-col space-y-4">
                  <h4 className="font-serif text-[24px] font-bold text-[#FBD784]">Разделы</h4>
                  <Link href="#about" className="hover:text-[#FBD784] transition-colors">О нас</Link>
                  <Link href="#projects" className="hover:text-[#FBD784] transition-colors">Проекты</Link>
                </div>
                <div className="flex flex-col space-y-4">
                  <h4 className="font-serif text-[24px] font-bold text-[#FBD784]">Контакты</h4>
                  <a href="tel:+74951234567" className="hover:text-[#FBD784] transition-colors">+7 (495) 123-45-67</a>
                </div>
              </div>
            </div>
            <div className="border-t border-white/10 pt-8 text-center opacity-50 text-sm">
              © 2025 Билд-Оптимум. Все права защищены.
            </div>
          </div>
        </Reveal>
      </footer>
    </main>
  );
}