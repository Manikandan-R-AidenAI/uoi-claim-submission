import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { LayoutDashboard, ChevronRight, ChevronDown, ChevronUp, Upload, Eye } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function SubmitNewClaim1() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedPolicy, setSelectedPolicy] = useState('')
  const [showPolicyDropdown, setShowPolicyDropdown] = useState(false)
  const policyDropdownRef = useRef<HTMLDivElement>(null)

  const availablePolicies = [
    'InsureTravel (Annual Trip) - Policy No: PNF320104124A23',
    'InsureHome (Standard) - Policy No: HOM520104124C67',
    'InsureHelper - Policy No: HLP820104124B45',
  ]

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (policyDropdownRef.current && !policyDropdownRef.current.contains(e.target as Node)) {
        setShowPolicyDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const claimants = [
    'Chris Wong (Policyholder)',
    'Unnamed Child (Insured Child 1)',
    'Joseph Wong (Insured Adult)',
    'Unnamed Child (Insured Child 2)',
  ]
  const [selectedClaimants, setSelectedClaimants] = useState<string[]>([])
  const [claimType, setClaimType] = useState('')
  const [benefitType, setBenefitType] = useState('')
  const [incidentDate, setIncidentDate] = useState('')
  const [natureOfIncident, setNatureOfIncident] = useState('')
  const [claimAmount, setClaimAmount] = useState('')
  const [medicalConditions, setMedicalConditions] = useState('')
  const [treatmentDate, setTreatmentDate] = useState('')
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([])
  const [paymentMode, setPaymentMode] = useState('')
  const [payeeName, setPayeeName] = useState('')
  const [bank, setBank] = useState('')
  const [bankAccountNumber, setBankAccountNumber] = useState('')
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(false)

  const toggleClaimant = (claimant: string) => {
    setSelectedClaimants(prev =>
      prev.includes(claimant) ? prev.filter(c => c !== claimant) : [...prev, claimant]
    )
  }

  const handlePolicySelect = (policy: string) => {
    setSelectedPolicy(policy)
    setShowPolicyDropdown(false)
    setCurrentStep(2)
  }

  const isStep2Filled = selectedClaimants.length > 0 && claimType && benefitType && incidentDate && natureOfIncident && claimAmount
  const isStep4Filled = paymentMode && payeeName && bank && bankAccountNumber

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header />
        <div className="flex-1 overflow-y-auto">

          {/* Top white section — breadcrumb, title, select policy */}
          <div className="flex flex-col items-center px-[16px] md:px-[32px] py-[32px] md:py-[48px] gap-[28px] bg-white">
            <div className="w-full max-w-[980px] flex flex-col gap-[24px]">
              <div className="flex items-center gap-[4px]">
                <LayoutDashboard className="w-[16px] h-[16px]" />
                <ChevronRight className="w-[10px] h-[17px]" />
                <span onClick={() => navigate('/claims')} className="text-[12px] leading-[16.8px] text-[#212121] font-[Noto_Sans] cursor-pointer hover:underline">Claims</span>
                <ChevronRight className="w-[10px] h-[17px]" />
                <span className="text-[12px] font-bold leading-[16.8px] text-[#005eb8] font-[Noto_Sans]">Submit New Claim</span>
              </div>

              <h1 className="text-[24px] md:text-[32px] font-bold leading-[28.8px] md:leading-[38.4px] text-[#212121] font-[Noto_Sans]">Submit New Claim</h1>

              <div className="flex flex-col gap-[12px] relative" ref={policyDropdownRef}>
                <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Select Policy</span>
                <div
                  className="flex items-center justify-between px-[16px] py-[12px] bg-white rounded-[8px] border border-[#000000] cursor-pointer hover:border-[#005eb8] transition-colors"
                  onClick={() => currentStep === 1 && setShowPolicyDropdown(prev => !prev)}
                >
                  <span className={`text-[16px] leading-[24px] font-[Noto_Sans] ${selectedPolicy ? 'text-[#212121]' : 'text-[#8d8d8d]'}`}>
                    {selectedPolicy || 'Please Select'}
                  </span>
                  {currentStep === 1 && (showPolicyDropdown ? <ChevronUp className="w-[16px] h-[16px]" /> : <ChevronDown className="w-[16px] h-[16px]" />)}
                </div>
                {showPolicyDropdown && currentStep === 1 && (
                  <div className="absolute top-[calc(100%+4px)] left-0 right-0 bg-white rounded-[8px] border border-[#000000] shadow-[0px_4px_12px_rgba(0,0,0,0.1)] z-20 overflow-hidden">
                    {availablePolicies.map((policy, i) => (
                      <div
                        key={i}
                        onClick={() => handlePolicySelect(policy)}
                        className={`px-[16px] py-[12px] cursor-pointer hover:bg-[#f0f6ff] transition-colors font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121] border-b border-[#f0f0f0] last:border-b-0 ${selectedPolicy === policy ? 'bg-[#f0f6ff] text-[#005eb8]' : ''}`}
                      >
                        {policy}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Step content */}
          <div className="flex flex-col items-center px-[16px] md:px-[32px] py-[32px] md:py-[48px] gap-[28px] bg-white bg-gradient-to-b from-[#005eb8]/7 to-[#5c55eb]/7">
            <div className="w-full max-w-[980px] flex flex-col gap-[28px]">

              {/* Step 2: Claim Information */}
              {currentStep === 2 && (
                <div className="bg-white rounded-[12px] border border-[#000000] overflow-hidden">
                  <div className="px-[32px] py-[16px] border-b border-[#f0f0f0]">
                    <span className="text-[20px] font-bold leading-[24px] text-[#212121] font-[Noto_Sans]">Claim Information</span>
                  </div>
                  <div className="px-[32px] pb-[32px] pt-[24px] flex flex-col gap-[24px]">

                    <div className="flex flex-col gap-[16px]">
                      <span className="text-[16px] font-bold leading-[24px] text-[#212121] font-[Noto_Sans]">Claimant Profile(s)</span>
                      <div className="flex flex-col gap-[12px]">
                        <label className="flex items-center gap-[4px]">
                          <span className="text-[14px] leading-[21px] text-[#dc3545] font-[Noto_Sans]">*</span>
                          <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Select Claimant(s)</span>
                        </label>
                        <div className="flex flex-col gap-[12px]">
                          {claimants.map((claimant, i) => (
                            <label key={i} className="flex items-center gap-[12px] cursor-pointer">
                              <input
                                type="checkbox"
                                checked={selectedClaimants.includes(claimant)}
                                onChange={() => toggleClaimant(claimant)}
                                className="w-[20px] h-[20px] shrink-0"
                              />
                              <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">{claimant}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-[16px]">
                      <span className="text-[16px] font-bold leading-[24px] text-[#212121] font-[Noto_Sans]">Claim Details</span>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
                        <div className="flex flex-col gap-[12px]">
                          <label className="flex items-center gap-[4px]">
                            <span className="text-[14px] leading-[21px] text-[#dc3545] font-[Noto_Sans]">*</span>
                            <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Type of Claim</span>
                          </label>
                          <select value={claimType} onChange={(e) => setClaimType(e.target.value)} className="px-[16px] py-[12px] border border-[#000000] rounded-[8px] text-[16px] leading-[24px] font-[Noto_Sans]">
                            <option value="">Please Select</option>
                            <option value="Medical, Personal Accident, & Travel">Medical, Personal Accident, &amp; Travel</option>
                          </select>
                        </div>
                        <div className="flex flex-col gap-[12px]">
                          <label className="flex items-center gap-[4px]">
                            <span className="text-[14px] leading-[21px] text-[#dc3545] font-[Noto_Sans]">*</span>
                            <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Type of Benefit</span>
                          </label>
                          <select value={benefitType} onChange={(e) => setBenefitType(e.target.value)} className="px-[16px] py-[12px] border border-[#000000] rounded-[8px] text-[16px] leading-[24px] font-[Noto_Sans]">
                            <option value="">Please Select</option>
                            <option value="Medical & Other Requests">Medical &amp; Other Requests</option>
                          </select>
                        </div>
                        <div className="flex flex-col gap-[12px]">
                          <label className="flex items-center gap-[4px]">
                            <span className="text-[14px] leading-[21px] text-[#dc3545] font-[Noto_Sans]">*</span>
                            <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Incident Date</span>
                          </label>
                          <input
                            type="text"
                            value={incidentDate}
                            onChange={(e) => setIncidentDate(e.target.value)}
                            placeholder="DD/MM/YYYY"
                            className="px-[16px] py-[12px] border border-[#000000] rounded-[8px] text-[16px] leading-[24px] font-[Noto_Sans]"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col gap-[12px]">
                        <label className="flex items-center gap-[4px]">
                          <span className="text-[14px] leading-[21px] text-[#dc3545] font-[Noto_Sans]">*</span>
                          <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Nature of Incident</span>
                        </label>
                        <textarea
                          value={natureOfIncident}
                          onChange={(e) => setNatureOfIncident(e.target.value)}
                          placeholder="Please describe what happened"
                          rows={4}
                          className="px-[16px] py-[12px] border border-[#000000] rounded-[8px] text-[16px] leading-[24px] font-[Noto_Sans] resize-none"
                        />
                      </div>
                      <div className="flex flex-col gap-[12px]">
                        <label className="flex items-center gap-[4px]">
                          <span className="text-[14px] leading-[21px] text-[#dc3545] font-[Noto_Sans]">*</span>
                          <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Claim Amount</span>
                        </label>
                        <div className="flex items-center border border-[#000000] rounded-[8px] overflow-hidden">
                          <span className="px-[16px] py-[12px] text-[16px] leading-[24px] font-[Noto_Sans] text-[#212121] bg-[#f5f5f5] border-r border-[#000000]">SGD</span>
                          <input
                            type="text"
                            value={claimAmount}
                            onChange={(e) => setClaimAmount(e.target.value)}
                            placeholder="Input Amount"
                            className="flex-1 px-[16px] py-[12px] text-[16px] leading-[24px] font-[Noto_Sans] outline-none"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col gap-[12px]">
                        <label className="flex items-center gap-[4px]">
                          <span className="text-[14px] leading-[21px] text-[#dc3545] font-[Noto_Sans]">*</span>
                          <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Do you have any existing medical conditions?</span>
                        </label>
                        <div className="flex gap-[24px]">
                          {['Yes', 'No'].map(opt => (
                            <label key={opt} className="flex items-center gap-[8px] cursor-pointer">
                              <input
                                type="radio"
                                name="medicalConditions"
                                value={opt}
                                checked={medicalConditions === opt}
                                onChange={() => setMedicalConditions(opt)}
                                className="w-[16px] h-[16px]"
                              />
                              <span className="text-[16px] leading-[24px] text-[#212121] font-[Noto_Sans]">{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-col gap-[12px]">
                        <label className="flex items-center gap-[4px]">
                          <span className="text-[14px] leading-[21px] text-[#dc3545] font-[Noto_Sans]">*</span>
                          <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Treatment Date</span>
                        </label>
                        <input
                          type="text"
                          value={treatmentDate}
                          onChange={(e) => setTreatmentDate(e.target.value)}
                          placeholder="DD/MM/YYYY"
                          className="px-[16px] py-[12px] border border-[#000000] rounded-[8px] text-[16px] leading-[24px] font-[Noto_Sans]"
                        />
                      </div>
                    </div>

                    {isStep2Filled && (
                      <div className="flex justify-end">
                        <button onClick={() => setCurrentStep(3)} className="flex items-center justify-center px-[40px] py-[14px] bg-[#005eb8] rounded-[8px] hover:opacity-90 transition-opacity">
                          <span className="text-[16px] font-medium leading-[24px] text-white font-[Noto_Sans]">Save & Proceed</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Step 3: Upload Supporting Documents */}
              {currentStep === 3 && (
                <div className="bg-white rounded-[12px] border border-[#000000] overflow-hidden">
                  <div className="px-[32px] py-[16px] border-b border-[#f0f0f0]">
                    <span className="text-[20px] font-bold leading-[24px] text-[#212121] font-[Noto_Sans]">Upload Supporting Documents</span>
                  </div>
                  <div className="px-[32px] pb-[32px] pt-[24px] flex flex-col gap-[24px]">
                    <p className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans] whitespace-pre-line">{`Ensure the required documents are submitted to prevent delays in processing your claims. Here are the documents required:\nMedical Report and/or Hospital Discharge Summary showing nature and/or diagnosis of injury/ sickness*\nOriginal Medical Bills/ Receipts for the full amount of the claim*\nPolice Report (for accident-related cases)*\nDeath Certificate, Burial/ Cremation Permit (if death occurred) and bill incurred for burial in the locality*\nChild's birth certificate(s)*\nBills/Receipts for additional expenses incurred (for compassionate visit and child help claim*`}</p>

                    <div className="flex flex-col gap-[10px]">
                      <div
                        onClick={() => setUploadedFiles(['medical.pdf'])}
                        className="flex flex-col items-center justify-center px-[32px] py-[32px] bg-[#f9f9f9] rounded-[8px] border border-[#d7d7d7] border-dashed cursor-pointer hover:bg-[#f0f0f0] transition-colors"
                      >
                        <div className="flex flex-col items-center gap-[8px]">
                          <Upload className="w-[52px] h-[52px]" />
                          <span className="text-[14px] font-medium leading-[21px] text-[#6e6e6e] font-[Noto_Sans] text-center">Drop files here or click to upload</span>
                          <span className="text-[12px] leading-[16.8px] text-[#8d8d8d] font-[Noto_Sans] text-center">Upload up to 10 documents (max 10MB each){'\n'}Supported formats: JPG, PNG, PDF</span>
                        </div>
                      </div>

                      {uploadedFiles.map((file, i) => (
                        <div key={i} className="flex items-center px-[12px] py-[12px] gap-[8px] border border-[#000000] rounded-[8px]">
                          <div className="flex-1">
                            <span className="text-[12px] leading-[16.8px] text-[#212121] font-[Noto_Sans]">{file}</span>
                          </div>
                          <div className="flex items-center gap-[8px]">
                            <Eye className="w-[16px] h-[16px] cursor-pointer" />
                            <button onClick={() => setUploadedFiles([])} className="text-[16px] text-[#dc3545]">×</button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {uploadedFiles.length > 0 && (
                      <div className="flex justify-end">
                        <button onClick={() => setCurrentStep(4)} className="flex items-center justify-center px-[40px] py-[14px] bg-[#005eb8] rounded-[8px] hover:opacity-90 transition-opacity">
                          <span className="text-[16px] font-medium leading-[24px] text-white font-[Noto_Sans]">Save & Proceed</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Step 4: Payment & Disclaimer */}
              {currentStep === 4 && (
                <div className="bg-white rounded-[12px] border border-[#000000] overflow-hidden">
                  <div className="px-[32px] py-[16px] border-b border-[#f0f0f0]">
                    <span className="text-[20px] font-bold leading-[24px] text-[#212121] font-[Noto_Sans]">Payment & Disclaimer</span>
                  </div>
                  <div className="px-[32px] pb-[32px] pt-[24px] flex flex-col gap-[32px]">
                    <div className="flex flex-col gap-[24px]">
                      <h3 className="text-[16px] font-bold leading-[24px] text-[#212121] font-[Noto_Sans]">Payment Information</h3>

                      <div className="flex flex-col gap-[12px]">
                        <label className="flex items-center gap-[4px]">
                          <span className="text-[14px] leading-[21px] text-[#dc3545] font-[Noto_Sans]">*</span>
                          <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Payment Mode</span>
                        </label>
                        <select value={paymentMode} onChange={(e) => setPaymentMode(e.target.value)} className="px-[16px] py-[12px] border border-[#000000] rounded-[8px] text-[16px] leading-[24px] font-[Noto_Sans]">
                          <option value="">Please Select</option>
                          <option value="Bank Transfer">Bank Transfer</option>
                          <option value="Cheque">Cheque</option>
                        </select>
                        <span className="text-[12px] leading-[16.8px] text-[#8d8d8d] font-[Noto_Sans]">Payments made via Bank Transfer may take an additional 10 working days to be processed</span>
                      </div>

                      <div className="flex flex-col gap-[12px]">
                        <label className="flex items-center gap-[4px]">
                          <span className="text-[14px] leading-[21px] text-[#dc3545] font-[Noto_Sans]">*</span>
                          <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Payee Name</span>
                        </label>
                        <input type="text" value={payeeName} onChange={(e) => setPayeeName(e.target.value)} placeholder="Please Enter" className="px-[16px] py-[12px] border border-[#000000] rounded-[8px] text-[16px] leading-[24px] font-[Noto_Sans]" />
                      </div>

                      <div className="flex flex-col gap-[12px]">
                        <label className="flex items-center gap-[4px]">
                          <span className="text-[14px] leading-[21px] text-[#dc3545] font-[Noto_Sans]">*</span>
                          <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Bank</span>
                        </label>
                        <select value={bank} onChange={(e) => setBank(e.target.value)} className="px-[16px] py-[12px] border border-[#000000] rounded-[8px] text-[16px] leading-[24px] font-[Noto_Sans]">
                          <option value="">Please Select</option>
                          <option value="UOB">UOB</option>
                          <option value="DBS">DBS</option>
                          <option value="OCBC">OCBC</option>
                        </select>
                      </div>

                      <div className="flex flex-col gap-[12px]">
                        <label className="flex items-center gap-[4px]">
                          <span className="text-[14px] leading-[21px] text-[#dc3545] font-[Noto_Sans]">*</span>
                          <span className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">Bank Account Number</span>
                        </label>
                        <input type="text" value={bankAccountNumber} onChange={(e) => setBankAccountNumber(e.target.value)} placeholder="Please Enter" className="px-[16px] py-[12px] border border-[#000000] rounded-[8px] text-[16px] leading-[24px] font-[Noto_Sans]" />
                      </div>
                    </div>

                    <div className="flex flex-col gap-[24px]">
                      <h3 className="text-[16px] font-bold leading-[24px] text-[#212121] font-[Noto_Sans]">Disclaimer</h3>
                      <div className="flex gap-[12px]">
                        <input type="checkbox" checked={disclaimerAccepted} onChange={(e) => setDisclaimerAccepted(e.target.checked)} className="w-[20px] h-[20px] mt-[2px] shrink-0" />
                        <div className="text-[14px] leading-[21px] text-[#212121] font-[Noto_Sans]">
                          By submitting this form, I hereby certify that the information provided is true, accurate, and complete to the best of my knowledge. I understand and acknowledge that:<br />
                          Any false, incomplete, or misleading information may result in the denial of my claim and could be subject to penalties under applicable laws.<br />
                          Submission of this form does not guarantee approval or payment of a claim and that all claims are subject to review, verification, and the terms and conditions of the applicable insurance policy.<br />
                          United Overseas Insurance and its representatives may obtain and share any information necessary to process this claim, including medical records, repair estimates, or other relevant documents, in accordance with applicable privacy laws and regulations.<br />
                          I may be contacted for additional information, and that failure to provide requested documentation may result in delays or denial of my claim.
                        </div>
                      </div>
                    </div>

                    {disclaimerAccepted && isStep4Filled && (
                      <div className="flex justify-end">
                        <button onClick={() => setTimeout(() => navigate('/successful-claim-page'), 500)} className="flex items-center justify-center px-[40px] py-[14px] bg-[#005eb8] rounded-[8px] hover:opacity-90 transition-opacity">
                          <span className="text-[16px] font-medium leading-[24px] text-white font-[Noto_Sans]">Submit</span>
                        </button>
                      </div>
                    )}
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
