'use client'
import { useState } from 'react'
import Image from 'next/image'
import { MapPin, Phone, MessageCircle, Heart, Share2, Flag, Bed, Bath, Car, Shield, Droplets } from 'lucide-react'
import { formatKesLong, getWhatsAppLink, getCallLink, PROPERTY_TYPE_LABELS, PROPERTY_TYPE_ICONS } from '@/lib/utils'
import { MpesaPaymentModal } from '@/components/shared/MpesaPaymentModal'
import toast from 'react-hot-toast'

interface Props { listing: any }

export function ListingDetailView({ listing }: Props) {
  const [activeImg, setActiveImg] = useState(0)
  const [showPayment, setShowPayment] = useState(false)
  const [hasAccess, setHasAccess] = useState(listing.hasAccess ?? false)

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: listing.title, url: window.location.href })
    } else {
      await navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied!')
    }
  }

  const amenities = [
    { label: 'Parking', icon: Car, has: listing.hasParking },
    { label: 'Security', icon: Shield, has: listing.hasSecurity },
    { label: 'Water Tank', icon: Droplets, has: listing.hasWaterTank },
    { label: 'Near Matatu', icon: MapPin, has: listing.isNearMatatu },
  ].filter(a => a.has)

  return (
    <main className="min-h-screen bg-gray-50 pb-32">
      {/* Image Gallery */}
      <div className="bg-black relative aspect-[4/3] max-h-72 overflow-hidden">
        {listing.images?.[activeImg] ? (
          <Image src={listing.images[activeImg].url} alt={listing.title} fill className="object-cover" priority />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center text-5xl">🏠</div>
        )}
        <button onClick={handleShare} className="absolute top-3 right-3 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center">
          <Share2 size={16} className="text-gray-700" />
        </button>
        {listing.images?.length > 1 && (
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
            {listing.images.map((_: any, i: number) => (
              <button key={i} onClick={() => setActiveImg(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === activeImg ? 'bg-white scale-125' : 'bg-white/50'}`} />
            ))}
          </div>
        )}
      </div>

      {/* Thumbnail strip */}
      {listing.images?.length > 1 && (
        <div className="flex gap-2 overflow-x-auto scrollbar-hide px-4 py-2 bg-white border-b border-gray-100">
          {listing.images.map((img: any, i: number) => (
            <button key={i} onClick={() => setActiveImg(i)}
              className={`flex-none w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${i === activeImg ? 'border-primary-500' : 'border-transparent'}`}>
              <Image src={img.url} alt="" width={64} height={48} className="object-cover w-full h-full" />
            </button>
          ))}
        </div>
      )}

      <div className="container mx-auto px-4 py-4 max-w-2xl space-y-4">
        {/* Title & Price */}
        <div className="card-base p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">{PROPERTY_TYPE_ICONS[listing.propertyType]}</span>
            <span className="text-xs font-medium text-gray-500">{PROPERTY_TYPE_LABELS[listing.propertyType]}</span>
            {listing.isFeatured && <span className="badge-gold ml-auto">⭐ Featured</span>}
          </div>
          <h1 className="text-xl font-extrabold text-gray-900 mb-1">{listing.title}</h1>
          <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-3">
            <MapPin size={14} />
            <span>{listing.estate}, {listing.town}, {listing.county}</span>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-3xl font-extrabold text-primary-600">{formatKesLong(listing.rentAmount)}</p>
              <p className="text-xs text-gray-400">per month</p>
            </div>
            {listing.deposit && (
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-700">{formatKesLong(listing.deposit)}</p>
                <p className="text-xs text-gray-400">deposit</p>
              </div>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="card-base p-4">
          <h2 className="font-bold text-gray-900 mb-3">Maelezo ya Nyumba</h2>
          <div className="grid grid-cols-2 gap-3 mb-4">
            {listing.bedrooms > 0 && (
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-3">
                <Bed size={18} className="text-primary-500" />
                <div>
                  <p className="text-xs text-gray-500">Vyumba</p>
                  <p className="font-bold text-gray-900 text-sm">{listing.bedrooms}</p>
                </div>
              </div>
            )}
            <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-3">
              <Bath size={18} className="text-primary-500" />
              <div>
                <p className="text-xs text-gray-500">Bafu</p>
                <p className="font-bold text-gray-900 text-sm">{listing.bathrooms}</p>
              </div>
            </div>
            {listing.waterIncluded && (
              <div className="flex items-center gap-2 bg-blue-50 rounded-xl p-3">
                <Droplets size={18} className="text-blue-500" />
                <p className="text-sm font-medium text-blue-700">Maji Included</p>
              </div>
            )}
            {listing.electricityIncluded && (
              <div className="flex items-center gap-2 bg-yellow-50 rounded-xl p-3">
                <span className="text-lg">⚡</span>
                <p className="text-sm font-medium text-yellow-700">Stima Included</p>
              </div>
            )}
          </div>
          {amenities.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {amenities.map(({ label, icon: Icon }) => (
                <div key={label} className="flex items-center gap-1.5 bg-green-50 text-green-700 text-xs font-medium px-3 py-1.5 rounded-full">
                  <Icon size={12} />
                  {label}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Description */}
        <div className="card-base p-4">
          <h2 className="font-bold text-gray-900 mb-2">Maelezo Zaidi</h2>
          <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">{listing.description}</p>
          {listing.nearbyLandmark && (
            <div className="mt-3 flex items-center gap-2 text-sm text-gray-600 bg-gray-50 rounded-xl p-3">
              <MapPin size={14} className="text-primary-500 flex-none" />
              <span><strong>Landmark:</strong> {listing.nearbyLandmark}</span>
            </div>
          )}
          {listing.directions && (
            <div className="mt-2 bg-gray-50 rounded-xl p-3">
              <p className="text-xs font-semibold text-gray-500 mb-1">Directions</p>
              <p className="text-sm text-gray-600">{listing.directions}</p>
            </div>
          )}
        </div>

        {/* Landlord */}
        <div className="card-base p-4">
          <h2 className="font-bold text-gray-900 mb-3">Mmiliki wa Nyumba</h2>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-xl font-bold text-primary-600">
              {listing.landlord?.name?.[0]?.toUpperCase() || 'L'}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{listing.landlord?.name || listing.landlordName}</p>
              {listing.landlord?.isVerified && <span className="badge-green text-xs">✓ Verified</span>}
            </div>
          </div>

          {hasAccess ? (
            <div className="space-y-2">
              <p className="text-xs text-gray-500 mb-2">Una access ya kuwasiliana:</p>
              <a href={getCallLink(listing.landlordPhone)}
                className="flex items-center justify-center gap-2 btn-primary w-full py-3">
                <Phone size={18} /> Piga Simu: {listing.landlordPhone}
              </a>
              {listing.landlordWhatsApp && (
                <a href={getWhatsAppLink(listing.landlordWhatsApp)} target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition-colors">
                  <MessageCircle size={18} /> WhatsApp
                </a>
              )}
            </div>
          ) : (
            <div className="bg-gray-50 rounded-2xl p-4 text-center">
              <p className="text-2xl mb-2">🔒</p>
              <p className="font-bold text-gray-900 mb-1">Lipa KES 10 kuona Nambari</p>
              <p className="text-xs text-gray-500 mb-4">Lipa kupitia M-Pesa kuona nambari ya simu ya landlord. Access ipo kwa siku 7.</p>
              <button onClick={() => setShowPayment(true)} className="btn-primary w-full py-3">
                💳 Lipa KES 10 via M-Pesa
              </button>
            </div>
          )}
        </div>

        {/* Report */}
        <button className="flex items-center gap-2 text-sm text-red-500 hover:text-red-600 mx-auto">
          <Flag size={14} />
          <span>Report listing (scam / fake)</span>
        </button>
      </div>

      {showPayment && (
        <MpesaPaymentModal
          listingId={listing.id}
          purpose="TENANT_ACCESS"
          amountKes={10}
          onSuccess={() => { setHasAccess(true); setShowPayment(false) }}
          onClose={() => setShowPayment(false)}
        />
      )}
    </main>
  )
}
