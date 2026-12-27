import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'

const SiteLayout = lazy(() => import('./components/site/SiteLayout'))
const AdminGuard = lazy(() => import('./components/admin/AdminGuard'))
const Achievements = lazy(() => import('./pages/Achievements'))
const Blog = lazy(() => import('./pages/Blog'))
const BlogPost = lazy(() => import('./pages/BlogPost'))
const Coaching = lazy(() => import('./pages/Coaching'))
const Contact = lazy(() => import('./pages/Contact'))
const Home = lazy(() => import('./pages/Home'))
const NotFound = lazy(() => import('./pages/NotFound'))
const Privacy = lazy(() => import('./pages/Privacy'))
const Speaking = lazy(() => import('./pages/Speaking'))
const Story = lazy(() => import('./pages/Story'))
const AdminAchievements = lazy(() => import('./pages/admin/Achievements'))
const AdminBlog = lazy(() => import('./pages/admin/Blog'))
const Dashboard = lazy(() => import('./pages/admin/Dashboard'))
const Enquiries = lazy(() => import('./pages/admin/Enquiries'))
const EnquiryDetail = lazy(() => import('./pages/admin/EnquiryDetail'))
const Login = lazy(() => import('./pages/admin/Login'))
const Media = lazy(() => import('./pages/admin/Media'))
const Settings = lazy(() => import('./pages/admin/Settings'))

function page(element: ReactNode) {
  return <Suspense fallback={<div className="min-h-[60vh]" />}>{element}</Suspense>
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: page(<SiteLayout />),
    children: [
      { index: true, element: page(<Home />) },
      { path: 'story', element: page(<Story />) },
      { path: 'coaching', element: page(<Coaching />) },
      // The page's old address.
      { path: 'programs', element: <Navigate to="/coaching" replace /> },
      { path: 'speaking', element: page(<Speaking />) },
      { path: 'achievements', element: page(<Achievements />) },
      { path: 'blog', element: page(<Blog />) },
      { path: 'blog/:slug', element: page(<BlogPost />) },
      { path: 'contact', element: page(<Contact />) },
      { path: 'privacy', element: page(<Privacy />) },
    ],
  },
  { path: '/admin/login', element: page(<Login />) },
  {
    path: '/admin',
    element: page(<AdminGuard />),
    children: [
      { index: true, element: page(<Dashboard />) },
      { path: 'enquiries', element: page(<Enquiries />) },
      { path: 'enquiries/:id', element: page(<EnquiryDetail />) },
      { path: 'blog', element: page(<AdminBlog />) },
      { path: 'blog/new', element: page(<AdminBlog />) },
      { path: 'blog/:id/edit', element: page(<AdminBlog />) },
      { path: 'achievements', element: page(<AdminAchievements />) },
      { path: 'achievements/new', element: page(<AdminAchievements />) },
      { path: 'achievements/:id/edit', element: page(<AdminAchievements />) },
      { path: 'media', element: page(<Media />) },
      { path: 'media/new', element: page(<Media />) },
      { path: 'media/:id/edit', element: page(<Media />) },
      { path: 'settings', element: page(<Settings />) },
    ],
  },
  { path: '*', element: page(<NotFound />) },
])
