import AboutSection from './(sections)/AboutSection';
import ExperienceSection from './(sections)/ExperienceSection';
import SkillsSection from './(sections)/SkillsSection';
import ProjectsSection from './(sections)/ProjectsSection';
import ContactSection from './(sections)/ContactSection';
import { ReactElement } from 'react';
import type { Metadata } from 'next';

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
  title: process.env.NEXT_PORTFOLIO_NAME,
  description: process.env.NEXT_PORTFOLIO_DESCRIPTION,
  openGraph: {
    images: '',
  },
};

export default function Home(): ReactElement<any> {
  return (
    <>
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </>
  );
}
