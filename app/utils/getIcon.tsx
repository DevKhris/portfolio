import type { IconType } from 'react-icons';
import { ReactElement } from 'react';
import {
  TfiLinkedin,
  TfiGithub,
  TfiTwitterAlt,
  TfiAlert,
} from 'react-icons/tfi';

const icons: Record<string, IconType> = {
  linkedin: TfiLinkedin,
  twitter: TfiTwitterAlt,
  github: TfiGithub,

};

type IconProps = {
  name: string;
  size?: number;
};

export default function getIcon({
  name,
  size = 24,
}: IconProps): ReactElement<IconType> {
  const Icon = icons[name.toLowerCase()] ?? TfiAlert;
  return <Icon size={size} />;
}