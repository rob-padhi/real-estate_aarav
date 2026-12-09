import { createElement } from 'react'
import { createBrowserRouter, redirect } from 'react-router'
import Website from './App'
import { pagePaths, projectSlugs } from './navigation'

export const router = createBrowserRouter([
  { path: '/admin-preview', lazy: async () => ({ Component: (await import('./AdminPreview')).default }) },
  { path: pagePaths.home, element: createElement(Website, { page: 'home' }) },
  { path: pagePaths.about, element: createElement(Website, { page: 'about' }) },
  { path: pagePaths.projects, element: createElement(Website, { page: 'projects' }) },
  ...projectSlugs.map((slug, projectIndex) => ({
    path: `/projects/${slug}`,
    element: createElement(Website, { page: 'project', projectIndex }),
  })),
  { path: pagePaths.contact, element: createElement(Website, { page: 'contact' }) },
  { path: '/home', loader: () => redirect('/') },
  { path: '/about', loader: () => redirect(pagePaths.about) },
  { path: '/contact', loader: () => redirect(pagePaths.contact) },
  { path: '*', element: createElement(Website, { page: 'notFound' }) },
])
