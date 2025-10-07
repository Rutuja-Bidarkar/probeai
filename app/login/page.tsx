
// "use client"

// import type React from "react"
// import { useState, useEffect } from "react"
// import Image from "next/image"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Lock, Mail, KeyRound, User, ScanFace, Copy, AlertTriangle } from "lucide-react"
// import { useRouter } from "next/navigation"
// import { useToken } from "../context/token-context" // Corrected the path to context

// type AuthMode = "login" | "register";
// type AuthStep = "credentials" | "mfa" | "faceId";

// export default function LoginPage() {
//   const router = useRouter()
//   const { setToken } = useToken()
//   const [mode, setMode] = useState<AuthMode>("login")
//   const [step, setStep] = useState<AuthStep>("credentials")
//   const [email, setEmail] = useState("")
//   const [password, setPassword] = useState("")
//   const [sessionToken, setSessionToken] = useState("")
//   const [loading, setLoading] = useState(false)
//   const [authMessage, setAuthMessage] = useState("")
//   const [error, setError] = useState("")

//   useEffect(() => {
//     if (step === "mfa") {
//       const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
//       let result = '';
//       for (let i = 0; i < 4; i++) {
//         result += chars.charAt(Math.floor(Math.random() * chars.length));
//       }
//       setSessionToken(result);
//     }
//   }, [step]);

//   const handleCredentialsSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setError("")
//     setLoading(true)
//     setAuthMessage(mode === "login" ? "Authenticating..." : "Registering...")
//     await new Promise((resolve) => setTimeout(resolve, 1500))

//     if (mode === "login") {
//       if (email === "testUserFirst@gmail.com" && password === "testUserFirst") {
//         setStep("mfa")
//       } else {
//         setError("Invalid email or password. Please try again.")
//       }
//     } else {
//       setStep("mfa")
//     }
//     setLoading(false)
//     setAuthMessage("")
//   }

//   const handleProceedToDashboard = () => {
//     setToken(sessionToken);
//     router.push("/dashboard");
//   }

//   const handleCopyToClipboard = () => {
//     navigator.clipboard.writeText(sessionToken);
//     setAuthMessage("Token Copied!");
//     setTimeout(() => setAuthMessage(""), 2000);
//   }

//   const handleFaceId = async () => {
//     setToken(null);
//     router.push("/dashboard");
//   }

//   const resetForm = () => {
//     setStep("credentials");
//     setAuthMessage("");
//     setError("");
//     setEmail("");
//     setPassword("");
//     setSessionToken("");
//   }

//   const toggleMode = () => {
//     setMode(mode === "login" ? "register" : "login");
//     resetForm();
//   }

//   const getTitle = () => {
//     if (step === "faceId") return "Face ID Authentication"
//     if (step === "mfa") return "Session Token"
//     return mode === "login" ? "Officer Login" : "Officer Registration"
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-background p-4">
//       <div className="w-full max-w-md">
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center w-32 h-32 rounded-3xl mb-2 p-3">
//             <Image src="/newlogo.png" alt="ProbeAI Logo" width={180} height={180} className="object-contain" />
//           </div>
//           <h1 className="text-3xl font-bold text-balance mb-2 -mt-4">ProbeAI</h1>
//           <p className="text-muted-foreground text-balance">Secure Forensic Investigation Platform</p>
//         </div>

