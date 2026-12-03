import { identity } from './site';

/**
 * Contact channels. Set `email` and `linkedin` to enable them: channels that are `null` are not
 * rendered anywhere, so no empty or non-functional links appear on the site.
 */
export const contact: {
  github: string;
  email: string | null;
  linkedin: string | null;
} = {
  github: identity.github,
  email: null, // e.g. 'name@example.com'
  linkedin: null, // e.g. 'https://www.linkedin.com/in/your-profile'
};
