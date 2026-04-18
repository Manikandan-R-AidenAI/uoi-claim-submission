import { useState } from 'react'
import { LayoutDashboard, ChevronRight } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Partnership() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filters = ['All', 'Dining', 'Lifestyle', 'Service', 'Travel']

  const partnerships = [
    { id: 1, image: '/images/8c9cf58c8f01.png', logo: '/images/1f3edbc7c213.png', title: '10% off KITH by Casa Products', description: 'Enter promo code UOIKITH10 at checkout on www.kith.sg to enjoy the offer.', buttonText: 'Shop Now' },
    { id: 2, image: '/images/5f25bf061e7a.jpg', logo: '/images/10cc9e95518f.png', title: '10% off Cat & the Fiddle Cakes', description: 'Enter promo code UOICATFIDDLE10 at checkout on www.catandthefiddle to enjoy the offer.', buttonText: 'Shop Now' },
    { id: 3, image: '/images/0596506e1e01.png', logo: '/images/238315a425ad.png', title: '$5 Credit Reward for HEYMAX New User Sign Up', description: 'Enter promo code UOIHEYMAX5 during registration to enjoy $5 credit.', buttonText: 'Sign Up' },
    { id: 4, image: '/images/961999de2c6d.png', logo: '/images/c39805393b03.png', title: '10% off Mr. Bucket Chocolaterie (min S$50 spend)', description: 'Enter promo code UOIMRBUCKET10 at checkout on www.mrbucket.sg to enjoy.', buttonText: 'Shop Now' },
    { id: 5, image: '/images/d72a5a1ab69e.jpg', logo: '/images/9c54ecb410dd.jpg', title: 'Complimentary Wellness Talk by Health Collective', description: 'Enjoy a complimentary wellness talk (worth $80), limited slots available for UOI customers.', buttonText: 'View Now' },
  ]

  const showComingSoon = activeFilter !== 'All'

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header />
        <div className="flex-1 overflow-y-auto bg-white bg-gradient-to-b from-[#005eb8]/7 to-[#5c55eb]/7">
          <div className="flex flex-col items-center px-[16px] md:px-[32px] py-[32px] md:py-[48px] gap-[28px]">
            <div className="w-full max-w-[980px] flex flex-col gap-[32px]">
              <div className="flex items-center gap-[4px]">
                <LayoutDashboard className="w-[16px] h-[16px]" />
                <ChevronRight className="w-[10px] h-[17px]" />
                <span className="font-[Noto_Sans] text-[12px] font-bold leading-[16.8px] text-[#005eb8]">Rewards</span>
              </div>

              <h1 className="font-[Noto_Sans] text-[24px] md:text-[32px] font-bold leading-[38.4px] text-[#212121]">Rewards</h1>

              <div className="flex flex-wrap gap-[12px] md:gap-[16px]">
                {filters.map(filter => (
                  <button key={filter} onClick={() => setActiveFilter(filter)}
                    className={`flex justify-center items-center px-[20px] py-[8px] rounded-[24px] font-[Noto_Sans] text-[14px] leading-[21px] transition-colors ${
                      activeFilter === filter
                        ? 'bg-[#005eb8] text-white font-medium'
                        : 'bg-white text-[#6e6e6e] border border-[#000000] hover:bg-[#f9f9f9]'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              {showComingSoon ? (
                <p className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">Coming soon!</p>
              ) : (
                <div className="flex flex-col gap-[20px]">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px]">
                    {partnerships.slice(0, 3).map(p => (
                      <div key={p.id} className="flex flex-col w-full shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] relative">
                        <img src={p.image} className="w-full h-[176px] object-cover rounded-tl-[8px] rounded-tr-[8px]" alt="Partnership" />
                        <div className="flex flex-col justify-between p-[16px] gap-[24px] flex-1 bg-white rounded-bl-[8px] rounded-br-[8px]">
                          <div className="flex flex-col gap-[12px]">
                            <h3 className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-[#212121]">{p.title}</h3>
                            <p className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#6e6e6e]">{p.description}</p>
                          </div>
                          <button className="flex justify-center items-center px-[16px] py-[12px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity">
                            <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-white">{p.buttonText}</span>
                          </button>
                        </div>
                        <img src={p.logo} className="absolute bottom-[72px] right-[16px] w-[52px] h-[52px] rounded-full object-cover" alt="Brand logo" />
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                    {partnerships.slice(3, 5).map(p => (
                      <div key={p.id} className="flex flex-col w-full shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] relative">
                        <img src={p.image} className="w-full h-[176px] object-cover rounded-tl-[8px] rounded-tr-[8px]" alt="Partnership" />
                        <div className="flex flex-col justify-between p-[16px] gap-[24px] flex-1 bg-white rounded-bl-[8px] rounded-br-[8px]">
                          <div className="flex flex-col gap-[12px]">
                            <h3 className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-[#212121]">{p.title}</h3>
                            <p className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#6e6e6e]">{p.description}</p>
                          </div>
                          <button className="flex justify-center items-center px-[16px] py-[12px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity">
                            <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-white">{p.buttonText}</span>
                          </button>
                        </div>
                        <img src={p.logo} className="absolute bottom-[72px] right-[16px] w-[52px] h-[52px] rounded-full object-cover" alt="Brand logo" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  )
}
