

// "use client"

// import type React from "react"
// import { useState } from "react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Shield, Lock, Mail, KeyRound } from "lucide-react"
// import { useRouter } from "next/navigation"

// export default function LoginPage() {
//   const router = useRouter()
//   const [step, setStep] = useState<"credentials" | "mfa">("credentials")
//   const [email, setEmail] = useState("")
//   const [password, setPassword] = useState("")
//   const [mfaCode, setMfaCode] = useState("")
//   const [loading, setLoading] = useState(false)

//   const handleCredentialsSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setLoading(true)
//     await new Promise((resolve) => setTimeout(resolve, 1000))
//     setLoading(false)
//     setStep("mfa")
//   }

//   const handleMfaSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setLoading(true)
//     await new Promise((resolve) => setTimeout(resolve, 1000))
//     setLoading(false)
//     router.push("/dashboard")
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-background p-4">
//       <div className="w-full max-w-md">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10 border border-primary/20 mb-4">
//             <Shield className="w-8 h-8 text-primary" />
//           </div>
//           <h1 className="text-3xl font-bold text-balance mb-2">ProbeAI</h1>
//           <p className="text-muted-foreground text-balance">Secure forensic investigation platform</p>
//         </div>

//         {/* Login Card */}
//         <Card className="border-border/50">
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2">
//               {step === "credentials" ? (
//                 <>
//                   <Lock className="w-5 h-5" />
//                   Officer Login
//                 </>
//               ) : (
//                 <>
//                   <KeyRound className="w-5 h-5" />
//                   Two-Factor Authentication
//                 </>
//               )}
//             </CardTitle>
//             <CardDescription>
//               {step === "credentials"
//                 ? "Enter your credentials to access the system"
//                 : "Enter the 6-digit code from your authenticator app"}
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             {step === "credentials" ? (
//               <form onSubmit={handleCredentialsSubmit} className="space-y-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="email">Email Address</Label>
//                   <div className="relative">
//                     <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//                     <Input
//                       id="email"
//                       type="email"
//                       placeholder="officer@department.gov"
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       className="pl-10"
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="password">Password</Label>
//                   <div className="relative">
//                     <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//                     <Input
//                       id="password"
//                       type="password"
//                       placeholder="Enter your password"
//                       value={password}
//                       onChange={(e) => setPassword(e.target.value)}
//                       className="pl-10"
//                       required
//                     />
//                   </div>
//                 </div>

//                 <Button
//                   type="submit"
//                   className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
//                   disabled={loading}
//                 >
//                   {loading ? "Authenticating..." : "Continue to MFA"}
//                 </Button>
//               </form>
//             ) : (
//               <form onSubmit={handleMfaSubmit} className="space-y-4">
//                 <div className="space-y-2">
//                   <Label htmlFor="mfa">Authentication Code</Label>
//                   <Input
//                     id="mfa"
//                     type="text"
//                     placeholder="000000"
//                     value={mfaCode}
//                     onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
//                     className="text-center text-2xl tracking-widest font-mono"
//                     maxLength={6}
//                     required
//                   />
//                 </div>

//                 <div className="flex gap-2">
//                   <Button type="button" variant="outline" onClick={() => setStep("credentials")} className="flex-1">
//                     Back
//                   </Button>
//                   <Button
//                     type="submit"
//                     className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
//                     disabled={loading || mfaCode.length !== 6}
//                   >
//                     {loading ? "Verifying..." : "Verify & Login"}
//                   </Button>
//                 </div>
//               </form>
//             )}
//           </CardContent>
//         </Card>

//         {/* Security Notice */}
//         <div className="mt-6 p-4 rounded-lg bg-muted/30 border border-border/50">
//           <p className="text-xs text-muted-foreground text-center text-balance">
//             This system is for authorized law enforcement personnel only. All access is monitored and logged.
//           </p>
//         </div>
//       </div>
//     </div>
//   )
// }

"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Lock, Mail, KeyRound } from "lucide-react"
import { useRouter } from "next/navigation"

type AuthStep = "credentials" | "mfa";

export default function LoginPage() {
  const router = useRouter()
  const [step, setStep] = useState<AuthStep>("credentials")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [mfaCode, setMfaCode] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("") // Clear previous errors
    setLoading(true)

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Check for the hardcoded credentials
    if (email === "testUserFirst@gmail.com" && password === "testUserFirst") {
      setStep("mfa") // Success, proceed to MFA
    } else {
      setError("Invalid email or password. Please try again.") // Failure, show error
    }

    setLoading(false)
  }

  const handleMfaSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // In a real app, you'd verify the MFA code. Here we just simulate success.
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setLoading(false)
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10 border border-primary/20 mb-4">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-balance mb-2">ProbeAI</h1>
          <p className="text-muted-foreground text-balance">Secure Forensic Investigation Platform</p>
        </div>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {step === 'credentials' && <Lock className="w-5 h-5" />}
              {step === 'mfa' && <KeyRound className="w-5 h-5" />}
              {step === 'credentials' ? "Officer Login" : "Two-Factor Authentication"}
            </CardTitle>
            <CardDescription>
              {step === 'credentials'
                ? "Enter your credentials to access the system"
                : "Enter the 6-digit code from your authenticator app"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {step === "credentials" && (
              <form onSubmit={handleCredentialsSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input id="email" type="email" placeholder="testUserFirst@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-10" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input id="password" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-10" required />
                  </div>
                </div>

                {error && <p className="text-sm text-destructive text-center">{error}</p>}

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Authenticating..." : "Continue to MFA"}
                </Button>
              </form>
            )}

            {step === "mfa" && (
              <form onSubmit={handleMfaSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="mfa">Authentication Code</Label>
                  <Input id="mfa" type="text" placeholder="000000" value={mfaCode} onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, "").slice(0, 6))} className="text-center text-2xl tracking-widest font-mono" maxLength={6} required />
                </div>
                <div className="flex gap-2">
                  <Button type="button" variant="outline" onClick={() => setStep("credentials")} className="flex-1">Back</Button>
                  <Button type="submit" className="flex-1" disabled={loading || mfaCode.length !== 6}>
                    {loading ? "Verifying..." : "Verify & Login"}
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}