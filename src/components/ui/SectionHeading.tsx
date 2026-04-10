import { motion } from 'motion/react';
import { cn } from '../../lib/utils';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
  light?: boolean;
}

export function SectionHeading({
  title,
  subtitle,
  align = 'center',
  className,
  light = false
}: SectionHeadingProps) {
  return (
    <div className={cn(
      "mb-12 md:mb-16",
      align === 'center' ? "text-center" : "text-left",
      className
    )}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={cn(
          "text-4xl md:text-6xl font-bebas tracking-tight mb-4",
          light ? "text-white" : "text-white"
        )}
      >
        {title}
        <span className="text-power-red ml-2">.</span>
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white/60 max-w-2xl mx-auto text-lg"
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: 80 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className={cn(
          "h-1.5 bg-power-red mt-6",
          align === 'center' ? "mx-auto" : "mr-auto"
        )}
      />
    </div>
  );
}
