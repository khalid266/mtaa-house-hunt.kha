'use client'
import { useState, useEffect } from 'react'
import { X, Phone, Loader2, CheckCircle2, XCircle } from 'lucide-react'
import { useAuth } from '@clerk/nextjs'
import toast from 'react-hot-toast'
import type { PaymentPurpose } from '@/types'

interface Props {
  listingId?: string
  purpose: PaymentPurpose
  amountKes: number
  onSuccess: () => void
  onClose: () => void
}

type Stage = 'form' | 'waiting' | 'success' | 'failed'

export function MpesaPaymentModal({ listingId, purpose, amountKes, onSuccess, onClose }: Props) {
  const { getToken } = useAuth()
  const [phone, setPhone] = useState('')
  const [stage, setStage] = useState<Stage>('form')
  const [paymentId, setPaymentId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [pollCount, setPollCount] = useState(0)

  // Poll for payment status
  useEffect(() => {
    if (stage !== 'waiting' || !paymentId) return
    if (pollCount > 20) { setStage('failed'); setError('Payment timed out. Try again.'); return }

    const timer = setTimeout(async () => {
      try {
        const token = await getToken()
        const res = await fetch(`/api/payments?paymentId=${paymentId}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        const data = await res.json()
        if (data.data?.status === 'COMPLETED') {
          setStage('success')
          setTimeout(onSuccess, 1500)
        } else if (data.data?.status === 'FAILED' || data.data?.status === 'CANCELLED') {
          setStage('failed')
          setError(data.data.failureReason || 'Payment failed. Try again.')
        } else {
          setPollCount(c => c + 1)
        }
      } catch {
        setPollCount(c => c + 1)
      }
    }, 3000)

    return () => clearTimeout(timer)
  }, [stage, paymentId, pollCount, getToken, onSuccess])

  const handleSubmit = async () => {
    if (!phone || phone.length < 10) { setError('Enter a valid Kenyan phone number'); return }
    setError('')
    setStage('waiting')

    try {
      const token = await getToken()
      const res = await fetch('/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ phoneNumber: phone, purpose, listingId }),
      })
      const data = await res.json()

      if (!data.success) {
        setStage('form')
        setError(data.error || 'Failed to initiate payment')
        return
      }

      setPaymentId(data.data.paymentId)
      toast.success('Check your phone for M-Pesa prompt!')
    } catch {
      setStage('form')
      setError('Network error. Check your connection.')
    }
  }

  return (
    <div className="fixed inset-0 z-modal flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-sm mx-auto p-6 shadow-2xl animate-slide-in-bottom sm:animate-fade-in-up">
        
        {/* Close */}
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
          <X size={16} />
        </button>

        {stage === 'form' && (
          <>
            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">💳</span>
              </div>
              <h2 className="text-xl font-extrabold text-gray-900">Lipa KES {amountKes}</h2>
              <p className="text-sm text-gray-500 mt-1">
                {purpose === 'TENANT_ACCESS' ? 'Kuona nambari ya landlord (siku 7)' :
                 purpose === 'LISTING_FEE' ? 'Kuweka listing yako' : 'Malipo ya huduma'}
              </p>
            </div>
            <div className="mb-4">
              <label className="text-sm font-semibold text-gray-700 mb-2 block">
                Nambari ya M-Pesa
              </label>
              <div className="relative">
                <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="0712 345 678"
                  className="input-base pl-9"
                  inputMode="tel"
                />
              </div>
              {error && <p className="text-red-500 text-xs mt-1.5">{error}</p>}
            </div>
            <button onClick={handleSubmit} className="btn-primary w-full py-4 text-base">
              💳 Lipa KES {amountKes} sasa
            </button>
            <p className="text-center text-xs text-gray-400 mt-3">
              Salama kupitia Safaricom M-Pesa 🔒
            </p>
          </>
        )}

        {stage === 'waiting' && (
          <div className="text-center py-8">
            <Loader2 size={48} className="animate-spin text-primary-500 mx-auto mb-4" />
            <h2 className="text-lg font-bold text-gray-900 mb-2">Subiri kidogo...</h2>
            <p className="text-gray-500 text-sm">
              Tumekutumia prompt ya M-Pesa. Ingiza PIN yako kukamilisha malipo ya KES {amountKes}.
            </p>
            <div className="mt-4 bg-green-50 rounded-2xl p-3">
              <p className="text-xs text-green-700">📱 Angalia simu yako kwa popup ya M-Pesa</p>
            </div>
          </div>
        )}

        {stage === 'success' && (
          <div className="text-center py-8">
            <CheckCircle2 size={56} className="text-green-500 mx-auto mb-4" />
            <h2 className="text-xl font-extrabold text-green-700 mb-2">Malipo Yamefanikiwa! ✅</h2>
            <p className="text-gray-500 text-sm">Unaweza sasa kuwasiliana na landlord moja kwa moja.</p>
          </div>
        )}

        {stage === 'failed' && (
          <div className="text-center py-6">
            <XCircle size={48} className="text-red-500 mx-auto mb-4" />
            <h2 className="text-lg font-bold text-red-700 mb-2">Malipo Yameshindwa</h2>
            <p className="text-gray-500 text-sm mb-4">{error}</p>
            <button onClick={() => { setStage('form'); setError(''); setPollCount(0) }}
              className="btn-primary w-full">
              Jaribu Tena
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
