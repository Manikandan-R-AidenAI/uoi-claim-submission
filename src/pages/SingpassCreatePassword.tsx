import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Check } from 'lucide-react'

export default function SingpassCreatePassword() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [passwordError, setPasswordError] = useState('')

  const validatePassword = (val: string) => ({
    hasMinLength: val.length >= 8,
    hasUpperLower: /[a-z]/.test(val) && /[A-Z]/.test(val),
    hasNumberSymbol: /[0-9!@#$%^&*(),.?":{}|<>]/.test(val),
  })

  const pv = validatePassword(password)

  const handleCreatePassword = () => {
    if (!pv.hasMinLength || !pv.hasUpperLower || !pv.hasNumberSymbol) {
      setPasswordError('Password does not meet the requirements.')
      return
    }
    if (password !== confirmPassword) {
      setPasswordError('Passwords do not match, try again.')
      return
    }
    setPasswordError('')
    navigate('/onboarding-welcome')
  }

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row">
      <div className="w-full md:flex-1 flex flex-col justify-center items-center p-[24px] md:p-[48px] bg-white bg-gradient-to-b from-[#005eb8]/7 to-[#5c55eb]/7">
        <div className="w-full max-w-[420px] flex flex-col items-center gap-[32px] p-[32px] bg-white/70 bg-[radial-gradient(circle,_rgba(255,255,255,0.56)_0%,_rgba(255,255,255,0.08)_100%)] rounded-[24px] shadow-[0px_1px_4px_0px_rgba(0,0,0,0.05)]">
          <div className="flex flex-col items-center gap-[12px]">
            <img src="/images/62d3a6c0d54a.png" className="w-[100px] h-[50px]" alt="UOI Logo" />
            <div className="flex items-center justify-center w-[48px] h-[48px] bg-[#d8ffe2] rounded-full">
              <Check className="w-[24px] h-[24px] text-[#38a169]" />
            </div>
            <h1 className="font-[Noto_Sans] text-[28px] md:text-[32px] font-bold leading-[33.6px] md:leading-[38.4px] text-center text-[#212121]">
              Create Your Password
            </h1>
            <p className="font-[Noto_Sans] text-[14px] md:text-[16px] leading-[21px] md:leading-[24px] text-center text-[#212121]">
              You've signed up via Singpass. Now create a password for your UOI account.
            </p>
          </div>

          <div className="flex flex-col gap-[12px] p-[12px] bg-[#f0f6ff] rounded-[8px] border border-[#b3d1ff] w-full">
            <p className="font-[Noto_Sans] text-[13px] leading-[19.5px] text-[#005eb8]">
              <span className="font-medium">Singpass verified: </span>Chris Wong (S89234567D)
            </p>
          </div>

          <div className="flex flex-col gap-[16px] w-full">
            <div className="flex flex-col gap-[12px]">
              <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">New Password</span>
              <div className="flex items-center justify-between px-[16px] py-[12px] gap-[8px] w-full h-[48px] bg-white rounded-[8px] border border-[#000000]">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="flex-1 font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none placeholder:text-[#8d8d8d]"
                />
                <button onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff className="w-[24px] h-[24px]" /> : <Eye className="w-[24px] h-[24px]" />}
                </button>
              </div>
              <div className="flex flex-col gap-[6px]">
                <p className="font-[Noto_Sans] text-[12px] leading-[16.8px] text-[#6e6e6e]">Your password must contain at least:</p>
                {[
                  { met: pv.hasMinLength, text: '8 characters' },
                  { met: pv.hasUpperLower, text: '1 uppercase and lowercase letter' },
                  { met: pv.hasNumberSymbol, text: '1 number or symbol (e.g. !, @, #)' },
                ].map((req, i) => (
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
              <span className="font-[Noto_Sans] text-[14px] leading-[21px] text-[#212121]">Confirm Password</span>
              <div className="flex items-center justify-between px-[16px] py-[12px] gap-[8px] w-full h-[48px] bg-white rounded-[8px] border border-[#000000]">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="flex-1 font-[Noto_Sans] text-[16px] leading-[24px] text-[#212121] bg-transparent outline-none placeholder:text-[#8d8d8d]"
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
            onClick={handleCreatePassword}
            className="flex items-center justify-center px-[40px] py-[14px] gap-[10px] w-full h-[52px] bg-[#005eb8] rounded-[8px] cursor-pointer hover:opacity-90 transition-opacity"
          >
            <span className="font-[Noto_Sans] text-[16px] font-medium leading-[24px] text-white">Create Password & Continue</span>
          </button>
        </div>

        <div className="flex flex-col gap-[12px] w-full max-w-[420px] mt-[24px]">
          <p className="font-[Noto_Sans] text-[14px] leading-[21px] text-center text-[#6e6e6e]">
            Already have an account?{' '}
            <span onClick={() => navigate('/login-with-nric-fin')} className="text-[#0d6efd] cursor-pointer hover:underline">Log in</span>
          </p>
        </div>
      </div>
      <div className="hidden md:block md:flex-1">
        <img src="/images/e71174de16dc.jpg" className="w-full h-full object-cover" alt="Insurance" />
      </div>
    </div>
  )
}
