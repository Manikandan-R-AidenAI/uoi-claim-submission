import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, ChevronLeft, Eye, EyeOff, Check } from 'lucide-react'

export default function CreateAccountWithNric11() {
  const navigate = useNavigate()
  const [nric, setNric] = useState('S1234567A')
  const [dateOfBirth, setDateOfBirth] = useState('02/05/1982')
  const [email, setEmail] = useState('chriswong@gmail.com')
  const [otp, setOtp] = useState('')
  const [password, setPassword] = useState('arC01#$12?_')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [emailError, setEmailError] = useState('')
  const [otpError, setOtpError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [showOtpField, setShowOtpField] = useState(false)
  const [showOtpSentToast, setShowOtpSentToast] = useState(false)
  const [showPasswordForm, setShowPasswordForm] = useState(false)
  const [showOtpVerifyScreen, setShowOtpVerifyScreen] = useState(false)

  const validateEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)
  const validatePassword = (val: string) => ({
    hasMinLength: val.length >= 8,
    hasUpperLower: /[a-z]/.test(val) && /[A-Z]/.test(val),
    hasNumberSymbol: /[0-9!@#$%^&*(),.?":{}|<>]/.test(val),
  })

  const handleGetOtp = () => {
    if (!validateEmail(email)) { setEmailError('Invalid email address'); return }
    setEmailError('')
    setShowOtpField(true)
    setShowOtpSentToast(true)
    setTimeout(() => setShowOtpSentToast(false), 3000)
  }

  const handleNext = () => {
    if (!showOtpField) {
      if (!nric || !dateOfBirth || !email) return
      if (!validateEmail(email)) { setEmailError('Invalid email address'); return }
      setShowOtpVerifyScreen(true)
    } else {
      if (!otp) return
      if (otp === '123444') { setOtpError('Invalid OTP'); return }
      setOtpError('')
      setShowPasswordForm(true)
    }
  }

  const handleCreateAccount = () => {
    const v = validatePassword(password)
    if (!v.hasMinLength || !v.hasUpperLower || !v.hasNumberSymbol) {
      setPasswordError('Password must be at least 8 characters and include letters and numbers.')
      return
    }
    if (password !== confirmPassword) { setPasswordError('Passwords do not match, try again.'); return }
    setPasswordError('')
    navigate('/login-with-nric-fin')
  }

  const pv = validatePassword(password)

  const AuthLayout = ({ children }: { children: React.ReactNode }) => (
    <div className="min-h-screen w-full flex flex-col">
      <div className="flex-1 flex flex-col md:flex-row">
        <div className="w-full md:flex-1 flex flex-col justify-center items-center p-[24px] md:p-[48px] bg-white bg-gradient-to-b from-[#005eb8]/7 to-[#5c55eb]/7">
          {children}
        </div>
        <div className="hidden md:block md:flex-1">
          <img src="/images/e71174de16dc.jpg" className="w-full h-full object-cover" alt="Insurance" />
        </div>
      </div>
      <div className="w-full h-[53px] bg-[#005eb8] flex items-center justify-between px-[24px] py-[16px]">
        <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-white">Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.</span>
        <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-right text-white">All Rights Reserved.</span>
      </div>
    </div>
  )

  if (showOtpVerifyScreen) {
    return (
      <AuthLayout>
        <div className="w-full max-w-[420px] flex flex-col items-center gap-[32px] p-[32px] md:px-[24px] bg-white/70 rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
          <button onClick={() => setShowOtpVerifyScreen(false)} className="flex items-center gap-[4px] w-full cursor-pointer">
            <ChevronLeft className="w-[20px] h-[20px] text-[#6e6e6e]" />
            <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#6e6e6e]">Back</span>
          </button>
          <div className="flex flex-col items-center gap-[12px]">
            <img src="/images/62d3a6c0d54a.png" className="w-[100px] h-[50px]" alt="UOI Logo" />
            <h1 className="font-[Noto_Sans] text-[32px] font-bold leading-[38.4px] text-center text-[#212121]">Verify Email</h1>
            <p className="font-[Noto_Sans] text-[16px] leading-[24px] text-center text-[#212121]">
              We've sent a one-time password (OTP) to<br />ch****@gmail.com
            </p>
          </div>
          <div className="flex flex-col gap-[12px] w-full">
            <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">Enter OTP</span>
            <div className={`flex items-center px-[16px] py-[12px] gap-[8px] w-full h-[48px] bg-white rounded-[8px] border ${otpError ? 'border-[#dc3545]' : 'border-[#000000]'}`}>
              <input
                type="text"
                value={otp}
                onChange={(e) => { setOtp(e.target.value); if (otpError) setOtpError('') }}
                placeholder="abcdef"
                className="flex-1 font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none placeholder:text-[#8d8d8d]"
              />
            </div>
            {otpError && (
              <div className="flex items-center gap-[8px]">
                <div className="w-[16px] h-[16px] bg-[#dc3545] rounded-full" />
                <span className="font-[Noto_Sans] text-[12px] leading-[16.8px] text-[#dc3545]">{otpError}</span>
              </div>
            )}
            <p className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#0d6efd] cursor-pointer hover:underline">Didn't receive a code? Resend</p>
          </div>
          <button
            onClick={() => setShowPasswordForm(true)}
            className="flex items-center justify-center px-[40px] py-[14px] gap-[10px] w-full h-[52px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity"
          >
            <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-white">Verify</span>
          </button>
        </div>
      </AuthLayout>
    )
  }

  if (showPasswordForm) {
    return (
      <AuthLayout>
        <div className="w-full max-w-[420px] flex flex-col items-center gap-[32px] p-[32px] md:px-[24px] bg-white/70 rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
          <button onClick={() => setShowPasswordForm(false)} className="flex items-center gap-[4px] w-full cursor-pointer">
            <ChevronLeft className="w-[20px] h-[20px] text-[#6e6e6e]" />
            <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#6e6e6e]">Back</span>
          </button>
          <div className="flex flex-col items-center gap-[12px]">
            <img src="/images/62d3a6c0d54a.png" className="w-[100px] h-[50px]" alt="UOI Logo" />
            <h1 className="font-[Noto_Sans] text-[32px] font-bold leading-[38.4px] text-center text-[#212121]">Set Password</h1>
            <p className="font-[Noto_Sans] text-[16px] leading-[24px] text-center text-[#212121]">Enter a password for your new account.</p>
          </div>
          <div className="flex flex-col gap-[16px] w-full">
            <div className="flex flex-col gap-[12px]">
              <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">Password</span>
              <div className="flex items-center justify-between px-[16px] py-[12px] gap-[8px] w-full h-[48px] bg-white rounded-[8px] border border-[#000000]">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="flex-1 font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none"
                />
                <button onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff className="w-[24px] h-[24px]" /> : <Eye className="w-[24px] h-[24px]" />}
                </button>
              </div>
              <div className="flex flex-col gap-[8px]">
                <p className="font-[Noto_Sans] text-[12px] leading-[16.8px] text-[#6e6e6e]">Your password must contain at least:</p>
                {[
                  { met: pv.hasMinLength, text: '8 characters' },
                  { met: pv.hasUpperLower, text: '1 uppercase and lowercase letter' },
                  { met: pv.hasNumberSymbol, text: '1 number or symbol (e.g. !, @, #)' },
                ].map((req, i) => (
                  <div key={i} className="flex items-center gap-[8px]">
                    <div className="w-[16px] h-[16px] flex items-center justify-center">
                      {req.met && <Check className="w-[12px] h-[12px] text-[#38a169]" />}
                    </div>
                    <span className="font-[Noto_Sans] text-[12px] leading-[16.8px] text-[#6e6e6e]">{req.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-[12px]">
              <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">Confirm Password</span>
              <div className="flex items-center justify-between px-[16px] py-[12px] gap-[8px] w-full h-[48px] bg-white rounded-[8px] border border-[#000000]">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="flex-1 font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none"
                />
                <button onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                  {showConfirmPassword ? <EyeOff className="w-[24px] h-[24px]" /> : <Eye className="w-[24px] h-[24px]" />}
                </button>
              </div>
            </div>
            {passwordError && (
              <div className="flex items-center gap-[8px]">
                <div className="w-[16px] h-[16px] bg-[#dc3545] rounded-full" />
                <span className="font-[Noto_Sans] text-[12px] leading-[16.8px] text-[#dc3545]">{passwordError}</span>
              </div>
            )}
          </div>
          <button
            onClick={handleCreateAccount}
            className="flex items-center justify-center px-[40px] py-[14px] gap-[10px] w-full h-[52px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity"
          >
            <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-white">Create Account</span>
          </button>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout>
      <div className="relative w-full flex flex-col items-center gap-[24px]">
        {showOtpSentToast && (
          <div className="absolute -top-[60px] left-1/2 transform -translate-x-1/2 flex items-center gap-[8px] px-[16px] py-[8px] bg-[#d8ffe2] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
            <div className="w-[16px] h-[16px] bg-[#38a169] rounded-full flex items-center justify-center">
              <Check className="w-[10px] h-[10px] text-white" />
            </div>
            <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">OTP sent to email address.</span>
          </div>
        )}
        <div className="w-full max-w-[420px] flex flex-col items-center gap-[32px] p-[32px] md:px-[24px] bg-white/70 rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
          <div className="flex flex-col items-center gap-[12px]">
            <img src="/images/62d3a6c0d54a.png" className="w-[100px] h-[50px]" alt="UOI Logo" />
            <h1 className="font-[Noto_Sans] text-[32px] font-bold leading-[38.4px] text-center text-[#212121]">Create Account</h1>
            <p className="font-[Noto_Sans] text-[16px] leading-[24px] text-center text-[#212121]">
              Check that information you provide is accurate before proceeding.
            </p>
          </div>
          <div className="flex flex-col gap-[16px] w-full">
            <div className="flex flex-col gap-[12px]">
              <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">NRIC/FIN</span>
              <div className="flex items-center px-[16px] py-[12px] gap-[8px] w-full h-[48px] bg-white rounded-[8px] border border-[#000000]">
                <input type="text" value={nric} onChange={(e) => setNric(e.target.value)} className="flex-1 font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none" />
              </div>
            </div>
            <div className="flex flex-col gap-[12px]">
              <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">Date of Birth</span>
              <div className="flex items-center justify-end px-[16px] py-[12px] gap-[8px] w-full h-[48px] bg-white rounded-[8px] border border-[#000000]">
                <input type="text" value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} placeholder="DD/MM/YYYY" className="flex-1 font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none" />
                <Calendar className="w-[24px] h-[24px]" />
              </div>
            </div>
            <div className="flex flex-col gap-[12px]">
              <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">Email Address</span>
              <div className={`flex items-center px-[16px] py-[12px] gap-[8px] w-full h-[48px] bg-white rounded-[8px] border ${emailError ? 'border-[#dc3545]' : 'border-[#000000]'}`}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if (emailError) setEmailError('') }}
                  className="flex-1 font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none"
                />
                {email && !showOtpField && (
                  <button onClick={handleGetOtp} className="flex items-center justify-center px-[16px] py-[8px] gap-[10px] h-[32px] bg-white rounded-[8px] border border-[#005eb8] cursor-pointer hover:opacity-90 transition-opacity">
                    <span className="font-[Noto_Sans] text-[14px] font-medium leading-[21px] text-[#005eb8]">Get OTP</span>
                  </button>
                )}
                {showOtpField && (
                  <button onClick={handleGetOtp} className="flex items-center justify-center px-[16px] py-[8px] gap-[10px] h-[32px] bg-white rounded-[8px] border border-[#005eb8] cursor-pointer hover:opacity-90 transition-opacity">
                    <span className="font-[Noto_Sans] text-[14px] font-medium leading-[21px] text-[#005eb8]">Resend</span>
                  </button>
                )}
              </div>
              {emailError && (
                <div className="flex items-center gap-[8px]">
                  <div className="w-[16px] h-[16px] bg-[#dc3545] rounded-full" />
                  <span className="font-[Noto_Sans] text-[12px] leading-[16.8px] text-[#dc3545]">{emailError}</span>
                </div>
              )}
              {showOtpField && (
                <div className="flex flex-col gap-[8px]">
                  <div className={`flex items-center px-[16px] py-[12px] gap-[8px] w-full h-[48px] bg-white rounded-[8px] border ${otpError ? 'border-[#dc3545]' : 'border-[#000000]'}`}>
                    <input
                      type="text"
                      value={otp}
                      onChange={(e) => { setOtp(e.target.value); if (otpError) setOtpError('') }}
                      placeholder="Enter code"
                      className="flex-1 font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none placeholder:text-[#8d8d8d]"
                    />
                  </div>
                  {otpError && (
                    <div className="flex items-center gap-[8px]">
                      <div className="w-[16px] h-[16px] bg-[#dc3545] rounded-full" />
                      <span className="font-[Noto_Sans] text-[12px] leading-[16.8px] text-[#dc3545]">{otpError}</span>
                    </div>
                  )}
                  <p className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#0d6efd] cursor-pointer hover:underline">Didn't receive a code? Resend</p>
                </div>
              )}
            </div>
          </div>
          <button
            onClick={handleNext}
            className="flex items-center justify-center px-[40px] py-[14px] gap-[10px] w-full h-[52px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity"
          >
            <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-white">Next</span>
          </button>
        </div>
        <div className="flex flex-col gap-[12px] w-full max-w-[420px]">
          <p className="font-[Noto_Sans] text-[14px] leading-[21px] text-center text-[#6e6e6e]">
            Already have an account?{' '}
            <span onClick={() => navigate('/login-with-nric-fin')} className="text-[#0d6efd] cursor-pointer hover:underline">Log in</span>
          </p>
        </div>
      </div>
    </AuthLayout>
  )
}
