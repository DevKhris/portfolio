import { ReactElement } from 'react';

interface FooterProps {
  name: string;
  brand: string;
  brandLink: string;
}

export function Footer({ name, brand, brandLink }: FooterProps): ReactElement<HTMLElement> {
  return (
    <footer className='w-full py-6 bg-slate-950 border-t-4 border-lime-400'>
      <div className='flex flex-col items-center justify-center mx-auto md:flex-row md:justify-between md:mx-4 text-zinc-400 '>
        <small className='duration-200'>
          &copy; {new Date().getFullYear()} {brand} // All rights reserved
        </small>

        <small className='duration-200 hover:text-white'>
          <a
            href={brandLink}
            target='_blank'
            rel='noreferrer noopener'
          >
            Developed & Designed by
            <span className='text-amber-300 dark:text-teal-300 hover:text-amber-500 dark:hover:text-emerald-400 '>
              {' ' + name}
            </span>
          </a>
        </small>
      </div>
    </footer>
  );
}




