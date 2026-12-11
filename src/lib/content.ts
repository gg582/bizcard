import fm from 'front-matter';
import profileSource from '@/content/profile.md?raw';
import aboutSource from '@/content/about.md?raw';
import interestsSource from '@/content/interests.md?raw';
import contactSource from '@/content/contact.md?raw';
import type {
  AboutContent,
  ContactContent,
  InterestsContent,
  ProfileContent,
} from '@/types/content';

const profileDocument = fm<Omit<ProfileContent, 'body'>>(profileSource);
const aboutDocument = fm<Omit<AboutContent, 'body'>>(aboutSource);
const interestsDocument = fm<Omit<InterestsContent, 'body'>>(interestsSource);
const contactDocument = fm<Omit<ContactContent, 'body'>>(contactSource);

export const profile: ProfileContent = { ...profileDocument.attributes };
export const about: AboutContent = {
  ...aboutDocument.attributes,
  body: aboutDocument.body.trim(),
};
export const interests: InterestsContent = { ...interestsDocument.attributes };
export const contact: ContactContent = {
  ...contactDocument.attributes,
  body: contactDocument.body.trim(),
};

export const githubProfileUrl = (username: string) =>
  `https://github.com/${encodeURIComponent(username)}`;

export const githubAvatarUrl = (username: string) =>
  `${githubProfileUrl(username)}.png?size=512`;
