'use client'

import { useState } from 'react'
import { Phone, MessageCircle, Lock, Loader2, CheckCircle2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { getWhatsAppLink, getCallLink, isValidKenyanPhone } from '@/lib/utils'

interface ContactRevealProps {
  listingId: string
  landlordPhone: string
  landlordWhatsApp?: string | null
  hasAccess: boolean
  isSignedIn: boolean
}

export function ContactReveal({
  listingId, landlordPhone, landlordWhatsApp, hasAccess, isSignedIn
}: ContactRevealProps) {
  const router = useRouter()
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [paymentId, setPaymentId] = useState<string | null>(null)
  const [polling, setPolling] = useState(false)
  const [step, setStep] = useState<'idle' | 'enterPhone' | 'waitingPayment' | 'success'>('idle')

  if (hasAccess) {
    return (
      <div>
        <div className="flex items-center gap-2 text-green-600 text-sm font-medium mb-3">
          <CheckCircle2 size={16} />
          <span>Access granted — contact visible for 7 days</span>
        </div>
        <div className="flex flex-col gap-2">
          <a
            href={getCallLink(landlordPhone)}
            className="btn-primary flex items-center justify-center gap-2"
          >
            <Phone size={18} /> Piga Simu: {landlordPhone}
          </a>
          {(landlordWhatsApp || landlordPhone) && (
            <a
              href={getWhatsAppLink(landlordWhatsApp || landlordPhone)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] text-white font-semibold text-sm hover:bg-[#20bd5c] transition-colors"
            >
              <MessageCircle size={18} /> WhatsApp Landlord
            </a>
          )}
        </div>
      </div>
    )
  }

  const handlePayNow = () => {
    if (!isSignedIn) {
      toast.error('Please sign in first')
      router.push('/sign-in')
      return
    }
    setStep('enterPhone')
  }

  const handleInitiatePayment = async () => {
    if (!isValidKenyanPhone(phone)) {
      toast.error('Weka nambari sahihi ya M-Pesa (e.g. 0712345678)')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phoneNumber: phone,
          purpose: 'TENANT_ACCESS',
          listingId,
        }),
      })
      const data = await res.json()

      if (!data.success) {
        toast.error(data.error || 'Payment failed. Try again.')
        return
      }

      setPaymentId(data.data.paymentId)
      setStep('waitingPayment')
      startPolling(data.data.paymentId)
      toast.success(data.message || 'Check your phone for the M-Pesa prompt!')
    } catch {
      toast.error('Network error. Check your connection.')
    } finally {
      setLoading(false)
    }
  }

  const startPolling = (pid: string) => {
    setPolling(true)
    let attempts = 0
    const maxAttempts = 24 // 2 minutes

    const interval = setInterval(async () => {
      attempts++
      try {
        const res = await fetch(`/api/payments?paymentId=${pid}`)
        const data = await res.json()

        if (data.success && data.data.status === 'COMPLETED') {
          clearInterval(interval)
          setPolling(false)
          setStep('success')
          toast.success('Malipo yamefanikiwa! 🎉')
          setTimeout(() => router.refresh(), 1000)
        } else if (
          data.data?.status === 'FAILED' ||
          data.data?.status === 'CANCELLED' ||
          attempts >= maxAttempts
        ) {
          clearInterval(interval)
          setPolling(false)
          if (data.data?.status === 'CANCELLED') {
            toast.error('Ulighairi malipo. Jaribu tena ukitaka.')
          } else if (attempts >= maxAttempts) {
            toast.error('Payment timed out. Check your M-Pesa messages.')
          } else {
            toast.error(data.data?.failureReason || 'Payment failed.')
          }
          setStep('enterPhone')
        }
      } catch { /* continue polling */ }
    }, 5000) // poll every 5 seconds
  }

  // ── Idle state - locked ────────────────────────────────────────────────
  if (step === 'idle') {
    return (
      <div className="rounded-2xl border-2 border-dashed border-gray-200 p-5 text-center">
        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3">
          <Lock size={20} className="text-gray-400" />
        </div>
        <h3 className="font-bold text-gray-800 mb-1">Contact Hidden</h3>
        <p className="text-sm text-gray-500 mb-4">
          Lipa <span className="font-bold text-primary-600">KES 10</span> kupitia M-Pesa kuona nambari ya landlord.
          <br />
          <span className="text-xs text-gray-400">Access valid for 7 days.</span>
        </p>
        <button onClick={handlePayNow} className="btn-primary w-full">
          Lipa KES 10 Kuona Mawasiliano
        </button>
        <p className="text-xs text-gray-400 mt-3">🔒 Secure M-Pesa payment · No broker commission</p>
      </div>
    )
  }

  // ── Enter phone ────────────────────────────────────────────────────────
  if (step === 'enterPhone') {
    return (
      <div className="bg-gray-50 rounded-2xl p-4">
        <h3 className="font-bold text-gray-800 mb-1">Weka Nambari ya M-Pesa</h3>
        <p className="text-sm text-gray-500 mb-4">
          Utapata prompt ya kulipa <span className="font-bold text-primary-600">KES 10</span> kwenye simu yako.
        </p>
        <input
          type="tel"
          value={phone}
          onChange={e => setPhone(e.target.value)}
          placeholder="e.g. 0712 345 678"
          className="input-base mb-3"
          maxLength={15}
          inputMode="tel"
        />
        <button
          onClick={handleInitiatePayment}
          disabled={loading || phone.length < 10}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          {loading ? <><Loader2 size={18} className="animate-spin" /> Inasubiri...</> : 'Tuma KES 10 kwa M-Pesa'}
        </button>
        <button onClick={() => setStep('idle')} className="btn-ghost w-full text-sm mt-2">
          Ghairi
        </button>
      </div>
    )
  }

  // ── Waiting for payment ────────────────────────────────────────────────
  if (step === 'waitingPayment') {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-5 text-center">
        <Loader2 size={32} className="animate-spin text-yellow-500 mx-auto mb-3" />
        <h3 className="font-bold text-gray-800 mb-1">Ingiza PIN yako ya M-Pesa</h3>
        <p className="text-sm text-gray-600">
          Angalia simu yako kwa prompt ya KES 10. Ingiza PIN yako kukamilisha malipo.
        </p>
        <p className="text-xs text-gray-400 mt-3">
          Inangoja malipo yako... {polling && '⏳'}
        </p>
      </div>
    )
  }

  // ── Success ────────────────────────────────────────────────────────────
  if (step === 'success') {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-5 text-center">
        <CheckCircle2 size={40} className="text-green-500 mx-auto mb-3" />
        <h3 className="font-bold text-green-800 mb-1">Malipo Yamefanikiwa! 🎉</h3>
        <p className="text-sm text-green-600">Ukurasa unasasishwa...</p>
      </div>
    )
  }

  return null
}