//         <Card className="border-border/50">
//           <CardHeader>
//             <CardTitle className="flex items-center gap-2">
//               {step === 'credentials' && (mode === 'login' ? <Lock className="w-5 h-5" /> : <User className="w-5 h-5" />)}
//               {step === 'mfa' && <KeyRound className="w-5 h-5" />}
//               {step === 'faceId' && <ScanFace className="w-5 h-5" />}
//               {getTitle()}
//             </CardTitle>
//             <CardDescription>
//               {step === 'mfa' ? "Copy this single-use token. It is required for critical operations." : "Enter your credentials to access the system"}
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             {step === "credentials" && (
//               <form onSubmit={handleCredentialsSubmit} className="space-y-4">
//                 {/* --- FORM CONTENT RESTORED HERE --- */}
//                 {mode === "register" && (
//                   <div className="space-y-2">
//                     <Label htmlFor="name">Full Name</Label>
//                     <Input id="name" placeholder="Det. Jane Smith" required />
//                   </div>
//                 )}
//                 <div className="space-y-2">
//                   <Label htmlFor="email">Email Address</Label>
//                   <div className="relative">
//                     <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//                     <Input id="email" type="email" placeholder="testUserFirst@gmail.com" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-10" required />
//                   </div>
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="password">Password</Label>
//                   <div className="relative">
//                     <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//                     <Input id="password" type="password" placeholder="testUserFirst" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-10" required />
//                   </div>
//                 </div>

//                 {error && <p className="text-sm text-destructive text-center">{error}</p>}
                
//                 <Button type="submit" className="w-full" disabled={loading}>
//                   {loading ? authMessage : (mode === "login" ? "Continue to Token" : "Register")}
//                 </Button>
//                 <div className="relative">
//                   <div className="absolute inset-0 flex items-center">
//                     <span className="w-full border-t border-border/50" />
//                   </div>
//                   <div className="relative flex justify-center text-xs uppercase">
//                     <span className="bg-card px-2 text-muted-foreground">Or</span>
//                   </div>
//                 </div>
//                 <Button type="button" variant="outline" className="w-full" onClick={handleFaceId} disabled={loading}>
//                   <ScanFace className="w-4 h-4 mr-2" />
//                   Authenticate with Face ID
//                 </Button>
//                 {/* --- END OF RESTORED CONTENT --- */}
//               </form>
//             )}

//             {step === "mfa" && (
//               <div className="space-y-4">
//                 <div className="p-4 rounded-lg bg-muted border border-border/50 text-center">
//                   <Label>Your Session Token</Label>
//                   <p className="text-3xl font-mono tracking-widest my-2">{sessionToken}</p>
//                 </div>
//                 <div className="flex items-start gap-3 p-3 rounded-lg bg-destructive/5 border border-destructive/20">
//                   <AlertTriangle className="w-5 h-5 text-destructive mt-1"/>
//                   <p className="text-xs text-muted-foreground">
//                     For security, this token will not be shown again. Copy it now as it will be needed for importing files and other operations.
//                   </p>
//                 </div>
//                 <div className="flex gap-2">
//                   <Button variant="outline" className="flex-1" onClick={handleCopyToClipboard}>
//                     <Copy className="w-4 h-4 mr-2" />
//                     {authMessage ? authMessage : "Copy Token"}
//                   </Button>
//                   <Button className="flex-1" onClick={handleProceedToDashboard}>
//                     Proceed to Dashboard
//                   </Button>
//                 </div>
//               </div>
//             )}
            
//             {step === "faceId" && (
//               <div className="flex flex-col items-center justify-center space-y-4 p-8">
//                 <ScanFace className="w-24 h-24 text-primary animate-pulse" />
//                 <p className="text-lg font-medium text-muted-foreground">{authMessage}</p>
//               </div>
//             )}
//           </CardContent>
//         </Card>
        
//         <div className="mt-4 text-center text-sm">
//           <Button variant="link" onClick={toggleMode} className="text-muted-foreground">
//             {mode === 'login' ? "Don't have an account? Register" : "Already have an account? Login"}
//           </Button>
//         </div>
//       </div>
//     </div>
//   )
// }

"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Lock, Mail, KeyRound, User, ScanFace, Copy, AlertTriangle } from "lucide-react"
import { useRouter } from "next/navigation"
import { useToken } from "../context/token-context"

type AuthMode = "login" | "register";
type AuthStep = "credentials" | "faceId" | "token";

export default function LoginPage() {
  const router = useRouter()
  const { setToken } = useToken()
  const [mode, setMode] = useState<AuthMode>("login")
  const [step, setStep] = useState<AuthStep>("credentials")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [sessionToken, setSessionToken] = useState("")
  const [loading, setLoading] = useState(false)
  const [authMessage, setAuthMessage] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    if (step === "token") {
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
      let result = '';
      for (let i = 0; i < 4; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      setSessionToken(result);
    }
  }, [step]);

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    setAuthMessage("Authenticating...")
    await new Promise((resolve) => setTimeout(resolve, 1500))

    if (mode === "login") {
      if (email === "testUserFirst@gmail.com" && password === "testUserFirst") {
        setStep("faceId") // <-- CHANGE 1: Go to Face ID step next
      } else {
        setError("Invalid email or password. Please try again.")
      }
    } else {
      setStep("faceId") // Also go to Face ID on register
    }
    setLoading(false)
    setAuthMessage("")
  }

  const handleProceedToDashboard = () => {
    setToken(sessionToken);
    router.push("/dashboard");
  }

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(sessionToken);
    setAuthMessage("Token Copied!");
    setTimeout(() => setAuthMessage(""), 2000);
  }

  const resetForm = () => {
    setStep("credentials");
    setAuthMessage("");
    setError("");
    setEmail("");
    setPassword("");
    setSessionToken("");
  }

  const toggleMode = () => {
    setMode(mode === "login" ? "register" : "login");
    resetForm();
  }

  const getTitle = () => {
    if (step === "faceId") return "Face ID Authentication"
    if (step === "token") return "Session Token"
    return mode === "login" ? "Officer Login" : "Officer Registration"
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-32 h-32 rounded-3xl mb-2 p-3">
            <Image src="/newlogo.png" alt="ProbeAI Logo" width={180} height={180} className="object-contain" />
          </div>
          <h1 className="text-3xl font-bold text-balance mb-2 -mt-4">ProbeAI</h1>
          <p className="text-muted-foreground text-balance">This is a UI prototype with no functioning backend.</p>
        </div>

        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {step === 'credentials' && (mode === 'login' ? <Lock className="w-5 h-5" /> : <User className="w-5 h-5" />)}
              {step === 'token' && <KeyRound className="w-5 h-5" />}
              {step === 'faceId' && <ScanFace className="w-5 h-5" />}
              {getTitle()}
            </CardTitle>
            <CardDescription>
              {step === 'credentials' && "Enter your credentials to access the system"}
              {step === 'faceId' && "Simulating Face ID verification for secure access."}
              {step === 'token' && "Copy this single-use token. It is required for critical operations."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {step === "credentials" && (
              <form onSubmit={handleCredentialsSubmit} className="space-y-4">
                {mode === "register" && (
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="Det. Jane Smith" required />
                  </div>
                )}
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address (testUserFirst@gmail.com)</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input id="email" type="email" placeholder="Enter email address" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-10" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password (testUserFirst)</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input id="password" type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-10" required />
                  </div>
                </div>

                {error && <p className="text-sm text-destructive text-center">{error}</p>}
                
                {/* CHANGE 2: Button text updated, separate Face ID button removed */}
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? authMessage : "Continue to Authenticate with Face ID"}
                </Button>
              </form>
            )}

            {step === "faceId" && (
              <div className="flex flex-col items-center justify-center space-y-6 p-4 text-center">
                <ScanFace className="w-24 h-24 text-primary" />
                <p className="text-lg font-medium text-muted-foreground">Face ID Verified</p>
                {/* CHANGE 3: New button to proceed to token step */}
                <Button className="w-full" onClick={() => setStep('token')}> 
                  Continue to Token
                </Button>
              </div>
            )}

            {step === "token" && (
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-muted border border-border/50 text-center">
                    <Label>Your Session Token</Label>
                    <p className="text-3xl font-mono tracking-widest my-2">{sessionToken}</p>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-destructive/5 border border-destructive/20">
                    <AlertTriangle className="w-5 h-5 text-destructive mt-1"/>
                    <p className="text-xs text-muted-foreground">
                        For security, this token will not be shown again. Copy it now.
                    </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1" onClick={handleCopyToClipboard}>
                    <Copy className="w-4 h-4 mr-2" />
                    {authMessage ? authMessage : "Copy Token"}
                  </Button>
                  <Button className="flex-1" onClick={handleProceedToDashboard}>
                    Proceed to Dashboard
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
        
        <div className="mt-4 text-center text-sm">
          <Button variant="link" onClick={toggleMode} className="text-muted-foreground">
            {mode === 'login' ? "Don't have an account? Register" : "Already have an account? Login"}
          </Button>
        </div>
      </div>
    </div>
  )
}