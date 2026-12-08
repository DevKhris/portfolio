'use client';
import { ThemeMode, themeToggle, applyTheme } from '@/app/utils/themeToggle';
import Link from 'next/link';
import { ReactElement, useEffect, useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { MenuItem } from './MenuItem';
import { MenuToggle } from './MenuToggle';
import { ThemeToggle } from './ThemeToggle';
import { usePathname } from 'next/navigation';

const variants: Variants = {
  open: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 24,
    },
  },
  close: { opacity: 0, x: '-100%' },
};

const mobileVariants: Variants = {
  open: {
    clipPath: 'inset(0% 0% 0% 0% round 10px)',
    transition: {
      type: 'spring',
      bounce: 0,
      duration: 0.7,
      delayChildren: 0.3,
      staggerChildren: 0.05,
    },
  },
  closed: {
    clipPath: 'inset(10% 50% 90% 50% round 10px)',
    transition: {
      type: 'spring',
      bounce: 0,
      duration: 0.3,
      delayChildren: 0.3,
      staggerChildren: 0.05,
    },
  },
};

const menuItems = [
  {
    text: '// ABOUT ME',
    href: '/#about',
    type: 'default',
    active: false,
  },
  {
    text: '// EXPERIENCE',
    href: '/#experience',
    type: 'default',
    active: false,
  },
  {
    text: '// SKILLS',
    href: '/#skills',
    type: 'default',
    active: false,
  },
  {
    text: '// PROJECTS',
    href: '/#projects',
    type: 'default',
    active: false,
  },
  {
    text: '// BLOG',
    href: '/blog',
    type: 'default',
    active: false,
  },
  {
    text: '// CONTACT',
    href: '/#contact',
    type: 'default',
    active: false,
  },
];

export function Navbar(): ReactElement<any> {
  const [toggleMenu, setToggleMenu] = useState<boolean>(false);
  const [theme, setTheme] = useState<ThemeMode>('dark');

  useEffect(() => {
    applyTheme(theme);
  });

  const handleThemeToggle = () => {
    setTheme((current) => themeToggle(current));
  };

  return (
    <motion.header className='fixed top-0 z-50 w-full transition-colors duration-300 shadow-md backdrop-blur-3xl backdrop-filter bg-purple-950 dark:bg-zinc-950 bg-opacity-30 drop-shadow dark:bg-opacity-70'>
      {/* Desktop Menu */}
      <motion.nav
        initial={false}
        className='flex-wrap items-center hidden py-4 align-middle justify-between px-6 lg:flex'
      >
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 1.2 }}
        >
          <motion.ul>
            <motion.li>
              <Link href='/'>
                <span className='inline-flex text-2xl'>
                  <p>{'{'}</p>
                  <p className=' text-amber-400 dark:text-emerald-400 animate-pulse'>
                    {'/'}
                  </p>
                  <p className='text-white'>Dev</p>
                  <p className=' text-amber-400 dark:text-emerald-400 animate-pulse'>
                    Khris
                  </p>
                  <p className=' text-amber-400 dark:text-emerald-400 animate-pulse'>
                    {'/'}
                  </p>
                  <p>{'}'}</p>
                </span>
              </Link>
            </motion.li>
          </motion.ul>
        </motion.div>
        <motion.div
          className='flex transition-all duration-300 ease-in-out md:flex-row md:items-center md:w-max sm:pt-2 sm:shadow-sm'
          id='menu'
        >
          <motion.ul
            className='flex items-center justify-between gap-x-4 xl:gap-x-8'
            variants={variants}
          >
            {menuItems &&
              menuItems.map((item) => (
                <MenuItem
                  key={item.href}
                  href={item.href}
                  className='block text-xl text-white duration-300 hover:text-amber-400 dark:hover:text-emerald-400'
                  active={item.active}
                  text={item.text}
                  onClick={() => setToggleMenu(false)}
                ></MenuItem>
              ))}
          </motion.ul>
        </motion.div>
        <motion.div>
          <motion.ul>
            <ThemeToggle
              toggle={handleThemeToggle}
              mode={theme}
              className='py-2 mx-4 text-xl font-bold transition-colors dark:text-white dark:hover:text-amber-300 hover:text-emerald-300'
            ></ThemeToggle>
          </motion.ul>
        </motion.div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.nav
        initial={false}
        animate={toggleMenu ? 'open' : 'closed'}
        className='flex flex-wrap items-center w-full py-6 align-middle justify-between px-4 lg:hidden'
      >
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 1.2 }}
        >
          <Link href='/'>
            <span className='inline-flex text-2xl'>
              <p>{'{/'}</p>
              <p className='text-white'>Dev</p>
              <p className=' text-amber-400 dark:text-emerald-400 animate-pulse'>
                Khris
              </p>
              <p>{'/}'}</p>
            </span>
          </Link>
        </motion.div>

        <motion.div className='flex h-auto lg:hidden'>
          <MenuToggle
            toggle={() => setToggleMenu((toggleMenu) => !toggleMenu)}
          ></MenuToggle>
        </motion.div>

        <motion.div
          className={`w-full m-1 lg:hidden shadow-sm duration-300 ease-in-out transition-all
             ${toggleMenu === false ? 'hidden' : 'lg:hidden'}
             `}
          id='menu'
        >
          <motion.ul
            variants={mobileVariants}
            className='block mx-4 mt-6 space-y-3 gap-x-4'
          >
            {menuItems &&
              menuItems.map((item) => (
                <MenuItem
                  key={item.href}
                  href={item.href}
                  className='block text-xl text-white duration-300 hover:text-amber-400 dark:hover:text-emerald-400'
                  active={item.active}
                  text={item.text}
                  onClick={() => setToggleMenu(false)}
                ></MenuItem>
              ))}
            <ThemeToggle
              toggle={handleThemeToggle}
              mode={theme}
              className='block text-xl font-bold transition-colors dark:text-white dark:hover:text-amber-300 hover:text-emerald-300 lg:hidden'
            ></ThemeToggle>
          </motion.ul>
        </motion.div>
      </motion.nav>
    </motion.header>
  );
}




