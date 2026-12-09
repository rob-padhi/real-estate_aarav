export const pagePaths = {
  home: '/',
  about: '/about-us',
  projects: '/projects',
  contact: '/contact-us',
  project: '/projects/the-grove-residences',
  notFound: '/404',
} as const
export type Page = keyof typeof pagePaths
export const projectSlugs = ['the-grove-residences', 'aaranya-parkside', 'the-palm-court']
