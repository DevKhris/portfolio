import { PortableTextBlock } from "sanity";

export type ProfileType = {
  _id: string;
  fullName?: string;
  headline?: string;
  profileImage?: {
    alt: string;
    image: string;
  };
  shortBio?: string;
  email?: string;
  fullBio?: PortableTextBlock[];
  location?: string;
  resumeURL?: string;
  socialLinks?: string[];
  links?: Record<string, string>;
  skills?: string[];
  soft_skills?: string[] | null | undefined
};
