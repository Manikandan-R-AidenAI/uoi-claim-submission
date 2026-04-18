import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LayoutDashboard, ChevronRight, ChevronDown, ChevronUp, Plane, Home, User, Car, Heart, ShieldCheck } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Policies() {
  const navigate = useNavigate()
  const [policyFilter, setPolicyFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [expandedSections, setExpandedSections] = useState<string[]>(['Travel', 'Home', 'Helper', 'Motor'])

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    )
  }

  const sections = [
    {
      key: 'Travel',
      Icon: Plane,
      count: 1,
      policies: [{ product: 'InsureTravel (Annual Trip)', policyNo: 'PNF320104124A23', period: '01 Jan 2024 - 31 Dec 2024', status: 'In Force' }]
    },
    {
      key: 'Home',
      Icon: Home,
      count: 1,
      policies: [{ product: 'InsureHome (Standard)', policyNo: 'HOM520104124C67', period: '01 Jan 2024 - 31 Dec 2024', status: 'In Force' }]
    },
    {
      key: 'Helper',
      Icon: User,
      count: 1,
      policies: [{ product: 'InsureHelper', policyNo: 'HLP820104124B45', period: '01 Jan 2024 - 31 Dec 2024', status: 'In Force' }]
    },
    { key: 'Motor', Icon: Car, count: 0, policies: [] },
    { key: 'Hospitalisation', Icon: Heart, count: 0, policies: [] },
    { key: 'Personal Accident', Icon: ShieldCheck, count: 0, policies: [] },
  ]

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
                <span className="text-[12px] font-bold leading-[16.8px] text-[#005eb8] font-[Noto_Sans]">Policies</span>
              </div>

              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-[12px]">
                <h1 className="text-[24px] md:text-[32px] font-bold leading-[28.8px] md:leading-[38.4px] text-[#212121] font-[Noto_Sans]">Policies</h1>
                <button
                  onClick={() => navigate('/submit-new-claim-1')}
                  className="flex items-center justify-center px-[16px] py-[12px] bg-[#005eb8] rounded-[8px] shadow-[0px_1px_4px_rgba(0,0,0,0.05)] hover:opacity-90 transition-opacity"
                >
                  <span className="text-[16px] font-medium leading-[24px] text-white font-[Noto_Sans]">Submit Claim</span>
                </button>
              </div>

              <div className="bg-white rounded-[8px] shadow-[0px_1px_4px_rgba(0,0,0,0.05)] overflow-hidden">
                <div className="flex flex-col md:flex-row items-start md:items-center px-[24px] py-[16px] md:py-[24px] gap-[16px] md:gap-[24px] bg-white">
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

                <div className="flex flex-col">
                  {sections.map(section => (
                    <div key={section.key} className="border-t border-[#000000]">
                      <button
                        onClick={() => toggleSection(section.key)}
                        className="w-full flex items-center justify-between px-[24px] py-[16px] hover:bg-[#f9f9f9] transition-colors"
                      >
                        <div className="flex items-center gap-[12px]">
                          <section.Icon className="w-[24px] h-[24px]" />
                          <span className="text-[16px] font-medium leading-[24px] text-[#212121] font-[Noto_Sans]">{section.key} ({section.count})</span>
                        </div>
                        {expandedSections.includes(section.key) ?
                          <ChevronUp className="w-[24px] h-[24px]" /> :
                          <ChevronDown className="w-[24px] h-[24px]" />
                        }
                      </button>
                      {expandedSections.includes(section.key) && section.policies.length > 0 && (
                        <div className="px-[24px] pb-[24px]">
                          {section.policies.map((p, i) => (
                            <div key={i} className="bg-[#f9f9f9] rounded-[8px] p-[24px]">
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px] items-start">
                                <div className="flex flex-col gap-[8px]">
                                  <span className="text-[12px] font-medium leading-[16.8px] text-[#6e6e6e] font-[Noto_Sans]">Policy Product / Policy No.</span>
                                  <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">{p.product} - Policy No: {p.policyNo}</span>
                                </div>
                                <div className="flex flex-col gap-[8px]">
                                  <span className="text-[12px] font-medium leading-[16.8px] text-[#6e6e6e] font-[Noto_Sans]">Policy Period</span>
                                  <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">{p.period}</span>
                                </div>
                                <div className="flex flex-col gap-[8px]">
                                  <span className="text-[12px] font-medium leading-[16.8px] text-[#6e6e6e] font-[Noto_Sans]">Status</span>
                                  <span className="inline-flex items-center px-[8px] py-[4px] bg-[#28a745] text-white text-[12px] font-medium rounded-full w-fit">{p.status}</span>
                                </div>
                              </div>
                              <div className="flex flex-col md:flex-row gap-[12px] mt-[16px]">
                                <button
                                  onClick={() => navigate('/submit-new-claim-1')}
                                  className="px-[16px] py-[8px] bg-[#005eb8] text-white text-[14px] font-medium rounded-[4px] hover:opacity-90 transition-opacity"
                                >
                                  Submit Claim
                                </button>
                                <button
                                  onClick={() => navigate('/policies-individual-page')}
                                  className="px-[16px] py-[8px] border border-[#005eb8] text-[#005eb8] text-[14px] font-medium rounded-[4px] hover:bg-[#005eb8] hover:text-white transition-colors"
                                >
                                  View Policy
                                </button>
                                <button className="px-[16px] py-[8px] border border-[#6c757d] text-[#6c757d] text-[14px] font-medium rounded-[4px] hover:bg-[#6c757d] hover:text-white transition-colors">
                                  Renew
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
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
