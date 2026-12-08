import './../globals.css';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { Archivo_Black, Bebas_Neue, JetBrains_Mono } from 'next/font/google';
import GoogleAnalytics from '../utils/googleAnalytics';
import { getProfileParams } from '@/sanity/sanity.query';
import { ProfileType } from '@/types';

const displayFont = Archivo_Black({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
});
const sans = Bebas_Neue({ subsets: ['latin'], variable: '--font-sans', weight: '400' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

async function getPortafolioInfo() {
  return await getProfileParams(['_id', 'fullName', '"links": socialLinks']);
}

export const instant = false;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const portfolioInfo: ProfileType = await getPortafolioInfo();

  return (
    <html
      className={`${displayFont.variable} ${sans.variable} ${mono.variable} scroll-smooth scroll-pt-[var(--nav-h)] snap-y snap-proximity`}
      lang='en'
    >
      <head>
        <link
          rel='stylesheet'
          href='https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css'
        ></link>
      </head>
      <body
        className={`
        font-sans text-white bg-gradient-to-r from-dark_purple-500 via-indigo-700 to-indigo-600 dark:from-zinc-950 dark:via-stone-900 dark:to-zinc-900`}
      >
        {process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS ? (
          <GoogleAnalytics ga_id={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS} />
        ) : null}
        <header>
          <Navbar />
        </header>

        <div
          className='bg-grid'
          aria-hidden='true'
        ></div>
        <div
          className='scanlines'
          aria-hidden='true'
        ></div>
        <div
          className='vignette'
          aria-hidden='true'
        ></div>

        <main className='pt-[var(--nav-h)]'>{children}</main>
        <Footer
          name={portfolioInfo?.fullName ?? ''}
          brand={'DevKhris'}
          brandLink={portfolioInfo?.links?.['github'] ?? ''}
        />
      </body>
    </html>
  );
}


