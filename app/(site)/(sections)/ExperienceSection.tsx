import { getExperience } from '@/sanity/sanity.query';
import type { ExperienceType } from '@/types';
import ExperienceItem from '../components/ExperienceItem';
import { ReactElement } from 'react';
import { SectionTitle } from '../(components)/SectionTitle';

export default async function ExperienceSection(): Promise<ReactElement<any>> {
  const experience: ExperienceType[] = (await getExperience()).sort(
    (a: ExperienceType, b: ExperienceType) =>
      new Date(b?.startDate).getTime() - new Date(a?.startDate).getTime()
  );

  return (
    <section
      className='snap-start flex flex-col items-center justify-between text-left min-h-[calc(100dvh_-_var(--nav-h))] px-4 py-8'
      id='experience'
    >
      <SectionTitle>
        EXPERIENCE.
      </SectionTitle>
      <div className='z-10 flex flex-col m-4 md:gap-y-12 md:m-0'>
        {experience?.map((experience) => (
          <ExperienceItem
            key={experience._id}
            url={experience.url}
            logo={experience.logo}
            name={experience.name}
            title={experience.title}
            startDate={experience.startDate}
            endDate={experience.endDate}
            description={experience.description}
          ></ExperienceItem>
        ))}
      </div>
    </section>
  );
}

