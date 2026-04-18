import { useState, useEffect } from 'react'
import { LayoutDashboard, ChevronRight, X, Check, ChevronDown, Plus, MoreHorizontal, Eye, EyeOff } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function AccountSettings() {
  const [activeTab, setActiveTab] = useState('Personal Details')
  const [contactNumber, setContactNumber] = useState('91234567')
  const [emailAddress, setEmailAddress] = useState('chriswong@gmail.com')
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [showSuccessToast, setShowSuccessToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // Saved Profiles
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showDropdown, setShowDropdown] = useState<number | null>(null)
  const [fullName, setFullName] = useState('')
  const [nricFin, setNricFin] = useState('')
  const [dateOfBirth, setDateOfBirth] = useState('')
  const [relationship, setRelationship] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [profileEmail, setProfileEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [profiles, setProfiles] = useState([
    { id: 1, name: 'Chris Wong', nric: 'S89234567D', phone: '+65 9123 4567', dob: '01 Jan 1989', email: 'chriswong@gmail.com', isPrimary: true },
    { id: 2, name: 'Jane Wong', nric: 'S87612456A', phone: '+65 8123 4567', dob: '01 Jan 1987', email: 'janewong@gmail.com', isPrimary: false },
  ])

  const passwordRequirements = [
    { text: '8 characters', met: newPassword.length >= 8 },
    { text: '1 uppercase and lowercase letter', met: /(?=.*[a-z])(?=.*[A-Z])/.test(newPassword) },
    { text: '1 number or symbol (e.g. !, @, #)', met: /(?=.*[0-9!@#$%^&*])/.test(newPassword) },
  ]
  const allPasswordMet = passwordRequirements.every(r => r.met)

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setShowSuccessToast(true)
    setTimeout(() => setShowSuccessToast(false), 3000)
  }

  const handleSaveContact = () => showToast('Contact information updated successfully.')

  const handleUpdatePassword = () => {
    if (!allPasswordMet || newPassword !== confirmPassword) return
    setShowPasswordModal(false)
    setShowSuccessModal(true)
  }

  const openEditModal = (profile: typeof profiles[0]) => {
    setFullName(profile.name)
    setNricFin(profile.nric)
    setDateOfBirth(profile.dob)
    setRelationship('Spouse')
    setPhoneNumber(profile.phone)
    setProfileEmail(profile.email)
    setConsent(true)
    setShowEditModal(true)
    setShowDropdown(null)
  }

  const handleAddProfile = () => {
    if (!fullName || !nricFin || !dateOfBirth || !relationship || !phoneNumber || !profileEmail || !consent) return
    setProfiles(prev => [...prev, { id: Date.now(), name: fullName, nric: nricFin, phone: phoneNumber, dob: dateOfBirth, email: profileEmail, isPrimary: false }])
    setShowAddModal(false)
    showToast('New profile added successfully.')
    setFullName(''); setNricFin(''); setDateOfBirth(''); setRelationship(''); setPhoneNumber(''); setProfileEmail(''); setConsent(false)
  }

  const handleEditProfile = () => { setShowEditModal(false); showToast('Profile updated successfully.') }

  const handleDeleteProfile = (id: number) => { setProfiles(prev => prev.filter(p => p.id !== id)); setShowDeleteModal(false); showToast('Profile deleted successfully.') }

  const ProfileFormFields = () => (
    <div className="flex flex-col gap-[24px]">
      {[
        { label: 'Full Name', value: fullName, setter: setFullName, placeholder: 'Enter name' },
        { label: 'NRIC/FIN', value: nricFin, setter: setNricFin, placeholder: 'Enter NRIC/FIN' },
        { label: 'Date of Birth', value: dateOfBirth, setter: setDateOfBirth, placeholder: 'DD/MM/YYYY' },
        { label: 'Phone Number', value: phoneNumber, setter: setPhoneNumber, placeholder: 'Enter phone number' },
        { label: 'Email Address', value: profileEmail, setter: setProfileEmail, placeholder: 'Enter email address', type: 'email' },
      ].map((f, i) => (
        <div key={i} className="flex flex-col gap-[12px]">
          <div className="flex items-center gap-[4px]">
            <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#dc3545]">*</span>
            <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">{f.label}</span>
          </div>
          <input type={f.type || 'text'} value={f.value} onChange={e => f.setter(e.target.value)} placeholder={f.placeholder}
            className="px-[16px] py-[12px] h-[48px] bg-white rounded-[8px] border border-[#000000] font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121] placeholder:text-[#8d8d8d] w-full" />
        </div>
      ))}
      <div className="flex flex-col gap-[12px]">
        <div className="flex items-center gap-[4px]">
          <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#dc3545]">*</span>
          <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">Relationship</span>
        </div>
        <div className="flex items-center px-[16px] py-[12px] gap-[8px] h-[48px] bg-white rounded-[8px] border border-[#000000] cursor-pointer">
          <input type="text" value={relationship} onChange={e => setRelationship(e.target.value)} placeholder="Select relationship"
            className="flex-1 font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121] placeholder:text-[#8d8d8d] bg-transparent border-none outline-none" />
          <ChevronDown className="w-[16px] h-[16px]" />
        </div>
      </div>
      <div className="flex gap-[12px]">
        <input type="checkbox" checked={consent} onChange={() => setConsent(!consent)} className="w-[20px] h-[20px] mt-[2px]" />
        <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">I consent to UOI saving a copy of this profile information.</span>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row overflow-hidden relative">
      {showSuccessToast && (
        <div className="fixed top-[24px] left-1/2 transform -translate-x-1/2 z-50 flex items-center px-[16px] py-[8px] gap-[8px] bg-[#d8ffe2] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
          <div className="w-[16px] h-[16px] bg-green-500 rounded-full" />
          <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">{toastMessage}</span>
        </div>
      )}

      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Header />
        <div className="flex-1 overflow-y-auto">
          {/* Breadcrumbs + title + tabs */}
          <div className="flex flex-col items-center p-[32px] md:p-[48px] gap-[28px] bg-white">
            <div className="w-full max-w-[980px] flex flex-col gap-[32px]">
              <div className="flex items-center gap-[4px]">
                <LayoutDashboard className="w-[16px] h-[16px]" />
                <ChevronRight className="w-[10px] h-[17px]" />
                <span className="font-[Noto_Sans] text-[12px] font-bold leading-[16.8px] text-[#005eb8]">Manage Account</span>
              </div>
              <h1 className="font-[Noto_Sans] text-[24px] md:text-[32px] font-bold leading-[38.4px] text-[#212121]">Manage Account</h1>
              <div className="flex items-center border-b border-[#d7d7d7]">
                {['Personal Details', 'Saved Profiles'].map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)}
                    className={`flex flex-col items-center px-[12px] gap-[12px] h-[45px] ${activeTab === tab ? 'border-b-2 border-[#005eb8]' : ''}`}
                  >
                    <div className="flex-1" />
                    <span className={`font-[Noto_Sans] text-[14px] text-center ${activeTab === tab ? 'font-medium text-[#005eb8]' : 'text-[#212121]'}`}>{tab}</span>
                    <div className="flex-1" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col items-center p-[32px] md:p-[48px] gap-[28px] bg-white bg-gradient-to-b from-[#005eb8]/7 to-[#5c55eb]/7">
            <div className="w-full max-w-[980px] flex flex-col gap-[32px]">

              {activeTab === 'Personal Details' && (
                <>
                  {/* Personal Information */}
                  <div className="flex flex-col rounded-[8px] border border-[#000000]">
                    <div className="flex p-[16px] md:p-[24px] gap-[24px] bg-white rounded-tl-[8px] rounded-tr-[8px] border-b border-[#000000]">
                      <div className="flex flex-col gap-[12px]">
                        <h2 className="font-[Noto_Sans] text-[18px] font-bold leading-[27px] text-[#212121]">Personal Information</h2>
                        <p className="font-[Noto_Sans] text-[14px] font-medium leading-[21px] text-[#6e6e6e]">Identity details are verified with Singpass and cannot be self-edited.</p>
                      </div>
                    </div>
                    <div className="flex p-[24px] gap-[24px] bg-white rounded-bl-[8px] rounded-br-[8px]">
                      <div className="flex-1 flex flex-col gap-[24px]">
                        <div className="flex flex-col md:flex-row gap-[24px]">
                          {[{ label: 'First Name', value: 'Chris' }, { label: 'Last Name', value: 'Wong' }].map((f, i) => (
                            <div key={i} className="flex-1 flex flex-col gap-[12px]">
                              <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">{f.label}</span>
                              <div className="flex items-center px-[16px] py-[12px] h-[48px] bg-[#f5f5f5] rounded-[8px] border border-[#000000]">
                                <span className="font-[Noto_Sans] text-[16px] leading-[24px] text-[#9e9e9e]">{f.value}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="flex flex-col md:flex-row gap-[24px]">
                          {[{ label: 'Date of Birth', value: '01 Jan 1989' }, { label: 'NRIC/FIN', value: 'S89234567D' }].map((f, i) => (
                            <div key={i} className="flex-1 flex flex-col gap-[12px]">
                              <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">{f.label}</span>
                              <div className="flex items-center px-[16px] py-[12px] h-[48px] bg-[#f5f5f5] rounded-[8px] border border-[#000000]">
                                <span className="font-[Noto_Sans] text-[16px] leading-[24px] text-[#9e9e9e]">{f.value}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="flex flex-col gap-[12px]">
                          <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">Address</span>
                          <div className="flex items-center px-[16px] py-[12px] h-[48px] bg-[#f5f5f5] rounded-[8px] border border-[#000000]">
                            <span className="font-[Noto_Sans] text-[16px] leading-[24px] text-[#9e9e9e]">123 Pasir Ris St 21 #03-21 Singapore 645123</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="flex flex-col rounded-[8px] border border-[#000000]">
                    <div className="flex p-[16px] md:p-[24px] gap-[24px] bg-white rounded-tl-[8px] rounded-tr-[8px] border-b border-[#000000]">
                      <div className="flex flex-col gap-[12px]">
                        <h2 className="font-[Noto_Sans] text-[18px] font-bold leading-[27px] text-[#212121]">Contact Information</h2>
                        <p className="font-[Noto_Sans] text-[14px] font-medium leading-[21px] text-[#6e6e6e]">We'll only use this to send you marketing materials.</p>
                      </div>
                    </div>
                    <div className="flex flex-col md:flex-row p-[24px] gap-[24px]">
                      <div className="flex-1 flex flex-col gap-[12px]">
                        <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">Contact Number</span>
                        <input type="text" value={contactNumber} onChange={e => setContactNumber(e.target.value)}
                          className="flex items-center px-[16px] py-[12px] h-[48px] bg-white rounded-[8px] border border-[#000000] font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121]" />
                      </div>
                      <div className="flex-1 flex flex-col gap-[12px]">
                        <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">Email Address</span>
                        <input type="email" value={emailAddress} onChange={e => setEmailAddress(e.target.value)}
                          className="flex items-center px-[16px] py-[12px] h-[48px] bg-white rounded-[8px] border border-[#000000] font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121]" />
                      </div>
                    </div>
                    <div className="flex p-[16px] md:p-[24px] gap-[24px] bg-[#f9f9f9] rounded-bl-[8px] rounded-br-[8px] border-t border-[#000000]">
                      <div className="flex justify-between items-center gap-[12px] w-full">
                        <span className="font-[Noto_Sans] text-[12px] font-medium leading-[16.8px] text-[#8d8d8d]">Changes apply to all your account immediately.</span>
                        <button onClick={handleSaveContact} className="flex justify-center items-center px-[16px] py-[8px] h-[48px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity">
                          <span className="font-[Noto_Sans] text-[14px] font-medium leading-[21px] text-white">Save Changes</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Login & Security */}
                  <div className="flex flex-col rounded-[8px] border border-[#000000]">
                    <div className="flex p-[16px] md:p-[24px] gap-[24px] bg-white rounded-tl-[8px] rounded-tr-[8px] border-b border-[#000000]">
                      <h2 className="font-[Noto_Sans] text-[18px] font-bold leading-[27px] text-[#212121]">Login & Security</h2>
                    </div>
                    <div className="flex flex-col p-[24px] gap-[24px] bg-white rounded-bl-[8px] rounded-br-[8px]">
                      <div className="flex flex-col gap-[12px]">
                        <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">Account Authenticator</span>
                        <div className="flex items-center px-[16px] py-[12px] h-[48px] bg-[#f5f5f5] rounded-[8px] border border-[#000000]">
                          <span className="font-[Noto_Sans] text-[16px] leading-[24px] text-[#9e9e9e]">Linked via NRIC</span>
                        </div>
                      </div>
                      <div className="flex flex-col gap-[12px]">
                        <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">Password</span>
                        <button onClick={() => setShowPasswordModal(true)}
                          className="flex justify-center items-center px-[16px] py-[12px] h-[48px] bg-white rounded-[8px] border border-[#005eb8] cursor-pointer hover:opacity-90 transition-opacity w-fit"
                        >
                          <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-[#005eb8]">Update Password</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'Saved Profiles' && (
                <>
                  <div className="flex flex-col md:flex-row gap-[24px]">
                    <div className="flex-1 flex flex-col justify-center gap-[12px]">
                      <h2 className="font-[Noto_Sans] text-[18px] font-bold leading-[27px] text-[#212121]">Saved Profiles</h2>
                      <p className="font-[Noto_Sans] text-[16px] leading-[24px] text-[#6e6e6e]">Pre-saved traveller details are used to pre-fill your checkout — no re-entering details each time.</p>
                    </div>
                    <button onClick={() => { setFullName(''); setNricFin(''); setDateOfBirth(''); setRelationship(''); setPhoneNumber(''); setProfileEmail(''); setConsent(false); setShowAddModal(true) }}
                      className="flex justify-center items-center px-[16px] py-[12px] gap-[8px] h-[48px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity"
                    >
                      <Plus className="w-[24px] h-[24px] text-white" />
                      <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-white">Add Profile</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
                    {profiles.map(profile => (
                      <div key={profile.id} className="flex flex-col shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)] relative">
                        <div className="flex px-[24px] py-[16px] gap-[24px] w-full bg-white rounded-tl-[8px] rounded-tr-[8px] border-b border-[#000000]">
                          <div className="flex-1 flex items-center justify-between">
                            <div className="flex items-center gap-[12px]">
                              <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-[#212121]">{profile.name}</span>
                              <div className={`flex justify-center items-center px-[8px] py-[2px] rounded-[12px] ${profile.isPrimary ? 'bg-[#d8ffe2]' : 'bg-[#dcedff]'}`}>
                                <span className={`font-[Noto_Sans] text-[12px] font-medium ${profile.isPrimary ? 'text-[#38a169]' : 'text-[#005eb8]'}`}>{profile.isPrimary ? 'Primary' : 'Secondary'}</span>
                              </div>
                            </div>
                            {!profile.isPrimary && (
                              <div className="relative">
                                <button onClick={() => setShowDropdown(showDropdown === profile.id ? null : profile.id)}>
                                  <MoreHorizontal className="w-[24px] h-[24px]" />
                                </button>
                                {showDropdown === profile.id && (
                                  <div className="absolute top-[32px] right-0 flex flex-col p-[12px] gap-[8px] w-[200px] bg-white rounded-[8px] shadow-[0px_4px_12px_rgba(0,0,0,0.15)] z-10">
                                    <button onClick={() => openEditModal(profile)} className="flex items-center px-[12px] py-[10px] rounded-[8px] hover:bg-[#f9fafb] text-left">
                                      <span className="font-[Noto_Sans] text-[16px] leading-[24px] text-[#000000]">Edit Profile</span>
                                    </button>
                                    <button onClick={() => { setShowDeleteModal(true); setShowDropdown(null) }} className="flex items-center px-[12px] py-[10px] rounded-[8px] hover:bg-[#f9fafb] text-left">
                                      <span className="font-[Noto_Sans] text-[16px] leading-[24px] text-[#dc3545]">Delete</span>
                                    </button>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex px-[24px] py-[24px] w-full bg-white rounded-bl-[8px] rounded-br-[8px]">
                          <div className="flex-1 grid grid-cols-2 gap-[16px]">
                            {[
                              { label: 'NRIC/FIN', value: profile.nric },
                              { label: 'Phone Number', value: profile.phone },
                              { label: 'Date of Birth', value: profile.dob },
                              { label: 'Email Address', value: profile.email },
                            ].map((f, i) => (
                              <div key={i} className="flex flex-col gap-[4px]">
                                <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#6e6e6e]">{f.label}</span>
                                <span className="font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121]">{f.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
          <Footer />
        </div>
      </div>

      {/* Modals overlay */}
      {(showPasswordModal || showSuccessModal || showAddModal || showEditModal || showDeleteModal) && (
        <div className="fixed inset-0 bg-black/50 z-40" onClick={() => { setShowPasswordModal(false); setShowSuccessModal(false); setShowAddModal(false); setShowEditModal(false); setShowDeleteModal(false); setShowDropdown(null) }} />
      )}

      {/* Password Modal */}
      {showPasswordModal && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-[560px] bg-white rounded-[12px] shadow-[0px_4px_24px_rgba(0,0,0,0.15)] z-50 p-[32px]">
          <div className="flex flex-col gap-[24px]">
            <div className="flex items-center justify-between">
              <h3 className="font-[Noto_Sans] text-[20px] font-bold leading-[24px] text-[#000000]">Choose a new password</h3>
              <button onClick={() => setShowPasswordModal(false)}><X className="w-[24px] h-[24px]" /></button>
            </div>
            <p className="font-[Noto_Sans] text-[16px] leading-[24px] text-[#6e6e6e]">You'll be logged out of all active sessions after your password is changed.</p>

            <div className="flex flex-col gap-[12px]">
              <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">Enter New Password</span>
              <div className="flex justify-between items-center px-[16px] py-[12px] h-[48px] bg-white rounded-[8px] border border-[#000000]">
                <input type={showNewPassword ? 'text' : 'password'} value={newPassword} onChange={e => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="flex-1 font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121] placeholder:text-[#8d8d8d] bg-transparent border-none outline-none" />
                <button onClick={() => setShowNewPassword(!showNewPassword)}>
                  {showNewPassword ? <EyeOff className="w-[20px] h-[20px]" /> : <Eye className="w-[20px] h-[20px]" />}
                </button>
              </div>
              <div className="flex flex-col gap-[6px]">
                <span className="font-[Noto_Sans] text-[12px] leading-[16.8px] text-[#6e6e6e]">Your password must contain at least:</span>
                {passwordRequirements.map((req, i) => (
                  <div key={i} className="flex items-center gap-[8px]">
                    <div className={`w-[14px] h-[14px] rounded-full flex items-center justify-center ${req.met ? 'bg-[#38a169]' : 'border border-[#d7d7d7]'}`}>
                      {req.met && <Check className="w-[8px] h-[8px] text-white" />}
                    </div>
                    <span className="font-[Noto_Sans] text-[12px] leading-[16.8px] text-[#6e6e6e]">{req.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-[12px]">
              <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">Confirm New Password</span>
              <div className="flex items-center px-[16px] py-[12px] h-[48px] bg-white rounded-[8px] border border-[#000000]">
                <input type={showConfirmPassword ? 'text' : 'password'} value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="flex-1 font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121] placeholder:text-[#8d8d8d] bg-transparent border-none outline-none" />
                <button onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                  {showConfirmPassword ? <EyeOff className="w-[20px] h-[20px]" /> : <Eye className="w-[20px] h-[20px]" />}
                </button>
              </div>
            </div>

            <button onClick={handleUpdatePassword} disabled={!allPasswordMet || newPassword !== confirmPassword}
              className="flex justify-center items-center px-[40px] py-[14px] h-[52px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-white">Update Password</span>
            </button>
          </div>
        </div>
      )}

      {/* Password Updated Success Modal */}
      {showSuccessModal && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-[560px] bg-white rounded-[12px] shadow-[0px_4px_24px_rgba(0,0,0,0.15)] z-50 p-[32px]">
          <div className="flex flex-col gap-[24px]">
            <div className="flex items-center justify-between">
              <h3 className="font-[Noto_Sans] text-[20px] font-bold leading-[24px] text-[#000000]">Password updated</h3>
              <button onClick={() => setShowSuccessModal(false)}><X className="w-[24px] h-[24px]" /></button>
            </div>
            <p className="font-[Noto_Sans] text-[16px] leading-[24px] text-[#6e6e6e]">Your password has been updated successfully. You'll be logged out of all active sessions.</p>
            <button onClick={() => setShowSuccessModal(false)}
              className="flex justify-center items-center px-[40px] py-[14px] h-[52px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity"
            >
              <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-white">Done</span>
            </button>
          </div>
        </div>
      )}

      {/* Add / Edit Profile Modal */}
      {(showAddModal || showEditModal) && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-[560px] bg-white rounded-[12px] shadow-[0px_4px_24px_rgba(0,0,0,0.15)] z-50 p-[32px] max-h-[90vh] overflow-y-auto">
          <div className="flex flex-col gap-[24px]">
            <div className="flex items-center justify-between">
              <h3 className="font-[Noto_Sans] text-[20px] font-bold leading-[24px] text-[#000000]">{showAddModal ? 'Add Profile' : 'Edit Profile'}</h3>
              <button onClick={() => { setShowAddModal(false); setShowEditModal(false) }}><X className="w-[24px] h-[24px]" /></button>
            </div>
            <ProfileFormFields />
            <button onClick={showAddModal ? handleAddProfile : handleEditProfile}
              className="flex justify-center items-center px-[40px] py-[14px] h-[52px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity"
            >
              <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-white">Save</span>
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-[500px] bg-white rounded-[12px] shadow-[0px_4px_24px_rgba(0,0,0,0.15)] z-50 p-[24px]">
          <div className="flex flex-col gap-[24px]">
            <div className="flex items-center justify-between">
              <h3 className="font-[Noto_Sans] text-[20px] font-bold leading-[24px] text-[#000000]">Do you want to delete?</h3>
              <button onClick={() => setShowDeleteModal(false)}><X className="w-[24px] h-[24px]" /></button>
            </div>
            <p className="font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121]">Delete only when you are sure as this step cannot be undone.</p>
            <div className="flex justify-end gap-[16px]">
              <button onClick={() => setShowDeleteModal(false)} className="px-[24px] py-[12px] text-[#6e6e6e] hover:opacity-70 transition-opacity">
                <span className="font-[Noto_Sans] text-[16px]">Cancel</span>
              </button>
              <button onClick={() => handleDeleteProfile(profiles.find(p => !p.isPrimary)?.id ?? 0)}
                className="flex justify-center items-center px-[40px] py-[12px] h-[48px] bg-[#dc3545] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity"
              >
                <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-white">Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
