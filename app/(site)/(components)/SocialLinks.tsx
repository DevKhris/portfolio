import getIcon from '@/app/utils/getIcon';

interface SocialLinkProps {
  links: Record<string, string>;
}

export default async function SocialLinks({ links }: SocialLinkProps) {
  return Object.entries(links).map((item) => {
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
  });
}