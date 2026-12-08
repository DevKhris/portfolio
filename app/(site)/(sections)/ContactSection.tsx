import type { ProfileType } from '@/types';
import { getSocialProfile } from '@/sanity/sanity.query';
import { ReactElement } from 'react';
import { BiEnvelope } from 'react-icons/bi';
import ContactForm from '../(components)/ContactForm';
import SocialLinks from '../(components)/SocialLinks';
import { SectionTitle } from '../(components)/SectionTitle';

export default async function ContactSection(): Promise<ReactElement<any>> {
  const socialProfile: ProfileType = await getSocialProfile();
  return (
    <section
      className='snap-start flex flex-col items-center justify-center min-h-[calc(100dvh_-_var(--nav-h))] px-4 py-8'
      id='contact'
    >
      <SectionTitle>CONTACT.</SectionTitle>
      <div className='grid grid-cols-1 md:grid-cols-2 mx-10'>
        <ContactForm />
        <div className=' items-center align-center'>
          <div>
            <ul className='flex items-center justify-self-center align-middle gap-x-6'>
              {socialProfile.links && (
                <SocialLinks links={socialProfile.links} />
              )}
              <li className='duration-300 ease-linear hover:text-yellow-400 dark:hover:text-emerald-400 hover:-translate-y-2'>
                <a
                  href={`mailto:${socialProfile.email}`}
                  rel='noreferer noopener'
                  target='_blank'
                  aria-label='Open email client to send me a mail to my address'
                >
                  <BiEnvelope size={48} />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

