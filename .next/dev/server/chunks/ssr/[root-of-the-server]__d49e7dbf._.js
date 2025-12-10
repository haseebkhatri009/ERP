module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/app/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/layout.tsx [app-rsc] (ecmascript)"));
}),
"[project]/app/login/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__, module, exports) => {

// 'use client'
// import { useState } from 'react'
// import { useRouter } from 'next/navigation'
// import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth'
// import { auth } from '@/lib/firebase'
// import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
// import Swal from 'sweetalert2'
// export default function LoginPage() {
//   const router = useRouter()
//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const [isSignUp, setIsSignUp] = useState(false)
//   const [loading, setLoading] = useState(false)
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setLoading(true)
//     try {
//       if (isSignUp) {
//         await createUserWithEmailAndPassword(auth, email, password)
//         await Swal.fire({
//           title: 'Success!',
//           text: 'Account created successfully',
//           icon: 'success',
//           confirmButtonColor: '#000000'
//         })
//       } else {
//         await signInWithEmailAndPassword(auth, email, password)
//         await Swal.fire({
//           title: 'Success!',
//           text: 'Logged in successfully',
//           icon: 'success',
//           confirmButtonColor: '#000000'
//         })
//       }
//       router.push('/')
//     } catch (error: any) {
//       Swal.fire({
//         title: 'Error!',
//         text: error.message || 'Authentication failed',
//         icon: 'error',
//         confirmButtonColor: '#000000'
//       })
//     } finally {
//       setLoading(false)
//     }
//   }
//   return (
//     <div className="flex items-center justify-center min-h-screen bg-background">
//       <Card className="w-full max-w-md">
//         <CardHeader>
//           <CardTitle>{isSignUp ? 'Create Account' : 'Login'}</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <Input
//               type="email"
//               placeholder="Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//             <Input
//               type="password"
//               placeholder="Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//             <Button type="submit" disabled={loading} className="w-full">
//               {loading ? 'Loading...' : isSignUp ? 'Sign Up' : 'Login'}
//             </Button>
//             <button
//               type="button"
//               onClick={() => setIsSignUp(!isSignUp)}
//               className="text-sm text-primary hover:underline w-full text-center"
//             >
//               {isSignUp ? 'Already have an account? Login' : "Don't have an account? Sign Up"}
//             </button>
//           </form>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }
// 'use client'
// import { useState } from 'react'
// import { useRouter } from 'next/navigation'
// import {
//   signInWithEmailAndPassword,
//   createUserWithEmailAndPassword,
//   sendPasswordResetEmail,
// } from 'firebase/auth'
// import { auth } from '@/lib/firebase'
// import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
// import Swal from 'sweetalert2'
// import { Eye, EyeOff, X } from 'lucide-react'
// export default function LoginPage() {
//   const router = useRouter()
//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const [isSignUp, setIsSignUp] = useState(false)
//   const [loading, setLoading] = useState(false)
//   const [showPassword, setShowPassword] = useState(false)
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setLoading(true)
//     try {
//       if (isSignUp) {
//         await createUserWithEmailAndPassword(auth, email, password)
//         await Swal.fire({
//           title: 'Success!',
//           text: 'Account created successfully',
//           icon: 'success',
//           confirmButtonColor: '#000000',
//         })
//       } else {
//         await signInWithEmailAndPassword(auth, email, password)
//         await Swal.fire({
//           title: 'Success!',
//           text: 'Logged in successfully',
//           icon: 'success',
//           confirmButtonColor: '#000000',
//         })
//       }
//       router.push('/')
//     } catch (error: any) {
//       Swal.fire({
//         title: 'Error!',
//         text: error.message || 'Authentication failed',
//         icon: 'error',
//         confirmButtonColor: '#000000',
//       })
//     } finally {
//       setLoading(false)
//     }
//   }
//   const handleForgotPassword = async () => {
//     if (!email) {
//       return Swal.fire({
//         title: 'Oops!',
//         text: 'Please enter your email first',
//         icon: 'warning',
//         confirmButtonColor: '#000000',
//       })
//     }
//     try {
//       await sendPasswordResetEmail(auth, email)
//       Swal.fire({
//         title: 'Email Sent!',
//         text: 'Check your inbox to reset your password',
//         icon: 'success',
//         confirmButtonColor: '#000000',
//       })
//     } catch (error: any) {
//       Swal.fire({
//         title: 'Error!',
//         text: error.message || 'Failed to send reset email',
//         icon: 'error',
//         confirmButtonColor: '#000000',
//       })
//     }
//   }
//   return (
//     <div className="flex items-center justify-center min-h-screen bg-background">
//       <Card className="w-full max-w-md">
//         <CardHeader>
//           <CardTitle>{isSignUp ? 'Create Account' : 'Login'}</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit} className="space-y-4 relative">
//             <Input
//               type="email"
//               placeholder="Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//             <div className="relative">
//               <Input
//                 type={showPassword ? 'text' : 'password'}
//                 placeholder="Password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//               />
//               {/* Eye icon */}
//               <button
//                 type="button"
//                 className="absolute right-10 top-1/2 -translate-y-1/2 text-gray-500"
//                 onClick={() => setShowPassword(!showPassword)}
//               >
//                 {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//               </button>
//               {/* Clear/cut icon */}
//               <button
//                 type="button"
//                 className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
//                 onClick={() => setPassword('')}
//               >
//                 <X size={18} />
//               </button>
//             </div>
//             {!isSignUp && (
//               <div className="text-right">
//                 <button
//                   type="button"
//                   onClick={handleForgotPassword}
//                   className="text-sm text-primary hover:underline"
//                 >
//                   Forgot password?
//                 </button>
//               </div>
//             )}
//             <Button type="submit" disabled={loading} className="w-full">
//               {loading ? (isSignUp ? 'Signing up...' : 'Logging in...') : isSignUp ? 'Sign Up' : 'Login'}
//             </Button>
//             <button
//               type="button"
//               onClick={() => setIsSignUp(!isSignUp)}
//               className="text-sm text-primary hover:underline w-full text-center"
//             >
//               {isSignUp ? 'Already have an account? Login' : "Don't have an account? Sign Up"}
//             </button>
//           </form>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }
}),
"[project]/app/login/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/app/login/page.tsx [app-rsc] (ecmascript)"));
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__d49e7dbf._.js.map