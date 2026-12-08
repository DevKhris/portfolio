import { ThemeMode } from "@/app/utils/themeToggle";
import { AnimatePresence, motion } from "motion/react";
import { ReactElement } from "react";
import { HiMoon, HiSun } from "react-icons/hi";

type ThemeHandler = () => void;

type ThemeProps = {
  toggle: ThemeHandler;
  mode: ThemeMode;
  className?: string;
};

export function ThemeToggle({
  toggle,
  mode,
  className,
}: ThemeProps): ReactElement<any> {

  return (
    <motion.li className={className}>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggle}
        aria-label='Theme toggler button'
        role='button'
        className='relative flex h-6 w-6 items-center justify-center'
      >
        <AnimatePresence
          mode='popLayout'
          initial={false}
        >
          <motion.span 
          key={mode}
          initial={{ opacity: 0, rotate: -90, scale: 0.5}}
          animate={{ opacity: 1, rotate: 0, scale: 1.1}}
          exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
          transition={{ duration: 0.4, ease: 'easeInOut'}}
          className="flex items-center justify-center"
          >
            {mode === 'light' ? <HiMoon size={24} /> : <HiSun size={24} />}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </motion.li>
  );
}
