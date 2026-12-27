import { useEffect, useState, type ReactNode } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import AdminShell from './AdminShell'
import { createSupabaseBrowserClient } from '@/lib/supabase/client'

type AdminCheck = { userId: string; result: 'admin' | 'not-admin' | 'error' }

// This only decides what to show. The database enforces the same rule with RLS.
export default function AdminGuard({ children }: { children?: ReactNode }) {
  const location = useLocation()
  const [configurationError, setConfigurationError] = useState(false)
  // undefined: session not known yet. null: signed out.
  const [userId, setUserId] = useState<string | null | undefined>(undefined)
  const [check, setCheck] = useState<AdminCheck | null>(null)

  useEffect(() => {
    let active = true
    let unsubscribe = () => {}

    try {
      const supabase = createSupabaseBrowserClient()
      void supabase.auth.getSession().then(({ data, error }) => {
        if (!active) return
        if (error) console.error('Admin session check failed:', error.message)
        setUserId(error ? null : data.session?.user.id ?? null)
      }).catch((error: unknown) => {
        if (!active) return
        console.error('Admin session check failed:', error)
        setUserId(null)
      })
      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        if (active) setUserId(session?.user.id ?? null)
      })
      unsubscribe = () => data.subscription.unsubscribe()
    } catch (error) {
      console.error('Admin Supabase configuration error:', error)
      setConfigurationError(true)
    }

    return () => {
      active = false
      unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!userId) return
    let active = true

    void (async () => {
      let result: AdminCheck['result'] = 'error'
      try {
        const { data, error } = await createSupabaseBrowserClient().rpc('is_admin')
        if (error) throw error
        result = data === true ? 'admin' : 'not-admin'
      } catch (error) {
        console.error('Admin permission check failed:', error)
      }
      if (active) setCheck({ userId, result })
    })()

    return () => { active = false }
  }, [userId])

  if (configurationError) {
    return <main className="min-h-screen bg-[#F5F1E8] p-8 text-[#1E1E1E]"><div className="mx-auto mt-16 max-w-2xl rounded-lg border border-[#B8B8B0] bg-white p-8"><h1 className="font-display text-3xl">Admin is not configured</h1><p className="mt-4 text-sm leading-6 text-[#606058]">Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY before using the admin panel.</p></div></main>
  }
  if (userId === null) return <Navigate to="/admin/login" replace state={{ from: location }} />
  // A result for another account does not count.
  if (!userId || check?.userId !== userId) return <div className="fixed inset-0 z-[60] bg-[#F5F1E8]" />
  if (check.result !== 'admin') return <AccessDenied failed={check.result === 'error'} />

  return <AdminShell>{children ?? <Outlet />}</AdminShell>
}

function AccessDenied({ failed }: { failed: boolean }) {
  const [signOutError, setSignOutError] = useState(false)

  async function signOut() {
    const { error } = await createSupabaseBrowserClient().auth.signOut()
    // On success AdminGuard sees the ended session and opens the login page.
    if (error) setSignOutError(true)
  }

  return (
    <main className="min-h-screen bg-[#F5F1E8] p-8 text-[#1E1E1E]">
      <div className="mx-auto mt-16 max-w-2xl rounded-lg border border-[#B8B8B0] bg-white p-8">
        <h1 className="font-display text-3xl">{failed ? 'Could not check your access' : 'No admin access'}</h1>
        <p className="mt-4 text-sm leading-6 text-[#606058]">{failed ? 'Please check your connection and try again.' : 'You are signed in, but this account is not an admin.'}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {failed && <button type="button" onClick={() => window.location.reload()} className="rounded-md bg-[#1E1E1E] px-4 py-3 text-sm font-semibold text-[#F5F1E8]">Try again</button>}
          <button type="button" onClick={() => void signOut()} className="rounded-md border border-[#1E1E1E] px-4 py-3 text-sm font-semibold">Sign out</button>
        </div>
        {signOutError && <p role="alert" className="mt-4 text-sm text-red-700">Could not sign out. Please try again.</p>}
      </div>
    </main>
  )
}
