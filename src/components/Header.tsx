import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
    return (
        <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-16 py-8 bg-transparent">
            {/* ЛЕВО: Твой логотип из файла */}
            <div className="relative">
                <Link href="/">
                    <Image
                        src="/logo.png" // Путь от папки public
                        alt="Logo"
                        width={216} // Укажи ширину как в Figma
                        height={122}  // Укажи высоту как в Figma
                        priority     // Чтобы лого загружалось первым делом
                        className="object-contain"
                    />
                </Link>
            </div>

            {/* ПРАВО: Твои кнопки */}
            <nav className="flex items-center gap-10">
                <Link href="#about" className="font-serif text-[20px] font-bold text-white hover:opacity-70 transition-all">
                    О компании
                </Link>
                <Link href="#specialization" className="font-serif text-[20px] font-bold text-white hover:opacity-70 transition-all">
                    Специализация
                </Link>
                <Link href="#projects" className="font-serif text-[20px] font-bold text-white hover:opacity-70 transition-all">
                    Проекты
                </Link>
                <Link href="#contacts" className="font-serif text-[20px] font-bold text-white hover:opacity-70 transition-all">
                    Контакты
                </Link>
            </nav>
        </header>
    );
}