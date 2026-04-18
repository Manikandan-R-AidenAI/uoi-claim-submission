import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LayoutDashboard, ChevronRight, ChevronDown, ArrowUpDown } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Claims() {
  const navigate = useNavigate()
  const [policyFilter, setPolicyFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')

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
                <span className="text-[12px] font-bold leading-[16.8px] text-[#005eb8] font-[Noto_Sans]">Claims</span>
              </div>

              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-[12px]">
                <h1 className="text-[24px] md:text-[32px] font-bold leading-[28.8px] md:leading-[38.4px] text-[#212121] font-[Noto_Sans]">Claims</h1>
                <button
                  onClick={() => navigate('/submit-new-claim-1')}
                  className="flex items-center justify-center px-[16px] py-[12px] bg-[#005eb8] rounded-[8px] shadow-[0px_1px_4px_rgba(0,0,0,0.05)] hover:opacity-90 transition-opacity"
                >
                  <span className="text-[16px] font-medium leading-[24px] text-white font-[Noto_Sans]">Submit Claim</span>
                </button>
              </div>

              <div className="bg-white rounded-[8px] shadow-[0px_1px_4px_rgba(0,0,0,0.05)] overflow-hidden">
                <div className="flex flex-col md:flex-row items-start md:items-center px-[24px] py-[16px] md:py-[24px] gap-[16px] md:gap-[24px] bg-white rounded-t-[8px]">
                  <div className="flex flex-col md:flex-row items-start md:items-center gap-[16px] flex-1">
                    <div className="flex items-center justify-between px-[16px] py-[12px] bg-white rounded-[8px] border border-[#000000] w-full md:w-[230px]">
                      <div className="flex items-center gap-[8px]">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Policy:</span>
                        <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">{policyFilter}</span>
                      </div>
                      <ChevronDown className="w-[16px] h-[16px]" />
                    </div>
                    <div className="flex items-center px-[16px] py-[12px] gap-[12px] bg-white rounded-[8px] border border-[#000000] w-full md:w-[230px]">
                      <div className="flex items-center gap-[8px] flex-1">
                        <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Status:</span>
                        <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">{statusFilter}</span>
                      </div>
                      <ChevronDown className="w-[16px] h-[16px]" />
                    </div>
                    <button className="text-[14px] leading-[21px] text-[#8d8d8d] font-[Noto_Sans] hover:text-[#212121] transition-colors">
                      Clear Filter
                    </button>
                  </div>
                </div>

                <div className="flex flex-col px-[16px] gap-[24px] bg-white rounded-b-[8px]">
                  <div className="flex flex-col overflow-hidden">
                    <div className="flex flex-col px-[24px] py-[12px] gap-[24px] border-b border-[#000000] rounded-t-[8px]">
                      <div className="hidden md:flex flex-wrap gap-[24px]">
                        <div className="w-[120px]">
                          <span className="text-[12px] font-medium leading-[16.8px] text-[#6e6e6e] font-[Noto_Sans]">Policy Product / Policy No.</span>
                        </div>
                        <div className="w-[250px]">
                          <span className="text-[12px] font-medium leading-[16.8px] text-[#6e6e6e] font-[Noto_Sans]">Claim Description</span>
                        </div>
                        <div className="w-[120px]">
                          <span className="text-[12px] font-medium leading-[16.8px] text-[#6e6e6e] font-[Noto_Sans]">Reference No.</span>
                        </div>
                        <div className="w-[80px]">
                          <span className="text-[12px] font-medium leading-[16.8px] text-[#6e6e6e] font-[Noto_Sans]">Status</span>
                        </div>
                        <div className="flex items-center gap-[4px] w-[134px]">
                          <span className="text-[12px] font-medium leading-[16.8px] text-[#6e6e6e] font-[Noto_Sans]">Date Submitted</span>
                          <ArrowUpDown className="w-[16px] h-[16px]" />
                        </div>
                        <div className="flex-1">
                          <span className="text-[12px] font-medium leading-[16.8px] text-[#6e6e6e] font-[Noto_Sans]">Action</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 flex items-center justify-center py-[48px]">
                      <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">No history yet</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <span className="text-[14px] leading-[21px] text-[#8d8d8d] font-[Noto_Sans]">Showing 0 out of 0 record(s)</span>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  )
}
