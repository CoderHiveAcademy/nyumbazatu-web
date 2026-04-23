'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, MapPin, Star, Heart, Filter, SlidersHorizontal } from 'lucide-react';
import { Toaster } from 'sonner';

const LISTINGS = [
{ id: 'l1', name: 'Kilimanjaro Safari Lodge', city: 'Arusha, Tanzania', type: 'Lodge', rating: 4.8, reviews: 124, price: 'KES 15,000', priceUnit: '/night', image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e98cccdb-1766856337806.png", alt: 'Luxury safari lodge with thatched roof surrounded by African savanna landscape' },
{ id: 'l2', name: 'Nairobi City Hotel', city: 'Nairobi, Kenya', type: 'Hotel', rating: 4.5, reviews: 89, price: 'KES 8,500', priceUnit: '/night', image: "https://img.rocket.new/generatedImages/rocket_gen_img_120c6cc74-1767778288842.png", alt: 'Modern city hotel with glass facade and rooftop pool in Nairobi skyline' },
{ id: 'l3', name: 'Mombasa Beach Resort', city: 'Mombasa, Kenya', type: 'Resort', rating: 4.9, reviews: 203, price: 'KES 22,000', priceUnit: '/night', image: "https://img.rocket.new/generatedImages/rocket_gen_img_18b86674f-1774962374563.png", alt: 'Beachfront resort with white sand beach and turquoise Indian Ocean water' },
{ id: 'l4', name: 'Serengeti Tented Camp', city: 'Serengeti, Tanzania', type: 'Camp', rating: 4.7, reviews: 67, price: 'KES 35,000', priceUnit: '/night', image: "https://img.rocket.new/generatedImages/rocket_gen_img_1fad7d61b-1772249789689.png", alt: 'Luxury tented camp in the Serengeti with views of the African plains at sunset' },
{ id: 'l5', name: 'Zanzibar Stone Town Boutique', city: 'Zanzibar, Tanzania', type: 'Boutique Hotel', rating: 4.6, reviews: 45, price: 'KES 12,000', priceUnit: '/night', image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e2685715-1776963813383.png", alt: 'Historic boutique hotel in Zanzibar Stone Town with traditional carved wooden doors' },
{ id: 'l6', name: 'Amboseli Eco Lodge', city: 'Amboseli, Kenya', type: 'Eco Lodge', rating: 4.8, reviews: 91, price: 'KES 18,000', priceUnit: '/night', image: "https://img.rocket.new/generatedImages/rocket_gen_img_18c2a5cfd-1772249789639.png", alt: 'Eco lodge with view of Mount Kilimanjaro and elephants grazing in Amboseli' }];


export default function MarketplacePage() {
  const [search, setSearch] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]);
  };

  const filtered = LISTINGS.filter((l) =>
  l.name.toLowerCase().includes(search.toLowerCase()) ||
  l.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans">
      <Toaster position="bottom-right" richColors />

      {/* Navbar */}
      <nav className="bg-white border-b border-[#eee] sticky top-0 z-50">
        <div className="max-w-screen-xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
            <img src="/assets/images/logo-black-1776758717895.png" alt="NyumbaZatu" className="h-7 w-auto" />
            <span className="text-sm font-bold text-[#111] hidden sm:block">NyumbaZatu</span>
          </Link>

          <div className="flex-1 max-w-lg relative">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#aaa]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search destinations, hotels, lodges..."
              className="w-full pl-9 pr-4 py-2.5 bg-[#f5f5f5] border border-[#eee] rounded-xl text-sm text-[#333] placeholder-[#aaa] focus:outline-none focus:border-[#333] transition-colors" />

          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <Link href="/marketplace/favorites" className="flex items-center gap-1.5 text-xs font-semibold text-[#555] hover:text-[#111] transition-colors">
              <Heart size={15} /> Saved
            </Link>
            <Link href="/workspace-hub" className="bg-[#111] text-white text-xs font-semibold px-4 py-2 rounded-xl hover:bg-[#333] transition-colors">
              My Workspace
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-screen-xl mx-auto px-6 py-8">
        {/* Hero */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#111] mb-2">Find your next stay</h1>
          <p className="text-[#888]">Discover hotels, lodges, resorts, and unique properties across East Africa</p>
        </div>

        {/* Filter bar */}
        <div className="flex items-center gap-3 mb-6 flex-wrap">
          {['All', 'Hotel', 'Lodge', 'Resort', 'Camp', 'Boutique Hotel', 'Eco Lodge'].map((type) =>
          <button key={type} className="text-xs font-semibold px-3.5 py-2 rounded-xl bg-white border border-[#eee] text-[#555] hover:border-[#ddd] hover:text-[#111] transition-colors">
              {type}
            </button>
          )}
          <button className="flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl bg-white border border-[#eee] text-[#555] hover:border-[#ddd] hover:text-[#111] transition-colors ml-auto">
            <SlidersHorizontal size={13} /> Filters
          </button>
        </div>

        {/* Listings grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((listing) =>
          <div key={listing.id} className="bg-white border border-[#eee] rounded-2xl overflow-hidden hover:border-[#ddd] hover:shadow-card-hover transition-all group">
              <div className="relative">
                <img
                src={listing.image}
                alt={listing.alt}
                className="w-full h-48 object-cover" />

                <button
                onClick={() => toggleFavorite(listing.id)}
                className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-card hover:scale-110 transition-transform">

                  <Heart size={14} className={favorites.includes(listing.id) ? 'fill-[#111] text-[#111]' : 'text-[#888]'} />
                </button>
                <div className="absolute bottom-3 left-3">
                  <span className="text-xs font-semibold bg-white text-[#333] px-2.5 py-1 rounded-full">{listing.type}</span>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <div className="text-sm font-bold text-[#111]">{listing.name}</div>
                    <div className="flex items-center gap-1 text-xs text-[#888] mt-0.5">
                      <MapPin size={11} /> {listing.city}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <Star size={12} className="fill-[#333] text-[#333]" />
                    <span className="text-xs font-bold text-[#111]">{listing.rating}</span>
                    <span className="text-xs text-[#aaa]">({listing.reviews})</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#f5f5f5]">
                  <div>
                    <span className="text-base font-bold text-[#111]">{listing.price}</span>
                    <span className="text-xs text-[#888]">{listing.priceUnit}</span>
                  </div>
                  <Link href={`/marketplace/${listing.id}`} className="text-xs font-semibold bg-[#111] text-white px-3.5 py-2 rounded-xl hover:bg-[#333] transition-colors">
                    View
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>);

}