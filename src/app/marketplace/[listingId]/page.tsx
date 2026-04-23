'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Star, MapPin, Heart, Shield } from 'lucide-react';
import { Toaster, toast } from 'sonner';

const LISTING = {
  id: 'l1',
  name: 'Kilimanjaro Safari Lodge',
  city: 'Arusha, Tanzania',
  type: 'Lodge',
  rating: 4.8,
  reviews: 124,
  price: 'KES 15,000',
  priceUnit: '/night',
  description: 'Nestled at the foot of Mount Kilimanjaro, this luxury safari lodge offers an unparalleled wildlife experience. Wake up to breathtaking views of Africa\'s highest peak and enjoy guided game drives through the surrounding national park.',
  amenities: ['Free WiFi', 'Parking', 'Restaurant', 'Pool', 'Spa', 'Game Drives', 'Airport Transfer', 'Room Service'],
  images: [
  { src: "https://img.rocket.new/generatedImages/rocket_gen_img_1e98cccdb-1766856337806.png", alt: 'Luxury safari lodge exterior with thatched roof and African savanna backdrop' },
  { src: "https://images.unsplash.com/photo-1667987566780-3b31fa5485c8", alt: 'Infinity pool overlooking the African plains at sunset' }]

};

interface Props {params: {listingId: string;};}

export default function ListingDetailsPage({ params }: Props) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans">
      <Toaster position="bottom-right" richColors />

      {/* Navbar */}
      <nav className="bg-white border-b border-[#eee] sticky top-0 z-50">
        <div className="max-w-screen-xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/marketplace" className="flex items-center gap-2 text-sm font-semibold text-[#555] hover:text-[#111] transition-colors">
            <ArrowLeft size={15} /> Back to Marketplace
          </Link>
          <Link href="/" className="flex items-center gap-2.5">
            <img src="/assets/images/logo-black-1776758717895.png" alt="NyumbaZatu" className="h-7 w-auto" />
          </Link>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="flex items-center gap-2 text-xs font-semibold text-[#555] hover:text-[#111] transition-colors">

            <Heart size={15} className={isFavorite ? 'fill-[#111] text-[#111]' : ''} />
            {isFavorite ? 'Saved' : 'Save'}
          </button>
        </div>
      </nav>

      <div className="max-w-screen-xl mx-auto px-6 py-8">
        {/* Hero image */}
        <div className="rounded-2xl overflow-hidden mb-8 h-80 lg:h-96">
          <img src={LISTING.images[0].src} alt={LISTING.images[0].alt} className="w-full h-full object-cover" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-[#111]">{LISTING.name}</h1>
                  <div className="flex items-center gap-2 mt-1">
                    <MapPin size={13} className="text-[#888]" />
                    <span className="text-sm text-[#888]">{LISTING.city}</span>
                    <span className="text-xs font-semibold bg-[#f5f5f5] text-[#555] px-2 py-0.5 rounded-full">{LISTING.type}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <Star size={16} className="fill-[#111] text-[#111]" />
                  <span className="text-base font-bold text-[#111]">{LISTING.rating}</span>
                  <span className="text-sm text-[#888]">({LISTING.reviews} reviews)</span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#f5f5f5] pt-6">
              <h2 className="text-base font-bold text-[#111] mb-3">About this property</h2>
              <p className="text-sm text-[#555] leading-relaxed">{LISTING.description}</p>
            </div>

            <div className="border-t border-[#f5f5f5] pt-6">
              <h2 className="text-base font-bold text-[#111] mb-4">Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {LISTING.amenities.map((a) =>
                <div key={a} className="flex items-center gap-2 text-sm text-[#555]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#333]" />
                    {a}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Booking card */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-[#eee] rounded-2xl p-6 sticky top-24 shadow-card">
              <div className="flex items-baseline gap-1 mb-5">
                <span className="text-2xl font-bold text-[#111]">{LISTING.price}</span>
                <span className="text-sm text-[#888]">{LISTING.priceUnit}</span>
              </div>

              <div className="space-y-3 mb-5">
                <div>
                  <label className="block text-xs font-semibold text-[#555] mb-1.5">Check-in</label>
                  <input type="date" className="w-full px-3.5 py-2.5 bg-[#fafafa] border border-[#eee] rounded-xl text-sm text-[#111] focus:outline-none focus:border-[#333] transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#555] mb-1.5">Check-out</label>
                  <input type="date" className="w-full px-3.5 py-2.5 bg-[#fafafa] border border-[#eee] rounded-xl text-sm text-[#111] focus:outline-none focus:border-[#333] transition-colors" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#555] mb-1.5">Guests</label>
                  <select className="w-full px-3.5 py-2.5 bg-[#fafafa] border border-[#eee] rounded-xl text-sm text-[#111] focus:outline-none focus:border-[#333] transition-colors">
                    <option>1 guest</option>
                    <option>2 guests</option>
                    <option>3 guests</option>
                    <option>4+ guests</option>
                  </select>
                </div>
              </div>

              <button
                onClick={() => toast.success('Booking request sent!')}
                className="w-full bg-[#111] text-white font-semibold py-3 rounded-xl hover:bg-[#333] transition-colors">

                Reserve Now
              </button>

              <div className="flex items-center justify-center gap-1.5 mt-3 text-xs text-[#aaa]">
                <Shield size={12} />
                Secure booking · Free cancellation
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);

}