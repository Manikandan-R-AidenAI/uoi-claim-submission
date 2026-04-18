import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Home, Shield, FileText, Gift, User, HelpCircle, PanelLeft } from 'lucide-react'

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const navItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: Shield, label: 'Policies', path: '/policies' },
    { icon: FileText, label: 'Claims', path: '/claims' },
    { icon: Gift, label: 'Rewards', path: '/rewards' },
    { icon: User, label: 'Account', path: '/account-settings' },
    { icon: HelpCircle, label: 'FAQ', path: '/faq' },
  ]

  const isActive = (path: string) => {
    if (path === '/dashboard') return location.pathname === '/dashboard'
    return location.pathname.startsWith(path)
  }

  return (
    <aside className={`h-screen sticky top-0 shrink-0 flex flex-col justify-between bg-white border-r border-black/[0.05] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] transition-all duration-300 ${isCollapsed ? 'w-[72px]' : 'w-[240px]'}`}>
      <div className="flex flex-col gap-[24px] py-[24px] px-[16px]">
        {!isCollapsed && (
          <img src="/images/62d3a6c0d54a.png" className="w-[100px] h-[51px]" alt="UOI Logo" />
        )}
        {isCollapsed && <div className="h-[51px]" />}
        <nav className="flex flex-col gap-[12px]">
          {navItems.map((item) => {
            const active = isActive(item.path)
            const Icon = item.icon
            return (
              <div
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex items-center py-[10px] px-[12px] gap-[12px] rounded-[8px] cursor-pointer transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#005eb8]/10 to-[#5c55eb]/10'
                    : 'hover:bg-[#f9f9f9]'
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon className={`w-[24px] h-[24px] shrink-0 ${active ? 'text-[#005eb8]' : 'text-[#212121]'}`} />
                {!isCollapsed && (
                  <span className={`font-[Noto_Sans] text-[16px] font-medium leading-[24px] ${active ? 'text-[#005eb8]' : 'text-[#212121]'}`}>
                    {item.label}
                  </span>
                )}
              </div>
            )
          })}
        </nav>
      </div>
      <div className="flex justify-end items-center p-[16px]">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-[4px] hover:bg-gray-100 rounded-[4px] transition-colors"
        >
          <PanelLeft className="w-[24px] h-[24px]" />
        </button>
      </div>
    </aside>
  )
}
