import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'

export function usePathname(): string {
  return useLocation().pathname
}

export function useRouter() {
  const navigate = useNavigate()

  return {
    push: (to: string) => navigate(to),
    replace: (to: string) => navigate(to, { replace: true }),
    refresh: () => navigate(0),
    back: () => navigate(-1),
  }
}

export function useSearchParamsCompat(): URLSearchParams {
  return useSearchParams()[0]
}

export { useSearchParamsCompat as useSearchParams }
