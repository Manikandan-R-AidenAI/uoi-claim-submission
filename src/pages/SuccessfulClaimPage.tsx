import { useNavigate } from 'react-router-dom'
import { CheckCircle } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function SuccessfulClaimPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header />
        <div className="flex-1 overflow-y-auto bg-white bg-gradient-to-b from-[#005eb8]/7 to-[#5c55eb]/7">
          <div className="flex flex-col items-center px-[16px] md:px-[32px] py-[32px] md:py-[48px] gap-[60px] h-full">
            <div className="w-full max-w-[980px] flex flex-col gap-[60px] flex-1">
              <div className="flex items-center gap-[4px]">
                <span className="text-[12px] font-bold leading-[16.8px] text-[#212121] font-[Noto_Sans]">Dashboard</span>
                <span className="text-[12px] leading-[16.8px] text-[#212121] font-[Noto_Sans]">›</span>
                <span className="text-[12px] leading-[16.8px] text-[#212121] font-[Noto_Sans]">Claims</span>
                <span className="text-[12px] leading-[16.8px] text-[#212121] font-[Noto_Sans]">›</span>
                <span className="text-[12px] font-bold leading-[16.8px] text-[#005eb8] font-[Noto_Sans]">Submit New Claim</span>
              </div>

              <div className="flex flex-col items-center justify-center px-[32px] md:px-[60px] py-[32px] gap-[32px] bg-white rounded-[12px] flex-1">
                <div className="w-[120px] h-[120px] bg-[#28a745] rounded-full flex items-center justify-center">
                  <CheckCircle className="w-[60px] h-[60px] text-white" />
                </div>

                <h1 className="text-[20px] font-bold leading-[24px] text-[#212121] font-[Noto_Sans] text-center">
                  Thank you for your submission.
                </h1>

                <p className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans] text-center max-w-[600px]">
                  We will process your claim submission and reach out within 14 working days. For further assistance, please contact us at 6222 7733 during business hours.
                </p>

                <div className="flex flex-col items-center gap-[16px]">
                  <button
                    onClick={() => navigate('/dashboard')}
                    className="flex items-center justify-center px-[24px] py-[14px] bg-[#005eb8] rounded-[8px] hover:opacity-90 transition-opacity"
                  >
                    <span className="text-[16px] font-medium leading-[24px] text-white font-[Noto_Sans]">Return to Dashboard</span>
                  </button>

                  <button
                    onClick={() => navigate('/submit-new-claim-1')}
                    className="text-[16px] font-medium leading-[24px] text-[#005eb8] font-[Noto_Sans] hover:underline transition-all"
                  >
                    Submit another claim
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  )
}
