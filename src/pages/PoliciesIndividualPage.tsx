import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LayoutDashboard, ChevronRight, ShieldCheck, Download, Pencil } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function PoliciesIndividualPage() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('Policy Details')
  const [contactNumber, setContactNumber] = useState('+65 9123 4567')
  const [email, setEmail] = useState('chriswong@gmail.com')
  const [address, setAddress] = useState('123 Pasir Ris St 21 #03-21 Singapore 645123')

  const tabs = ['Policy Details', 'Contact Information', 'Document History', 'Payment History', 'Others']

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
                <span
                  onClick={() => navigate('/policies')}
                  className="text-[12px] leading-[16.8px] text-[#212121] font-[Noto_Sans] cursor-pointer hover:underline"
                >Policies</span>
                <ChevronRight className="w-[10px] h-[17px]" />
                <span className="text-[12px] font-bold leading-[16.8px] text-[#005eb8] font-[Noto_Sans]">Policy Details</span>
              </div>

              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-[12px]">
                <h1 className="text-[24px] md:text-[32px] font-bold leading-[28.8px] md:leading-[38.4px] text-[#212121] font-[Noto_Sans]">Policy Details</h1>
                <button
                  onClick={() => navigate('/submit-new-claim-1')}
                  className="flex items-center justify-center px-[16px] py-[12px] bg-[#005eb8] rounded-[8px] shadow-[0px_1px_4px_rgba(0,0,0,0.05)] hover:opacity-90 transition-opacity"
                >
                  <span className="text-[16px] font-medium leading-[24px] text-white font-[Noto_Sans]">Submit Claim</span>
                </button>
              </div>

              <div className="bg-white rounded-[12px] border border-[#000000] p-[32px]">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-[16px] md:gap-[24px]">
                  <div className="flex items-center justify-center w-[60px] h-[60px] bg-[#005eb8] rounded-[8px]">
                    <ShieldCheck className="w-[32px] h-[32px] text-white" />
                  </div>
                  <div className="flex-1 flex flex-col gap-[8px]">
                    <h2 className="text-[20px] font-bold leading-[24px] text-[#212121] font-[Noto_Sans]">InsureTravel (Annual Trip)</h2>
                    <p className="text-[16px] leading-[24px] text-[#6e6e6e] font-[Noto_Sans]">Policy No: PNF320104124A23</p>
                    <div className="flex items-center gap-[12px]">
                      <span className="inline-flex items-center px-[8px] py-[4px] bg-[#28a745] text-white text-[12px] font-medium rounded-full">In Force</span>
                      <span className="text-[14px] leading-[21px] text-[#6e6e6e] font-[Noto_Sans]">Valid until 31 Dec 2024</span>
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row gap-[12px]">
                    <button className="flex items-center gap-[8px] px-[16px] py-[8px] border border-[#005eb8] text-[#005eb8] text-[14px] font-medium rounded-[4px] hover:bg-[#005eb8] hover:text-white transition-colors">
                      <Download className="w-[16px] h-[16px]" />
                      Download Policy
                    </button>
                    <button className="px-[16px] py-[8px] border border-[#6c757d] text-[#6c757d] text-[14px] font-medium rounded-[4px] hover:bg-[#6c757d] hover:text-white transition-colors">
                      Renew Policy
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[12px] border border-[#000000] overflow-hidden">
                <div className="flex flex-wrap border-b border-[#000000]">
                  {tabs.map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-[24px] py-[16px] text-[14px] font-medium transition-colors ${
                        activeTab === tab
                          ? 'text-[#005eb8] border-b-2 border-[#005eb8] bg-[#f9f9f9]'
                          : 'text-[#6e6e6e] hover:text-[#212121] hover:bg-[#f9f9f9]'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                <div className="p-[32px]">
                  {activeTab === 'Policy Details' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
                      {[
                        { label: 'Policy Holder', value: 'Chris Wong' },
                        { label: 'Policy Period', value: '01 Jan 2024 - 31 Dec 2024' },
                        { label: 'Coverage Amount', value: 'S$100,000' },
                        { label: 'Premium', value: 'S$250.00 annually' },
                        { label: 'Plan Type', value: 'Annual Multi-Trip' },
                        { label: 'Coverage Region', value: 'Worldwide' },
                      ].map((item, i) => (
                        <div key={i} className="flex flex-col gap-[8px]">
                          <span className="text-[12px] font-medium leading-[16.8px] text-[#6e6e6e] font-[Noto_Sans]">{item.label}</span>
                          <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'Contact Information' && (
                    <div className="flex flex-col gap-[24px]">
                      {[
                        { label: 'Contact Number', value: contactNumber, setter: setContactNumber, type: 'text' },
                        { label: 'Email Address', value: email, setter: setEmail, type: 'email' },
                      ].map((field, i) => (
                        <div key={i} className="flex flex-col gap-[12px]">
                          <label className="text-[14px] font-medium leading-[21px] text-[#212121] font-[Noto_Sans]">{field.label}</label>
                          <div className="flex items-center gap-[12px]">
                            <input
                              type={field.type}
                              value={field.value}
                              onChange={(e) => field.setter(e.target.value)}
                              className="flex-1 px-[16px] py-[12px] border border-[#000000] rounded-[8px] text-[16px] leading-[24px] font-[Noto_Sans]"
                            />
                            <button className="p-[8px] border border-[#005eb8] text-[#005eb8] rounded-[4px] hover:bg-[#005eb8] hover:text-white transition-colors">
                              <Pencil className="w-[16px] h-[16px]" />
                            </button>
                          </div>
                        </div>
                      ))}
                      <div className="flex flex-col gap-[12px]">
                        <label className="text-[14px] font-medium leading-[21px] text-[#212121] font-[Noto_Sans]">Mailing Address</label>
                        <div className="flex items-center gap-[12px]">
                          <textarea
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            rows={3}
                            className="flex-1 px-[16px] py-[12px] border border-[#000000] rounded-[8px] text-[16px] leading-[24px] font-[Noto_Sans] resize-none"
                          />
                          <button className="p-[8px] border border-[#005eb8] text-[#005eb8] rounded-[4px] hover:bg-[#005eb8] hover:text-white transition-colors">
                            <Pencil className="w-[16px] h-[16px]" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {(activeTab === 'Document History' || activeTab === 'Payment History' || activeTab === 'Others') && (
                    <div className="text-center py-[48px]">
                      <p className="text-[16px] leading-[24px] text-[#6e6e6e] font-[Noto_Sans]">No {activeTab.toLowerCase()} available</p>
                    </div>
                  )}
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
