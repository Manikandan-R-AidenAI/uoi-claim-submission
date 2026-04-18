import { useNavigate } from 'react-router-dom'

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row">
      <div className="w-full md:flex-1 flex flex-col justify-center items-center p-[24px] md:p-[48px] bg-white bg-gradient-to-b from-[#005eb8]/7 to-[#5c55eb]/7">
        <div className="w-full max-w-[420px] flex flex-col items-center gap-[32px] p-[32px] bg-white/70 bg-[radial-gradient(circle,_rgba(255,255,255,0.56)_0%,_rgba(255,255,255,0.08)_100%)] rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
          <div className="flex flex-col items-center gap-[12px]">
            <img src="/images/62d3a6c0d54a.png" className="w-[100px] h-[50px]" alt="UOI Logo" />
            <h1 className="font-[Noto_Sans] text-[28px] md:text-[32px] font-bold leading-[33.6px] md:leading-[38.4px] text-center text-[#212121]">
              Welcome to UOI Customer Portal
            </h1>
            <p className="font-[Noto_Sans] text-[14px] md:text-[16px] leading-[21px] md:leading-[24px] text-center text-[#212121]">
              Manage all your policies in one portal.
            </p>
          </div>

          <div className="flex flex-col items-center gap-[24px] w-full">
            <button
              onClick={() => navigate('/singpass-login')}
              className="cursor-pointer hover:opacity-90 transition-opacity"
            >
              <img src="/images/26993fa52716.png" className="w-[200px] h-[42px]" alt="Login with Singpass" />
            </button>

            <div className="flex items-center gap-[16px] w-full">
              <div className="flex-1 h-[1px] bg-[#e0e0e0]" />
              <p className="font-[Noto_Sans] text-[14px] md:text-[16px] leading-[21px] md:leading-[24px] text-center text-[#212121]">
                or
              </p>
              <div className="flex-1 h-[1px] bg-[#e0e0e0]" />
            </div>

            <button
              onClick={() => navigate('/login-with-nric-fin')}
              className="flex items-center justify-center px-[16px] py-[12px] gap-[10px] w-[200px] h-[42px] bg-white rounded-[8px] border border-[#005eb8] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer hover:opacity-90 transition-opacity"
            >
              <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-[#005eb8]">
                Log in with NRIC/FIN
              </span>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-[12px] w-full max-w-[420px] mt-[24px]">
          <p className="font-[Noto_Sans] text-[14px] leading-[21px] text-center text-[#6e6e6e]">
            Don't have an account?{' '}
            <span
              onClick={() => navigate('/create-account-with-nric-1-1')}
              className="text-[#0d6efd] cursor-pointer hover:underline"
            >
              Create an account
            </span>
          </p>
          <p className="font-[Noto_Sans] text-[14px] leading-[21px] text-center text-[#6e6e6e]">
            If you're experiencing login issues, please contact us at{' '}
            <span className="text-[#0d6efd]">help@uoi.com.sg</span>.
          </p>
        </div>
      </div>

      <div className="hidden md:block md:flex-1">
        <img src="/images/e71174de16dc.jpg" className="w-full h-full object-cover" alt="Insurance" />
      </div>
    </div>
  )
}
