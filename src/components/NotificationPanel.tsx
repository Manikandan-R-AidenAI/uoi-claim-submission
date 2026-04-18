import { X, Bell } from 'lucide-react'

interface NotificationPanelProps {
  onClose: () => void
}

const notifications = [
  {
    id: 1,
    title: 'Claim Update',
    message: 'Your claim CLM-2024-001 has been approved.',
    time: '2 hours ago',
    unread: true,
  },
  {
    id: 2,
    title: 'Policy Renewal Reminder',
    message: 'Your InsureTravel policy expires in 30 days. Renew now.',
    time: '1 day ago',
    unread: true,
  },
  {
    id: 3,
    title: 'New Reward Available',
    message: '10% off Cat & the Fiddle Cakes - limited time offer.',
    time: '3 days ago',
    unread: false,
  },
  {
    id: 4,
    title: 'Password Changed',
    message: 'Your account password was successfully updated.',
    time: '1 week ago',
    unread: false,
  },
]

export default function NotificationPanel({ onClose }: NotificationPanelProps) {
  return (
    <div className="absolute top-[56px] right-[24px] z-50 w-[380px] bg-white rounded-[12px] shadow-[0px_4px_24px_0px_rgba(0,0,0,0.12)] border border-[#e0e0e0]">
      <div className="flex items-center justify-between px-[20px] py-[16px] border-b border-[#e0e0e0]">
        <div className="flex items-center gap-[8px]">
          <Bell className="w-[20px] h-[20px] text-[#212121]" />
          <span className="font-[Noto_Sans] text-[16px] font-bold leading-[24px] text-[#212121]">Notifications</span>
          <span className="flex items-center justify-center w-[20px] h-[20px] bg-[#005eb8] rounded-full">
            <span className="font-[Noto_Sans] text-[11px] font-medium text-white">2</span>
          </span>
        </div>
        <button onClick={onClose} className="p-[4px] hover:bg-[#f5f5f5] rounded-[4px] transition-colors">
          <X className="w-[20px] h-[20px] text-[#6e6e6e]" />
        </button>
      </div>
      <div className="flex flex-col max-h-[400px] overflow-y-auto">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`flex items-start gap-[12px] px-[20px] py-[16px] border-b border-[#f5f5f5] hover:bg-[#f9f9f9] cursor-pointer transition-colors ${n.unread ? 'bg-[#f0f6ff]' : ''}`}
          >
            <div className={`w-[8px] h-[8px] rounded-full mt-[6px] shrink-0 ${n.unread ? 'bg-[#005eb8]' : 'bg-transparent'}`} />
            <div className="flex flex-col gap-[4px] flex-1">
              <span className="font-[Noto_Sans] text-[14px] font-medium leading-[21px] text-[#212121]">{n.title}</span>
              <span className="font-[Noto_Sans] text-[13px] leading-[19.5px] text-[#6e6e6e]">{n.message}</span>
              <span className="font-[Noto_Sans] text-[12px] leading-[18px] text-[#8d8d8d]">{n.time}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="px-[20px] py-[12px] text-center">
        <button className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#005eb8] hover:underline transition-all">
          View all notifications
        </button>
      </div>
    </div>
  )
}
