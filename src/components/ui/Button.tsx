import React from 'react';
import { Link } from 'react-router-dom';
import { motion, HTMLMotionProps } from 'motion/react';
import { cn } from '../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  to?: string;
  children?: React.ReactNode;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  to,
  className,
  children,
  ...props
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center font-bebas tracking-widest transition-all duration-300 rounded-full disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-power-red text-white hover:bg-power-red/90 hover:scale-[1.03] shadow-lg shadow-power-red/20",
    secondary: "bg-amber-accent text-black hover:bg-amber-accent/90 hover:scale-[1.03]",
    outline: "border-2 border-power-red text-power-red hover:bg-power-red hover:text-white hover:scale-[1.03]",
    ghost: "text-white/80 hover:text-white hover:bg-white/10"
  };

  const sizes = {
    sm: "px-4 py-1.5 text-sm",
    md: "px-8 py-3 text-lg",
    lg: "px-12 py-4 text-2xl"
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  if (to) {
    return (
      <Link to={to} className={classes}>
        <motion.span
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center justify-center w-full h-full"
        >
          {children}
        </motion.span>
      </Link>
    );
  }

  // Cast props to any to avoid motion/react vs react button attribute conflicts in this context
  const motionProps = props as any;

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className={classes}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}
