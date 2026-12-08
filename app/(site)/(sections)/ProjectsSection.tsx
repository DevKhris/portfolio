import { ReactElement } from 'react';
import { getProjects } from '@/sanity/sanity.query';
import type { ProjectType } from '@/types';
import ProjectsSlider from '../components/ProjectsSlider';
import { SectionTitle } from '../(components)/SectionTitle';

export default async function ProjectsSection(): Promise<ReactElement<any>> {
  const projects: ProjectType[] = await getProjects();

  return (
    <section
      className='snap-start flex flex-col items-center justify-center text-center min-h-[calc(100dvh_-_var(--nav-h))] px-4 py-8'
      id='projects'
    >
      <SectionTitle>
        PROJECTS.
      </SectionTitle>
      <p className='text-zinc-200 text-1xl overflow-clip'>
        Here u can see a showcase of projects and tools i&#39;ve developed,
        designed and built
        <br />
        across the time with many clients, to resolve problems and fit different
        aspects of their business necessities.
      </p>

      <div className='container slider-container md:py-4 '>
        <ProjectsSlider projects={projects}></ProjectsSlider>
      </div>
    </section>
  );
}


