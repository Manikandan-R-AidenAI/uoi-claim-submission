import { useState } from 'react'
import { HelpCircle, Bell, User } from 'lucide-react'
import NotificationPanel from './NotificationPanel'

export default function Header() {
  const [showNotifications, setShowNotifications] = useState(false)

  return (
    <div className="relative">
      <header className="flex justify-between items-center py-[12px] px-[24px] h-[56px] bg-white border-b border-black/[0.05] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
        <div className="flex-1" />
        <div className="flex items-center gap-[20px]">
          <HelpCircle className="w-[24px] h-[24px] text-[#6e6e6e] cursor-pointer hover:opacity-70 transition-opacity" />
          <div className="relative">
            <Bell
              className="w-[24px] h-[24px] text-[#6e6e6e] cursor-pointer hover:opacity-70 transition-opacity"
              onClick={() => setShowNotifications(!showNotifications)}
            />
          </div>
          <div className="w-[1px] h-[32px] bg-black/[0.09] rounded-full" />
          <div className="flex items-center justify-center w-[56px] h-[32px] bg-[#b3d1ff] rounded-[16px] cursor-pointer hover:opacity-90 transition-opacity">
            <User className="w-[20px] h-[20px] text-[#005eb8]" />
          </div>
        </div>
      </header>
      {showNotifications && (
        <NotificationPanel onClose={() => setShowNotifications(false)} />
      )}
    </div>
  )
}
