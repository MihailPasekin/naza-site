import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
    return (
        <footer className="bg-[#0B1D26] text-white pt-20 pb-10 px-20">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">

                    {/* КОЛОНКА 1: Описание */}
                    <div className="space-y-6">

                        <p className="font-serif text-[18px] leading-[32px] max-w-[317px]">
                            Ваш надёжный партнёр в создании современной инфраструктуры и комфортных городских пространств.
                        </p>
                    </div>

                    {/* КОЛОНКА 2: Разделы */}
                    <div className="flex flex-col space-y-4">
                        <h4 className="font-serif text-[24px] font-bold text-[#FBD784] mb-2">Разделы</h4>
                        <Link href="#about" className="font-serif text-[18px] hover:text-[#FBD784] transition-colors">О нас</Link>
                        <Link href="#specialization" className="font-serif text-[18px] hover:text-[#FBD784] transition-colors">Специализация</Link>
                        <Link href="#projects" className="font-serif text-[18px] hover:text-[#FBD784] transition-colors">Проекты</Link>
                        <Link href="#contacts" className="font-serif text-[18px] hover:text-[#FBD784] transition-colors">Контакты</Link>
                    </div>

                    {/* КОЛОНКА 3: Наши услуги */}
                    <div className="flex flex-col space-y-4">
                        <h4 className="font-serif text-[24px] font-bold text-[#FBD784] mb-2">Наши услуги</h4>
                        <span className="font-serif text-[18px]">Благоустройство территорий</span>
                        <span className="font-serif text-[18px]">Инженерные сети</span>
                        <span className="font-serif text-[18px]">Строительство павильонов</span>
                        <span className="font-serif text-[18px]">Проектирование</span>
                    </div>

                    {/* КОЛОНКА 4: Контакты */}
                    <div className="flex flex-col space-y-4">
                        <h4 className="font-serif text-[24px] font-bold text-[#FBD784] mb-2">Контакты</h4>
                        <a href="tel:+74951234567" className="font-serif text-[18px] hover:text-[#FBD784] transition-colors">
                            +7 (495) 123-45-67
                        </a>
                        <a href="mailto:info@build-optimum.ru" className="font-serif text-[18px] hover:text-[#FBD784] transition-colors">
                            info@build-optimum.ru
                        </a>
                        <p className="font-serif text-[18px]">
                            г. Москва, ул. Строителей, д. 15
                        </p>
                    </div>
                </div>

                {/* НИЗ: Копирайт */}
                <div className="border-t border-white/10 pt-8 opacity-50">
                    <p className="font-serif text-[16px] leading-[32px]">
                        © 2025 Билд-Оптимум. Все права защищены.
                    </p>
                </div>
            </div>
        </footer>
    );
}