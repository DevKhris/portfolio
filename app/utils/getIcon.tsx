import { ReactElement } from 'react';

import {
  TfiLinkedin,
  TfiGithub,
  TfiTwitterAlt,
  TfiAlert,
} from 'react-icons/tfi';

type IconProps = {
  name: string;
  size?: number;
  children?: ReactElement<any>;
};

export default function getIcon({
  name,
  size,
  children,
}: IconProps): ReactElement<any> {
  const icons = {
    linkedin: <TfiLinkedin size={size}>{children}</TfiLinkedin>,
    twitter: <TfiTwitterAlt size={size}>{children}</TfiTwitterAlt>,
    github: <TfiGithub size={size}>{children}</TfiGithub>,
    default: <TfiAlert size={size}>{children}</TfiAlert>,
  };

  return icons[name];
}



