import { useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronRight, ShieldCheck, Car, Home, User, Plane, Heart } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="h-screen flex flex-row overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <div className="flex-1 overflow-y-auto flex flex-col">
          <div className="flex flex-col items-center py-[48px] px-[32px] pb-[100px] gap-[28px] w-full bg-white bg-gradient-to-b from-[#005eb8]/7 to-[#5c55eb]/7 flex-1">
            <div className="flex flex-col gap-[32px] w-full max-w-[980px]">

              <div className="flex flex-col gap-[24px] w-full">
                <div className="flex flex-col justify-center gap-[12px] w-full">
                  <h1 className="font-[Noto_Sans] text-[32px] font-bold leading-[38.4px] text-[#212121]">
                    Good evening, Chris 👋
                  </h1>
                  <p className="font-[Noto_Sans] text-[16px] leading-[24px] text-[#6e6e6e]">
                    Here's an overview of your insurance policies and recent activities
                  </p>
                </div>
                <div className="flex flex-col justify-center items-center gap-[12px] w-full h-[270px] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
                  <img src="/images/dfae6f8abb94.png" className="w-full h-[270px] rounded-[8px] object-cover" alt="Banner" />
                </div>
              </div>

              <div className="flex flex-col gap-[20px] w-full">
                <h2 className="font-[Noto_Sans] text-[20px] font-bold leading-[24px] text-[#212121]">Quick Actions</h2>
                <div className="flex gap-[20px] w-full">
                  {[
                    { icon: <ShieldCheck className="w-[24px] h-[24px]" />, title: 'Submit Claim', sub: 'Prepare documents for claims', onClick: () => navigate('/submit-new-claim-1') },
                    { icon: <Plane className="w-[24px] h-[24px]" />, title: 'Buy New Policy', sub: 'Explore a wide range of policies', onClick: () => navigate('/policies') },
                    { icon: <Home className="w-[24px] h-[24px]" />, title: 'Help & Support', sub: 'Learn more about our FAQs', onClick: () => navigate('/faq') },
                  ].map((action, i) => (
                    <div
                      key={i}
                      onClick={action.onClick}
                      className="flex flex-col py-[16px] px-[16px] gap-[24px] flex-1 bg-white rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer hover:opacity-90 transition-opacity"
                    >
                      <div className="flex gap-[12px]">
                        {action.icon}
                        <div className="flex flex-col justify-center gap-[4px]">
                          <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-[#212121]">{action.title}</span>
                          <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#6e6e6e]">{action.sub}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-[20px] w-full">
                <div className="flex items-center gap-[28px] w-full">
                  <div className="flex items-center gap-[8px] flex-1">
                    <span className="font-[Noto_Sans] text-[20px] font-bold leading-[24px] text-[#212121]">Your Coverage</span>
                    <span className="font-[Noto_Sans] text-[20px] leading-[24px] text-[#6e6e6e]">(5)</span>
                  </div>
                  <div
                    onClick={() => navigate('/policies')}
                    className="flex items-center gap-[12px] cursor-pointer hover:opacity-70 transition-opacity"
                  >
                    <span className="font-[Noto_Sans] text-[16px] leading-[24px] text-[#0d6efd]">View All</span>
                    <ArrowRight className="w-[16px] h-[16px] text-[#0d6efd]" />
                  </div>
                </div>

                <div className="w-full grid grid-cols-2 gap-[20px]">
                  {[
                    { Icon: Plane, name: 'Travel', covered: true, policyNo: 'PNF320104124A23', promoText: 'New trip? Get covered in 2 minutes.' },
                    { Icon: Car, name: 'Motor', covered: false, desc: 'Protect your car from $X/year with your pre-filled details. Get quote here.' },
                    { Icon: User, name: 'Helper', covered: true, policyNo: 'HLP820104124B45' },
                    { Icon: Home, name: 'Home', covered: true, policyNo: 'HOM520104124C67' },
                    { Icon: Heart, name: 'Hospitalisation Protection', covered: false, desc: 'Cover day-to-day expenses when hospitalised from $X/year. Get quote here.' },
                    { Icon: ShieldCheck, name: 'Personal Accident', covered: false, desc: 'Get medical coverage for accidents from $X/year. Get quote here.' },
                  ].map((item, i) => (
                    <div key={i} className="flex flex-col overflow-hidden flex-1 w-full min-h-[200px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
                      <div className="flex py-[16px] px-[16px] gap-[24px] bg-white rounded-tl-[8px] rounded-tr-[8px] border-b border-black/10">
                        <div className="flex items-center gap-[8px] flex-1">
                          <item.Icon className="w-[24px] h-[24px]" />
                          <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-[#212121]">{item.name}</span>
                        </div>
                        <div className={`flex justify-center items-center py-[4px] px-[8px] rounded-[24px] ${item.covered ? 'bg-[#d8ffe2]' : 'bg-[#f5f5f5]'}`}>
                          <span className={`font-[Noto_Sans] text-[12px] font-medium leading-[16.8px] ${item.covered ? 'text-[#38a169]' : 'text-[#8d8d8d]'}`}>
                            {item.covered ? 'COVERED' : 'NOT COVERED'}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col py-[16px] px-[16px] gap-[12px] flex-1 bg-white rounded-bl-[8px] rounded-br-[8px]">
                        {item.covered && item.policyNo && (
                          <>
                            {item.promoText && (
                              <div className="flex items-center py-[8px] px-[12px] gap-[8px] bg-gradient-to-b from-[#005eb8]/7 to-[#5c55eb]/7 rounded-[8px] border">
                                <span className="font-[Noto_Sans] text-[14px] font-medium leading-[21px] text-[#005eb8] flex-1">{item.promoText}</span>
                                <button className="flex items-center justify-center py-[8px] px-[16px] h-[32px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity">
                                  <span className="font-[Noto_Sans] text-[14px] font-medium leading-[21px] text-white">Buy Now</span>
                                </button>
                              </div>
                            )}
                            <button
                              onClick={() => navigate('/policies-individual-page')}
                              className="flex items-center py-[12px] px-[12px] gap-[4px] w-full bg-[#f9f9f9] rounded-[12px] cursor-pointer hover:opacity-90 transition-opacity"
                            >
                              <div className="flex flex-col gap-[4px] flex-1">
                                <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#6e6e6e] text-left">
                                  Policy No: {item.policyNo}
                                </span>
                              </div>
                              <ChevronRight className="w-[16px] h-[16px]" />
                            </button>
                          </>
                        )}
                        {!item.covered && item.desc && (
                          <span className="font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121]">{item.desc}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-[20px] w-full">
                <div className="flex items-center gap-[28px] w-full">
                  <span className="font-[Noto_Sans] text-[20px] font-bold leading-[24px] text-[#212121]">Rewards</span>
                  <div
                    onClick={() => navigate('/rewards')}
                    className="flex items-center gap-[12px] cursor-pointer hover:opacity-70 transition-opacity"
                  >
                    <span className="font-[Noto_Sans] text-[16px] leading-[24px] text-[#0d6efd]">View All</span>
                    <ArrowRight className="w-[16px] h-[16px] text-[#0d6efd]" />
                  </div>
                </div>
                <div className="flex items-start gap-[20px] overflow-hidden max-w-[980px]">
                  {[
                    { img: '/images/8c9cf58c8f01.png', logo: '/images/1f3edbc7c213.png', title: '10% off KITH by Casa Products', desc: 'Enter promo code UOIKITH10 at checkout on www.kith.sg', btn: 'Shop Now' },
                    { img: '/images/5f25bf061e7a.jpg', logo: '/images/10cc9e95518f.png', title: '10% off Cat & the Fiddle Cakes', desc: 'Enter promo code UOICATFIDDLE10 at checkout on www.catandthefiddle', btn: 'Shop Now' },
                    { img: '/images/0596506e1e01.png', logo: '/images/238315a425ad.png', title: '$5 Credit Reward for HEYMAX New User Sign Up', desc: 'Enter promo code UOIHEYMAX5 during registration to enjoy $5 credit.', btn: 'Sign Up' },
                  ].map((r, i) => (
                    <div key={i} className="flex flex-col w-[313px] shrink-0 shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] relative">
                      <img src={r.img} className="w-[313px] h-[176px] rounded-tl-[8px] rounded-tr-[8px] object-cover" alt="Reward" />
                      <div className="flex flex-col justify-between py-[16px] px-[16px] gap-[24px] flex-1 bg-white rounded-bl-[8px] rounded-br-[8px]">
                        <div className="flex flex-col gap-[12px]">
                          <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-[#212121]">{r.title}</span>
                          <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#6e6e6e]">{r.desc}</span>
                        </div>
                        <button className="flex justify-center items-center py-[12px] px-[16px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity">
                          <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-white">{r.btn}</span>
                        </button>
                      </div>
                      <img src={r.logo} className="absolute bottom-[60px] right-[16px] w-[52px] h-[52px] rounded-full" alt="Brand logo" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <Footer />
        </div>
      </div>
    </div>
  )
}
