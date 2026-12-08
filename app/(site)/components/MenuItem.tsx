import { ReactElement } from 'react';
import { Variants, motion } from 'motion/react';

type ItemProps = {
  onClick?: () => void;
  href: string;
  className: string;
  active: boolean;
  text: string;
};

const variants: Variants = {
  open: {
    y: 0,
    opacity: 1,
    transition: {
      x: { stiffness: 1000, velocity: 1000 },
    },
  },
  closed: {
    y: 50,
    opacity: 0,
    transition: {
      x: { stiffness: 1000, velocity: 1000 },
    },
  },
};

export function MenuItem({
  onClick,
  href,
  className,
  active,
  text,
}: ItemProps): ReactElement<any> {
  return (
    <motion.li
      variants={variants}
      whileHover={{ translate: '2%' }}
      whileTap={{ scale: 0.9 }}
    >
      <a
        href={href}
        className={`
          ${className} 
          ${active ? 'text-yellow-400  dark:text-emerald-400' : ''}`}
        onClick={onClick}
      >
        {text}
      </a>
    </motion.li>
  );
}


