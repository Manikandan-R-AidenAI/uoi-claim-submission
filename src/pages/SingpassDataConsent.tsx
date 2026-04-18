import { useNavigate } from 'react-router-dom'

export default function SingpassDataConsent() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row">
      <div className="w-full md:flex-1 flex flex-col justify-center items-center p-[24px] md:p-[48px] bg-white bg-gradient-to-b from-[#005eb8]/7 to-[#5c55eb]/7">
        <div className="w-full max-w-[420px] flex flex-col items-center gap-[32px] p-[32px] bg-white/70 bg-[radial-gradient(circle,_rgba(255,255,255,0.56)_0%,_rgba(255,255,255,0.08)_100%)] rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
          <div className="flex flex-col items-center gap-[12px]">
            <img src="/images/62d3a6c0d54a.png" className="w-[100px] h-[50px]" alt="UOI Logo" />
            <h1 className="font-[Noto_Sans] text-[28px] md:text-[32px] font-bold leading-[33.6px] md:leading-[38.4px] text-center text-[#212121]">
              Data Consent
            </h1>
            <p className="font-[Noto_Sans] text-[14px] md:text-[16px] leading-[21px] md:leading-[24px] text-center text-[#212121]">
              We need your consent to access your Singpass data to provide you with personalized insurance services.
            </p>
          </div>

          <div className="flex flex-col gap-[16px] w-full">
            <div className="flex flex-col gap-[12px] p-[16px] bg-white/50 rounded-[12px] border border-[#005eb8]/20">
              <h3 className="font-[Noto_Sans] text-[16px] font-semibold leading-[24px] text-[#212121]">Data we will access:</h3>
              <ul className="flex flex-col gap-[8px] text-[14px] leading-[21px] text-[#6e6e6e]">
                <li className="flex items-start gap-[8px]">
                  <span className="text-[#005eb8] mt-[2px]">•</span>
                  <span>Personal information (Name, NRIC, Date of Birth)</span>
                </li>
                <li className="flex items-start gap-[8px]">
                  <span className="text-[#005eb8] mt-[2px]">•</span>
                  <span>Contact details (Address, Phone, Email)</span>
                </li>
                <li className="flex items-start gap-[8px]">
                  <span className="text-[#005eb8] mt-[2px]">•</span>
                  <span>Employment information</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-[12px] p-[16px] bg-white/50 rounded-[12px] border border-[#005eb8]/20">
              <h3 className="font-[Noto_Sans] text-[16px] font-semibold leading-[24px] text-[#212121]">How we use your data:</h3>
              <ul className="flex flex-col gap-[8px] text-[14px] leading-[21px] text-[#6e6e6e]">
                <li className="flex items-start gap-[8px]">
                  <span className="text-[#005eb8] mt-[2px]">•</span>
                  <span>Pre-fill application forms</span>
                </li>
                <li className="flex items-start gap-[8px]">
                  <span className="text-[#005eb8] mt-[2px]">•</span>
                  <span>Provide personalized insurance recommendations</span>
                </li>
                <li className="flex items-start gap-[8px]">
                  <span className="text-[#005eb8] mt-[2px]">•</span>
                  <span>Streamline policy management</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-[12px] w-full">
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center justify-center px-[16px] py-[12px] gap-[10px] w-full h-[48px] bg-[#005eb8] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer hover:opacity-90 transition-opacity"
            >
              <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-white">Allow Access & Continue</span>
            </button>
            <button
              onClick={() => navigate('/')}
              className="flex items-center justify-center px-[16px] py-[12px] gap-[10px] w-full h-[48px] bg-white rounded-[8px] border border-[#005eb8] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] cursor-pointer hover:opacity-90 transition-opacity"
            >
              <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-[#005eb8]">Decline</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-[12px] w-full max-w-[420px] mt-[24px]">
          <p className="font-[Noto_Sans] text-[12px] leading-[18px] text-center text-[#6e6e6e]">
            Your data is protected and will only be used for the purposes stated above. You can withdraw consent at any time through your account settings.
          </p>
        </div>
      </div>
      <div className="hidden md:block md:flex-1">
        <img src="/images/e71174de16dc.jpg" className="w-full h-full object-cover" alt="Insurance" />
      </div>
    </div>
  )
}
