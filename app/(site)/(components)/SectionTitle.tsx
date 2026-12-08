import { ReactElement, ReactNode } from 'react';

export function SectionTitle({
  children,
}: {
  children: ReactNode;
}): ReactElement {
  return <div className='z-10 pt-4 pb-4 align-middle'>
    <h2 className='my-4 font-semibold leading-tight tracking-tight text-center md:text-5xl'>
      {children}
    </h2>
  </div>;
}
