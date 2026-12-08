import './../globals.css';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { Oswald } from 'next/font/google';
import GoogleAnalytics from '../utils/googleAnalytics';
import { getProfileParams } from '@/sanity/sanity.query';
import { ProfileType } from '@/types';

const font = Oswald({
  subsets: ['latin'],
});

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
      className='scroll-smooth'
      lang='en'
    >
      <head>
        <link
          rel='stylesheet'
          href='https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css'
        ></link>
      </head>
      <body
        className={`${font.className} text-white bg-gradient-to-r  from-dark_purple-500 via-indigo-700 to-indigo-600 dark:from-zinc-950 dark:via-stone-900 dark:to-zinc-900`}
      >
        {process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS ? (
          <GoogleAnalytics ga_id={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS} />
        ) : null}
        <header>
          <Navbar />
        </header>
        <main className='md:mt-32 mt-28'>{children}</main>
        <Footer
          name={portfolioInfo?.fullName ?? ''}
          brand={'DevKhris'}
          brandLink={portfolioInfo?.links?.['github'] ?? ''}
        />
      </body>
    </html>
  );
}


