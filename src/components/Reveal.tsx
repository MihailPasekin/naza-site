'use client';
import { motion } from 'framer-motion';
import React from 'react';

interface Props {
    children: React.ReactNode;
    delay?: number;
    x?: number;
    y?: number;
    className?: string; // Добавляем поддержку классов
}

export const Reveal = ({ children, delay = 0, x = 0, y = 30, className = "" }: Props) => {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, x: x, y: y }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
                duration: 0.8,
                delay: delay,
                ease: [0.21, 0.47, 0.32, 0.98]
            }}
        >
            {children}
        </motion.div>
    );
};