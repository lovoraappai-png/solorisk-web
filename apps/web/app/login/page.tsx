'use client'

import React, { useState, useEffect, Suspense } from 'react'
import { motion } from 'motion/react'
import { FcGoogle } from 'react-icons/fc'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { X } from 'lucide-react'

function LoginContent() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const searchParams = useSearchParams()
  const supabase = createClient()

  useEffect(() => {
    const urlError = searchParams.get('error')
    if (urlError) setError(urlError)
    const urlMsg = searchParams.get('message')
    if (urlMsg) setMessage(urlMsg)
  }, [searchParams])

  const handleGoogleLogin = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const next = searchParams.get('next') ?? '/profile'
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
        },
      })
      if (error) throw error
    } catch (err: any) {
      setError(err.message || 'An error occurred during Google login')
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent -z-10" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-lg"
      >
        <div className="bg-background border border-border/40 rounded-[2.5rem] shadow-2xl p-8 md:p-12 relative overflow-hidden">
          <Link
            href="/"
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-secondary/20 transition-colors text-muted-foreground hover:text-foreground z-10"
          >
            <X className="size-6" />
          </Link>

          <div className="text-center mb-10">
            <Link href="/" className="inline-block text-2xl font-black tracking-tighter mb-4">
              SOLO RISK
            </Link>
            <h1 className="text-3xl font-black tracking-tighter uppercase mb-2">Welcome Back</h1>
            <p className="text-muted-foreground font-medium">Elevate your digital presence.</p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-[10px] font-black uppercase tracking-widest text-center"
            >
              {error}
            </motion.div>
          )}

          {message && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-widest text-center"
            >
              {message}
            </motion.div>
          )}

          <Button
            onClick={handleGoogleLogin}
            variant="outline"
            className="w-full h-14 rounded-xl border-border/40 font-bold gap-3 flex items-center justify-center hover:bg-secondary/10 transition-all active:scale-[0.98] focus:ring-2 focus:ring-primary/20"
            disabled={isLoading}
          >
            {isLoading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                className="size-4 border-b-2 border-foreground rounded-full"
              />
            ) : (
              <>
                <FcGoogle className="size-5" />
                <span className="text-sm">Continue with Google</span>
              </>
            )}
          </Button>

          <p className="mt-10 text-center text-xs font-medium text-muted-foreground">
            By continuing, you agree to Solo Risk&apos;s{' '}
            <Link href="#" className="text-foreground hover:underline">
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link href="#" className="text-foreground hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </motion.div>
    </main>
  )
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="size-8 border-b-2 border-primary rounded-full animate-spin" />
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  )
}
