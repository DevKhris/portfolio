import type { ProfileType } from '@/types';
import { getSocialProfile } from '@/sanity/sanity.query';
import { ReactElement } from 'react';
import { BiEnvelope } from 'react-icons/bi';
import ContactForm from '../(components)/ContactForm';
import SocialLinks from '../(components)/SocialLinks';

export default async function ContactSection(): Promise<ReactElement<any>> {
  const socialProfile: ProfileType = await getSocialProfile();
  return (
    <section
      className='flex items-center justify-center h-screen align-middle scroll-mt-40 m-10'
      id='contact'
    >
      <div className='grid grid-cols-2'>
        <ContactForm />
        <div className='py-10 my-10 items-center align-center'>
          {socialProfile.links && (
            <div>
              <ul className='flex items-center justify-center gap-x-6'>
                <SocialLinks links={socialProfile.links} />
                <li className='flex items-center mb-5 duration-300 ease-linear gap-x-3 hover:text-yellow-400 dark:hover:text-emerald-400 hover:-translate-y-2'>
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
          )}
        </div>
      </div>
    </section>
  );
}







