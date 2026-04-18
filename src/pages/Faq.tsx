import { useState } from 'react'
import { LayoutDashboard, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import Footer from '../components/Footer'

const FAQ_DATA = [
  {
    category: 'Getting Started',
    desc: 'Quick steps to help you begin using the portal.',
    items: [
      {
        q: 'How do I access the UOI Customer Portal?',
        a: 'You can access the UOI Customer Portal at any time through your web browser on desktop or mobile. Visit the portal URL and log in using your Singpass app, or your NRIC/FIN number and password. No app download is required – the portal is fully accessible via your mobile browser.'
      },
      {
        q: 'How do I create a new account?',
        a: 'You can register for a Customer Portal account in two ways:\nVia Singpass: Tap \'Log in with Singpass\' and follow the on-screen instructions. Singpass will pre-fill your personal details automatically.\nVia NRIC/FIN: Tap \'Log in with NRIC/FIN\', then select \'Create an Account\' and enter your details manually.\n\nIf you experience any issues during registration, please contact us at help@uoi.com.sg.'
      },
      {
        q: 'What can I do on the UOI Customer Portal?',
        a: 'The Customer Portal lets you manage all your UOI insurance needs in one place, including:\nView all your active policies (Travel, Home, Motor, Helper, Personal Accident)\nSubmit and track insurance claims\nDownload policy documents and renewal notices\nUpdate your personal and contact information\nAccess your rewards and promotions\nMake premium payments and view payment history'
      },
    ]
  },
  {
    category: 'Claim',
    desc: 'Guidance on submitting, tracking, and managing claims.',
    items: [
      {
        q: 'How do I submit a claim through the portal?',
        a: 'To submit a claim:\nLog in to the Customer Portal\nTap \'Claims\' in the navigation menu\nTap \'Submit Claim\' in the top right\nSelect the relevant policy and fill in the claim details\nUpload the required supporting documents\nReview and submit your claim\n\nYou will receive a reference number upon submission and updates will be shared with you via email and Customer Portal.'
      },
      {
        q: 'What documents do I need to submit a claim?',
        a: 'Required documents vary by claim type. Common documents include:\nCompleted claim form\nPhotographs of damaged items or accident scene\nReceipts, invoices, or medical bills\nPolice report (where applicable)\nHospital discharge summary or medical report\nFlight itinerary or boarding pass (for travel claims)\n\nA full checklist will be shown to you during the claim submission process in the portal.'
      },
      {
        q: 'How long does it take to process my claim?',
        a: 'Most standard claims are processed within 7–14 business days upon receipt of all required documents. Complex claims or those requiring a loss adjuster may take longer. You can monitor your claim status in real time under the Claims section of the portal. For urgent situations, please call our 24-hour hotline at (+65) 6222 7737.'
      },
      {
        q: 'Can I edit or withdraw a claim I\'ve already submitted?',
        a: 'You can edit a claim that is still in \'Draft\' status by tapping the \'Edit\' button on the claim card. Once a claim has been submitted, you will not be able to edit it directly. To make changes or withdraw a submitted claim, please contact our Claims Division at claim@uoi.com.sg with your claim reference number.'
      },
    ]
  },
  {
    category: 'Policy Management',
    desc: 'Information on viewing, updating, and maintaining your policies.',
    items: [
      {
        q: 'How do I view my active policies?',
        a: 'All your active UOI policies are displayed on your Dashboard under \'Your Coverage\'. Tap any policy card to view its full details, including coverage period, insured persons, policy number, and benefit limits. You can also access all policies by tapping \'Policies\' in the navigation menu.'
      },
      {
        q: 'What does \'Not Covered\' mean on a policy card?',
        a: '\'Not Covered\' means you do not currently hold an active policy for that insurance category. You can purchase a new policy by tapping \'Get Quote\' on the card, or by visiting uoi.com.sg. Coverage categories shown on your dashboard include Travel, Home, Motor, Helper, and Personal Accident.'
      },
      {
        q: 'How do I renew my policy?',
        a: 'If your policy is due for renewal, you will receive a notification via email. You can also initiate renewal directly from the portal by viewing your policy details and tapping \'Renew\'. Annual policies are typically renewable 30 days before expiry. For assisted renewal, please contact us at contactus@uoi.com.sg or call (+65) 6222 7733.'
      },
      {
        q: 'Can I make changes to an existing policy?',
        a: 'Certain policy amendments can be made through the portal, such as updating contact details or adding insured persons. For structural changes to your policy (e.g. changing coverage limits or plan type), please contact our team at contactus@uoi.com.sg. If your policy was purchased via an agent, please reach out to your agent directly for amendments.'
      },
      {
        q: 'How do I view my payment history for a policy?',
        a: 'Payment history is available under each policy\'s detail page. Navigate to \'Policies\', select your policy, and tap the \'Payment History\' tab. You will see a list of past transactions including payment dates, amounts, and payment methods.'
      },
    ]
  },
  {
    category: 'Payments & Billing',
    desc: 'Understand premiums, payments, and billing',
    items: [
      {
        q: 'Where can I view my upcoming premium payments?',
        a: 'Your upcoming payment schedule is shown in each policy\'s \'Payment History\' tab under Policies. If you are enrolled in GIRO, your premium will be automatically deducted on the due date. You will also receive an email reminder 14 days before your premium is due.'
      },
      {
        q: 'My payment failed. What should I do?',
        a: 'If your payment did not go through:\nCheck that your card details are up to date\nEnsure sufficient funds are available\nTry an alternative payment method\nIf the issue persists, contact your bank or contact us at contactus@uoi.com.sg\n\nPlease ensure your premium is paid before the due date to avoid a lapse in coverage.'
      },
      {
        q: 'How do I set up or cancel GIRO payments?',
        a: 'To set up GIRO, please download and complete the GIRO form available at uoi.com.sg/contact-us under \'Forms\', and mail it to us at 146 Robinson Road #02-01 UOI Building, Singapore 068909. To cancel an existing GIRO arrangement, contact us at contactus@uoi.com.sg or call (+65) 6222 7733.'
      },
    ]
  },
  {
    category: 'Account & Settings',
    desc: 'Help with login, personal details, and security settings.',
    items: [
      {
        q: 'How do I update my contact details?',
        a: 'To update your mobile number, email address, or mailing address:\nLog in to the portal\nTap your profile icon at the top right\nGo to \'Account Settings\'\nUpdate your details and tap \'Save Changes\'\n\nChanges will take effect immediately. If you need to update your NRIC or legal name, please contact us directly at contactus@uoi.com.sg with a copy of your identification document.'
      },
      {
        q: 'How do I close or deactivate my portal account?',
        a: 'To deactivate your Customer Portal account, please contact us at contactus@uoi.com.sg with your full name, NRIC, and request for account deactivation. Please note that account deactivation does not cancel any active insurance policies. Active policies will continue until their expiry date.'
      },
    ]
  },
]

export default function Faq() {
  const [openItems, setOpenItems] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState('')

  const toggleItem = (key: string) => {
    setOpenItems(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key])
  }

  const filteredData = FAQ_DATA.map(cat => ({
    ...cat,
    items: cat.items.filter(item =>
      searchQuery === '' ||
      item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(cat => cat.items.length > 0)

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
                <span className="font-[Noto_Sans] text-[12px] font-bold leading-[16.8px] text-[#005eb8]">Help & Support</span>
              </div>

              <div className="flex flex-col gap-[12px]">
                <h1 className="font-[Noto_Sans] text-[24px] md:text-[32px] font-bold leading-[38.4px] text-[#212121]">Hi Chris, how can we help you today?</h1>
                <p className="font-[Noto_Sans] text-[16px] leading-[24px] text-[#6e6e6e]">Search our knowledge base for answers to common questions</p>
              </div>

              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Ask anything..."
                className="w-full px-[16px] py-[12px] bg-white rounded-[8px] border border-[#000000] font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121] placeholder:text-[#8d8d8d] outline-none focus:border-[#005eb8] transition-colors"
              />

              {/* Topics */}
              {searchQuery === '' && (
                <div className="flex flex-col gap-[16px]">
                  <span className="font-[Noto_Sans] text-[20px] font-bold leading-[24px] text-[#212121]">Topics</span>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-[16px]">
                    {FAQ_DATA.map(cat => (
                      <div key={cat.category} className="flex flex-col gap-[8px] p-[16px] bg-white rounded-[8px] shadow-[0px_1px_4px_rgba(0,0,0,0.05)] cursor-pointer hover:shadow-[0px_2px_8px_rgba(0,0,0,0.1)] transition-shadow">
                        <span className="font-[Noto_Sans] text-[14px] font-medium leading-[21px] text-[#212121]">{cat.category}</span>
                        <span className="font-[Noto_Sans] text-[12px] leading-[18px] text-[#6e6e6e]">{cat.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* FAQ List */}
              <div className="flex flex-col gap-[28px]">
                {filteredData.map(category => (
                  <div key={category.category} className="flex flex-col gap-[12px]">
                    <h2 className="font-[Noto_Sans] text-[18px] font-bold leading-[27px] text-[#212121]">{category.category}</h2>
                    <div className="bg-white rounded-[8px] shadow-[0px_1px_4px_rgba(0,0,0,0.05)] overflow-hidden">
                      {category.items.map((item, i) => {
                        const key = `${category.category}-${i}`
                        const isOpen = openItems.includes(key)
                        return (
                          <div key={key} className="border-b border-[#f0f0f0] last:border-b-0">
                            <button
                              onClick={() => toggleItem(key)}
                              className="w-full flex items-center justify-between px-[24px] py-[16px] hover:bg-[#f9f9f9] transition-colors text-left"
                            >
                              <span className="font-[Noto_Sans] text-[15px] font-medium leading-[22.5px] text-[#212121] flex-1 pr-[16px]">{item.q}</span>
                              {isOpen ? <ChevronUp className="w-[20px] h-[20px] text-[#005eb8] shrink-0" /> : <ChevronDown className="w-[20px] h-[20px] text-[#6e6e6e] shrink-0" />}
                            </button>
                            {isOpen && (
                              <div className="px-[24px] pb-[20px]">
                                <p className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#6e6e6e] whitespace-pre-line">{item.a}</p>
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer contact block */}
              <div className="flex flex-col gap-[12px] p-[24px] bg-white rounded-[8px] shadow-[0px_1px_4px_rgba(0,0,0,0.05)]">
                <span className="font-[Noto_Sans] text-[16px] font-bold leading-[24px] text-[#212121]">Still have questions?</span>
                <div className="flex flex-col md:flex-row gap-[8px] md:gap-[24px]">
                  <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">Phone: (+65) 6222 7733</span>
                  <span className="hidden md:block text-[#d7d7d7]">|</span>
                  <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">Email: contactus@uoi.com.sg</span>
                  <span className="hidden md:block text-[#d7d7d7]">|</span>
                  <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">24Hr Emergency: (+65) 6222 7737</span>
                </div>
                <span className="font-[Noto_Sans] text-[12px] leading-[18px] text-[#6e6e6e]">Office hours: Mon–Thu 8.45am–5.45pm, Fri 8.45am–4.45pm. Closed on weekends and public holidays.</span>
              </div>

            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  )
}
