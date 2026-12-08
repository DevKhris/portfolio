import { getProfile } from '@/sanity/sanity.query';
import type { ProfileType } from '@/types';
import { ReactElement } from 'react';
import getIcon from '@/app/utils/getIcon';
import { BiEnvelope } from 'react-icons/bi';

export default async function ContactSection(): Promise<ReactElement<any>> {
  const profile: ProfileType[] = await getProfile();

  return (
    <section
      className='flex items-center justify-center h-screen text-center align-middle scroll-mt-40'
      id='contact'
    >
      <div className='grid grid-cols-2'>
        <form
          action=''
          className='grid grid-cols-1 gap-4'
        >
          <h2 className='text-4xl font-semibold'>
            Let's connect and make amazing projects!
          </h2>
          <label htmlFor=''></label>
          <input type='text' />
          <label htmlFor=''></label>
          <input type='text' />
          <label htmlFor=''></label>
          <textarea
            name=''
            id=''
          ></textarea>
          <button type='submit'>Send</button>
        </form>
        <div className='py-10 my-10 items-center align-center'>
          {profile &&
            profile?.map((data: ProfileType) => (
              <div key={data._id}>
                <ul className='flex items-center justify-center gap-x-6'>
                  {Object.entries(data.socialLinks).map((item) => {
                    const [key, value] = item;
                    return (
                      <li
                        key={key}
                        className='flex items-center mb-5 duration-300 ease-linear gap-x-3 hover:text-yellow-400 dark:hover:text-emerald-400 hover:-translate-y-2'
                      >
                        <a
                          href={value}
                          aria-label={`Go to my ${key} profile`}
                          target='_blank'
                          rel='noreferer noopener'
                        >
                          {getIcon({ name: key, size: 48 })}
                        </a>
                      </li>
                    );
                  })}
                  <li className='flex items-center mb-5 duration-300 ease-linear gap-x-3 hover:text-yellow-400 dark:hover:text-emerald-400 hover:-translate-y-2'>
                    <a
                      href={`mailto:${data.email}`}
                      rel='noreferer noopener'
                      target='_blank'
                      aria-label='Open email client to send me a mail to my address'
                    >
                      <BiEnvelope size={48} />
                    </a>
                  </li>
                </ul>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}

