import { Outlet } from 'react-router-dom'
import SiteChrome from './SiteChrome'

export default function SiteLayout() {
  return <SiteChrome><Outlet /></SiteChrome>
}
