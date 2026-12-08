import { getSkills } from '@/sanity/sanity.query';
import { SkillType } from '@/types';
import { ReactElement } from 'react';
import { Reorder } from "motion/react"
import { SkillItem } from '../components/SkillItem';
import { SectionTitle } from '../(components)/SectionTitle';

export default async function SkillsSection(): Promise<ReactElement<any>> {
  const skills: SkillType[] = await getSkills();

  return (
    <section
      className='snap-start flex flex-col items-center justify-center text-center min-h-[calc(100dvh_-_var(--nav-h))] px-4 py-8'
      id='skills'
    >
      <SectionTitle>SKILLS.</SectionTitle>

      <p className='text-zinc-200 text-1xl md:text-2xl'>
        I&apos;ve spent few years learning and working on my skills and
        knowledge. here are some of them
      </p>

      <div className='flex flex-wrap'>
        {skills &&
          skills?.map((data) => (
            <div
              key={data._id}
              className='grid items-center justify-between grid-flow-row grid-cols-3 gap-5 mt-8 align-middle md:grid-cols-5 lg:grid-cols-7'
            >
              {data.skills?.map((skill, id) => (
                <SkillItem
                  key={id}
                  skill={skill}
                ></SkillItem>
              ))}
            </div>
          ))}
      </div>
    </section>
  );
}

