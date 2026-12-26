import { useEffect, useState, type ReactNode } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import AdminShell from './AdminShell'
import { createSupabaseBrowserClient } from '@/lib/supabase/client'

export default function AdminGuard({ children }: { children?: ReactNode }) {
  const location = useLocation()
  const [state, setState] = useState<'loading' | 'authenticated' | 'unauthenticated' | 'configuration-error'>('loading')

  useEffect(() => {
    let active = true
    let unsubscribe = () => {}

    try {
      const supabase = createSupabaseBrowserClient()
      void supabase.auth.getSession().then(({ data, error }) => {
        if (!active) return
        if (error) {
          console.error('Admin session check failed:', error.message)
          setState('unauthenticated')
          return
        }
        setState(data.session ? 'authenticated' : 'unauthenticated')
      }).catch((error: unknown) => {
        if (!active) return
        console.error('Admin session check failed:', error)
        setState('unauthenticated')
      })
      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        if (active) setState(session ? 'authenticated' : 'unauthenticated')
      })
      unsubscribe = () => data.subscription.unsubscribe()
    } catch (error) {
      console.error('Admin Supabase configuration error:', error)
      setState('configuration-error')
    }

    return () => {
      active = false
      unsubscribe()
    }
  }, [])

  if (state === 'loading') return <div className="fixed inset-0 z-[60] bg-[#F5F1E8]" />
  if (state === 'configuration-error') {
    return <main className="min-h-screen bg-[#F5F1E8] p-8 text-[#1E1E1E]"><div className="mx-auto mt-16 max-w-2xl rounded-lg border border-[#B8B8B0] bg-white p-8"><h1 className="font-display text-3xl">Admin is not configured</h1><p className="mt-4 text-sm leading-6 text-[#606058]">Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY before using the admin panel.</p></div></main>
  }
  if (state === 'unauthenticated') return <Navigate to="/admin/login" replace state={{ from: location }} />

  return <AdminShell>{children ?? <Outlet />}</AdminShell>
}
