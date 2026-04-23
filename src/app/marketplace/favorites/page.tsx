'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Heart, ArrowLeft, Star, MapPin } from 'lucide-react';
import { Toaster } from 'sonner';

const FAVORITES = [
{ id: 'l1', name: 'Kilimanjaro Safari Lodge', city: 'Arusha, Tanzania', type: 'Lodge', rating: 4.8, price: 'KES 15,000', image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e98cccdb-1766856337806.png", alt: 'Luxury safari lodge with thatched roof surrounded by African savanna' },
{ id: 'l3', name: 'Mombasa Beach Resort', city: 'Mombasa, Kenya', type: 'Resort', rating: 4.9, price: 'KES 22,000', image: "https://images.unsplash.com/reserve/8T8J12VQxyqCiQFGa2ct_bahamas-atlantis.jpg", alt: 'Beachfront resort with white sand beach and turquoise ocean water' }];


export default function FavoritesPage() {
  const [favorites, setFavorites] = useState(FAVORITES);

  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans">
      <Toaster position="bottom-right" richColors />
      <nav className="bg-white border-b border-[#eee] sticky top-0 z-50">
        <div className="max-w-screen-xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/marketplace" className="flex items-center gap-2 text-sm font-semibold text-[#555] hover:text-[#111] transition-colors">
            <ArrowLeft size={15} /> Back to Marketplace
          </Link>
          <img src="/assets/images/logo-black-1776758717895.png" alt="NyumbaZatu" className="h-7 w-auto" />
          <div />
        </div>
      </nav>
      <div className="max-w-screen-xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#111]">Saved Properties</h1>
          <p className="text-sm text-[#888] mt-1">{favorites?.length} saved properties</p>
        </div>

        {favorites?.length === 0 ?
        <div className="text-center py-20">
            <Heart size={40} className="text-[#ddd] mx-auto mb-4" />
            <div className="text-base font-bold text-[#333] mb-2">No saved properties yet</div>
            <p className="text-sm text-[#888] mb-6">Browse the marketplace and save properties you love</p>
            <Link href="/marketplace" className="bg-[#111] text-white text-sm font-semibold px-6 py-3 rounded-xl hover:bg-[#333] transition-colors">
              Browse Properties
            </Link>
          </div> :

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites?.map((listing) =>
          <div key={listing?.id} className="bg-white border border-[#eee] rounded-2xl overflow-hidden hover:border-[#ddd] hover:shadow-card-hover transition-all">
                <div className="relative">
                  <img src={listing?.image} alt={listing?.alt} className="w-full h-48 object-cover" />
                  <button
                onClick={() => setFavorites((prev) => prev?.filter((f) => f?.id !== listing?.id))}
                className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-card">

                    <Heart size={14} className="fill-[#111] text-[#111]" />
                  </button>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-bold text-[#111]">{listing?.name}</div>
                      <div className="flex items-center gap-1 text-xs text-[#888] mt-0.5">
                        <MapPin size={11} /> {listing?.city}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <Star size={12} className="fill-[#333] text-[#333]" />
                      <span className="text-xs font-bold text-[#111]">{listing?.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#f5f5f5]">
                    <span className="text-base font-bold text-[#111]">{listing?.price}<span className="text-xs text-[#888] font-normal">/night</span></span>
                    <Link href={`/marketplace/${listing?.id}`} className="text-xs font-semibold bg-[#111] text-white px-3.5 py-2 rounded-xl hover:bg-[#333] transition-colors">
                      View
                    </Link>
                  </div>
                </div>
              </div>
          )}
          </div>
        }
      </div>
    </div>);

}