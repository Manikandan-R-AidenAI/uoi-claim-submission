import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'

export default function LoginWithNricFin() {
  const navigate = useNavigate()
  const [nric, setNric] = useState('aryan@gmail.com')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [passwordError, setPasswordError] = useState('')
  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [resetEmail, setResetEmail] = useState('')
  const [showResetEmailSent, setShowResetEmailSent] = useState(false)

  const handleLogin = () => {
    if (!nric || !password) return
    if (nric === 'aryan@gmail.com' && password === 'Aryan@7900') {
      setPasswordError('')
      navigate('/dashboard')
      return
    }
    setPasswordError('Wrong password')
  }

  const handleSendResetEmail = () => {
    if (!resetEmail) return
    setShowResetEmailSent(true)
    setTimeout(() => {
      setShowResetEmailSent(false)
      setShowForgotPassword(false)
    }, 3000)
  }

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
        <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-white">
          Copyright © 2026 United Overseas Insurance Limited Co. Reg. No. 197100152R.
        </span>
        <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-right text-white">
          All Rights Reserved.
        </span>
      </div>
    </div>
  )

  if (showForgotPassword) {
    return (
      <AuthLayout>
        <div className="relative w-full flex flex-col items-center gap-[24px]">
          {showResetEmailSent && (
            <div className="absolute -top-[60px] left-1/2 transform -translate-x-1/2 flex items-center gap-[8px] px-[16px] py-[8px] bg-[#d8ffe2] rounded-[8px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
              <div className="w-[16px] h-[16px] bg-[#38a169] rounded-full" />
              <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">Password reset email sent.</span>
            </div>
          )}
          <div className="w-full max-w-[420px] flex flex-col items-center gap-[32px] p-[32px] md:px-[24px] bg-white/70 bg-[radial-gradient(circle,_rgba(255,255,255,0.56)_0%,_rgba(255,255,255,0.08)_100%)] rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
            <div className="flex flex-col items-center gap-[12px]">
              <img src="/images/62d3a6c0d54a.png" className="w-[100px] h-[50px]" alt="UOI Logo" />
              <h1 className="font-[Noto_Sans] text-[32px] font-bold leading-[38.4px] text-center text-[#212121]">Forgot Password</h1>
              <p className="font-[Noto_Sans] text-[16px] leading-[24px] text-center text-[#212121]">
                Enter your account's email address and we'll send you an email to reset password
              </p>
            </div>
            <div className="flex flex-col gap-[12px] w-full">
              <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">Email Address</span>
              <div className="flex items-center px-[16px] py-[12px] gap-[8px] w-full h-[48px] bg-white rounded-[8px] border border-[#000000]">
                <input
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  className="flex-1 font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none"
                />
              </div>
            </div>
            <button
              onClick={handleSendResetEmail}
              className="flex items-center justify-center px-[40px] py-[14px] gap-[10px] w-full h-[52px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity"
            >
              <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-white">Send Email</span>
            </button>
            <button
              onClick={() => setShowForgotPassword(false)}
              className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#0d6efd] cursor-pointer hover:underline"
            >
              Back to Login
            </button>
          </div>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout>
      <div className="w-full flex flex-col items-center gap-[24px]">
        <div className="w-full max-w-[420px] flex flex-col items-center gap-[32px] p-[32px] md:px-[24px] bg-white/70 bg-[radial-gradient(circle,_rgba(255,255,255,0.56)_0%,_rgba(255,255,255,0.08)_100%)] rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
          <div className="flex flex-col items-center gap-[12px]">
            <img src="/images/62d3a6c0d54a.png" className="w-[100px] h-[50px]" alt="UOI Logo" />
            <h1 className="font-[Noto_Sans] text-[32px] font-bold leading-[38.4px] text-center text-[#212121]">
              Welcome to UOI Customer Portal
            </h1>
            <p className="font-[Noto_Sans] text-[16px] leading-[24px] text-center text-[#212121]">
              Manage all your policies in one portal.
            </p>
          </div>

          <div className="flex flex-col gap-[16px] w-full">
            <div className="flex flex-col gap-[12px]">
              <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">NRIC/FIN</span>
              <div className="flex items-center justify-end px-[16px] py-[12px] gap-[8px] w-full h-[48px] bg-white rounded-[8px] border border-[#000000]">
                <input
                  type="text"
                  value={nric}
                  onChange={(e) => setNric(e.target.value)}
                  className="flex-1 font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-[8px]">
              <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">Password</span>
              <div className={`flex items-center justify-between px-[16px] py-[12px] gap-[8px] w-full h-[48px] bg-white rounded-[8px] border ${passwordError ? 'border-[#dc3545]' : 'border-[#000000]'}`}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); if (passwordError) setPasswordError('') }}
                  className="flex-1 font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none"
                />
                {password && (
                  <button onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff className="w-[24px] h-[24px]" /> : <Eye className="w-[24px] h-[24px]" />}
                  </button>
                )}
              </div>
              {passwordError && (
                <div className="flex items-center gap-[8px]">
                  <div className="w-[16px] h-[16px] bg-[#dc3545] rounded-full" />
                  <span className="font-[Noto_Sans] text-[12px] leading-[16.8px] text-[#dc3545]">{passwordError}</span>
                </div>
              )}
              <button
                onClick={() => setShowForgotPassword(true)}
                className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#6e6e6e] cursor-pointer hover:underline text-left"
              >
                Forgot password?
              </button>
            </div>
          </div>

          <button
            onClick={handleLogin}
            className="flex items-center justify-center px-[40px] py-[14px] gap-[10px] w-full h-[52px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity"
          >
            <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-white">Login</span>
          </button>
        </div>

        <div className="flex flex-col gap-[12px] w-full max-w-[420px]">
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
    </AuthLayout>
  )
}
