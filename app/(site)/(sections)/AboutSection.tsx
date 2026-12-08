import type { ProfileType } from '@/types';
import Image from 'next/image';
import { ReactElement } from 'react';
import { getProfile } from '@/sanity/sanity.query';
import { BiEnvelope, BiFile } from 'react-icons/bi';
import getIcon from '@/app/utils/getIcon';

export default async function AboutSection(): Promise<ReactElement<any>> {
  const profile: ProfileType = await getProfile();

  return (
    <section
      className='mx-8 md:align-middle md:px-6 md:h-screen md:mt-28 md:flex md:flex-row md:items-center xl:justify-center md:justify-between md:mx-16 md:scroll-mt-32 scroll-mt-28'
      id='about'
    >
      {profile && (
        <div
          className='md:flex gap-2'
          key={profile?._id}
        >
          <div className='absolute items-center space-y-0 align-middle opacity-50 select-none md:absolute invert'>
            <p className='font-semibold text-transparent text-white text-opacity-20 text-9xl cursor-vertical text-border-transparent text-border-size-8 '>
              ABOUT ME
            </p>
            <p className='font-semibold text-transparent text-white text-opacity-10 text-9xl cursor-vertical text-border-transparent text-border-size-8 '>
              ABOUT ME
            </p>
            <p className='font-semibold text-transparent text-white text-opacity-5 text-9xl cursor-vertical text-border-transparent text-border-size-8 '>
              ABOUT ME
            </p>
          </div>
          <div className='flex-col flex-wrap items-center order-2 md:flex md:order-2'>
            <Image
              className='object-cover bg-transparent bg-top border-none rounded-full aspect-square drop-shadow-lg border-5 '
              src={profile?.profileImage?.image ?? ''}
              width={500}
              height={500}
              quality={80}
              alt={profile?.profileImage?.alt ?? ''}
              blurDataURL='data:iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8//dvPQAJdgN6GL8JXgAAAABJRU5ErkJggg=='
              placeholder='blur'
            />
          </div>
          <div className='z-10 flex flex-col flex-wrap flex-grow order-1 md:order-1'>
            <h1 className='md:text-5xl font-semibold tracking-tight lg:leading-[3.7rem] leading-tight lg:min-w-[700px] text-gray-300 selection:bg-amber-400 selection:text-violet-900 dark:selection:bg-emerald-400 dark:selection:text-gray-900'>
              ABOUT ME
            </h1>
            <h2 className='md:text-3xl font-semibold tracking-tight text-3xl lg:leading-[3.7rem] leading-tight lg:min-w-[700px] selection:bg-amber-400 selection:text-violet-900 dark:selection:bg-emerald-400 dark:selection:text-gray-900'>
              {profile.fullName}
            </h2>
            <h3 className='md:text-2xl font-normal tracking-tight text-base lg:leading-[3.7rem] leading-tight lg:min-w-[700px] text-gray-300 selection:bg-amber-400 selection:text-violet-900 dark:selection:bg-emerald-400 dark:selection:text-gray-900'>
              {profile.headline}
            </h3>
            <div className='max-w-lg'>
              <p className='pr-8 text-base break-normal text-zinc-200 overflow-clip selection:bg-amber-400 selection:text-violet-900 dark:selection:bg-emerald-400 dark:selection:text-gray-900 text-md'>
                {profile.shortBio}
              </p>
            </div>
            <hr className='max-w-lg mt-4' />
            <div className='flex justify-between max-w-lg items-center gap-4'>
              <a
                href={`${profile.resumeURL}`}
                target='_blank'
                className='flex items-center align-middle justify-center gap-x-2 bg-clip-border backdrop-blur border hover:border-amber-400 dark:hover:border-emerald-400  duration-200 mt-4 py-2 text-center font-medium rounded-[2em] hover:bg-amber-400 hover:text-gray-900 dark:hover:bg-emerald-400 text-md w-72 hover:w-full'
                aria-label='Download my updated resume'
              >
                <BiFile />
                <p>Download Resume</p>
              </a>
              <a
                href='#contact'
                className='flex items-center align-middle justify-center gap-x-2 bg-clip-border backdrop-blur border hover:border-amber-400 dark:hover:border-emerald-400  duration-200 mt-4 py-2 text-center font-medium rounded-[2em] hover:bg-amber-400 hover:text-gray-900 dark:hover:bg-emerald-400 text-md w-72 hover:w-full'
                aria-label='Go to contact section'
              >
                Get In Touch
              </a>
            </div>
            <ul className='flex items-center justify-center mt-10 md:justify-start gap-x-6'>
              {Object.entries(profile.links ?? {}).map((item) => {
                const [key, value] = item;
                return (
                  <li
                    key={key}
                    className='mb-5 duration-300 ease-linear gap-x-3 hover:text-yellow-400 dark:hover:text-emerald-400 hover:-translate-y-2'
                  >
                    <a
                      href={value}
                      aria-label={`Go to my ${key} profile`}
                      target='_blank'
                      rel='noreferer noopener'
                    >
                      {getIcon({ name: key, size: 26 })}
                    </a>
                  </li>
                );
              })}
              <li className='mb-4 duration-300 ease-linear gap-x-3 hover:text-yellow-400 dark:hover:text-emerald-400 hover:-translate-y-2'>
                <a
                  href={`mailto:${profile.email}`}
                  rel='noreferer noopener'
                  target='_blank'
                  aria-label='Open email client to send me a mail to my address'
                >
                  <BiEnvelope size={26} />
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}


