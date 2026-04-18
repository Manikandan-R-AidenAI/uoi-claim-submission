import { useNavigate } from 'react-router-dom'

export default function OnboardingWelcome() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row">
      <div className="w-full md:flex-1 flex flex-col justify-center items-center p-[24px] md:p-[48px] bg-white bg-gradient-to-b from-[#005eb8]/7 to-[#5c55eb]/7">
        <div className="w-full max-w-[420px] flex flex-col items-center gap-[32px] p-[32px] bg-white/70 bg-[radial-gradient(circle,_rgba(255,255,255,0.56)_0%,_rgba(255,255,255,0.08)_100%)] rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
          <div className="flex flex-col items-center gap-[16px]">
            <img src="/images/62d3a6c0d54a.png" className="w-[100px] h-[50px]" alt="UOI Logo" />
            <div className="flex items-center justify-center w-[80px] h-[80px] bg-[#d8ffe2] rounded-full">
              <span className="text-[40px]">🎉</span>
            </div>
            <h1 className="font-[Noto_Sans] text-[28px] md:text-[32px] font-bold leading-[33.6px] md:leading-[38.4px] text-center text-[#212121]">
              Welcome to UOI!
            </h1>
            <p className="font-[Noto_Sans] text-[14px] md:text-[16px] leading-[21px] md:leading-[24px] text-center text-[#6e6e6e]">
              Your account has been set up successfully. You're now ready to manage your insurance policies and claims with ease.
            </p>
          </div>

          <div className="flex flex-col gap-[12px] w-full">
            <div className="flex items-start gap-[12px] p-[16px] bg-[#f0f6ff] rounded-[8px] border border-[#b3d1ff]">
              <div className="flex items-center justify-center w-[32px] h-[32px] bg-[#005eb8] rounded-full shrink-0 mt-[2px]">
                <span className="text-white text-[14px]">1</span>
              </div>
              <div className="flex flex-col gap-[4px]">
                <span className="font-[Noto_Sans] text-[14px] font-medium leading-[21px] text-[#212121]">View Your Policies</span>
                <span className="font-[Noto_Sans] text-[12px] leading-[18px] text-[#6e6e6e]">See all your active and past insurance policies in one place.</span>
              </div>
            </div>
            <div className="flex items-start gap-[12px] p-[16px] bg-[#f0f6ff] rounded-[8px] border border-[#b3d1ff]">
              <div className="flex items-center justify-center w-[32px] h-[32px] bg-[#005eb8] rounded-full shrink-0 mt-[2px]">
                <span className="text-white text-[14px]">2</span>
              </div>
              <div className="flex flex-col gap-[4px]">
                <span className="font-[Noto_Sans] text-[14px] font-medium leading-[21px] text-[#212121]">Submit Claims Easily</span>
                <span className="font-[Noto_Sans] text-[12px] leading-[18px] text-[#6e6e6e]">File and track insurance claims directly from the app.</span>
              </div>
            </div>
            <div className="flex items-start gap-[12px] p-[16px] bg-[#f0f6ff] rounded-[8px] border border-[#b3d1ff]">
              <div className="flex items-center justify-center w-[32px] h-[32px] bg-[#005eb8] rounded-full shrink-0 mt-[2px]">
                <span className="text-white text-[14px]">3</span>
              </div>
              <div className="flex flex-col gap-[4px]">
                <span className="font-[Noto_Sans] text-[14px] font-medium leading-[21px] text-[#212121]">Exclusive Rewards</span>
                <span className="font-[Noto_Sans] text-[12px] leading-[18px] text-[#6e6e6e]">Enjoy member-only discounts and offers from our partners.</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center justify-center px-[40px] py-[14px] gap-[10px] w-full h-[52px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity"
          >
            <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-white">Go to Dashboard</span>
          </button>
        </div>
      </div>
      <div className="hidden md:block md:flex-1">
        <img src="/images/e71174de16dc.jpg" className="w-full h-full object-cover" alt="Insurance" />
      </div>
    </div>
  )
}
