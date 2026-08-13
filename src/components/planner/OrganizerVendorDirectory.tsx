import React, { useState } from 'react';
import { 
  FeaturedVendorSpotlight, 
  MarketEvent, 
  CategoryTag, 
  VendorApplication 
} from '../../types';
import { INITIAL_FEATURED_VENDORS } from '../../data/mockData';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  MapPin, 
  ShieldCheck, 
  Star, 
  Award, 
  Sparkles, 
  ChevronRight, 
  Send, 
  Phone, 
  Mail, 
  CheckCircle2, 
  FileText, 
  Zap, 
  SlidersHorizontal, 
  X, 
  MessageSquare, 
  Building, 
  Clock, 
  Tag, 
  Check, 
  Plus, 
  ExternalLink,
  Truck,
  Shield,
  Trash2,
  Filter
} from 'lucide-react';

interface OrganizerVendorDirectoryProps {
  activeMarket: MarketEvent;
  markets: MarketEvent[];
  onOpenChatWithVendor?: (vendorId: string) => void;
}

export const OrganizerVendorDirectory: React.FC<OrganizerVendorDirectoryProps> = ({
  activeMarket,
  markets,
  onOpenChatWithVendor,
}) => {
  const [vendorsList, setVendorsList] = useState<FeaturedVendorSpotlight[]>(INITIAL_FEATURED_VENDORS);
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSupplierType, setSelectedSupplierType] = useState<'all' | 'suppliers_only' | 'merchants_only' | 'verified_only'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterByMarketLocation, setFilterByMarketLocation] = useState(false);

  // Modals state
  const [selectedVendorDetail, setSelectedVendorDetail] = useState<FeaturedVendorSpotlight | null>(null);
  const [inviteModalVendor, setInviteModalVendor] = useState<FeaturedVendorSpotlight | null>(null);
  const [quoteModalVendor, setQuoteModalVendor] = useState<FeaturedVendorSpotlight | null>(null);

  // Invite Form State
  const [targetMarketId, setTargetMarketId] = useState<string>(activeMarket.id);
  const [inviteCustomMessage, setInviteCustomMessage] = useState('');
  const [inviteStallType, setInviteStallType] = useState('Prime 3x3m Corner Bay (A1)');
  const [discountPercent, setDiscountPercent] = useState('10');

  // Quote Form State
  const [quoteServiceRequirements, setQuoteServiceRequirements] = useState('');
  const [quoteEventDate, setQuoteEventDate] = useState(activeMarket.eventStartDate);
  const [quoteBudgetZar, setQuoteBudgetZar] = useState('');

  // Toast alert
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const cityHubs = [
    { name: 'All', label: 'All South Africa', flag: '🇿🇦' },
    { name: 'Cape Town', label: 'Cape Town', flag: '🌊' },
    { name: 'Johannesburg', label: 'Johannesburg', flag: '🦁' },
    { name: 'Durban', label: 'Durban', flag: '🏖️' },
    { name: 'Stellenbosch', label: 'Stellenbosch', flag: '🍷' },
    { name: 'Pretoria', label: 'Pretoria', flag: '🏛️' }
  ];

  // Organizer Categories (with Sanitation, Equipment, Security on top + Merchant categories)
  const organizerCategories: { tag: string; label: string; icon: string; isService?: boolean }[] = [
    { tag: 'all', label: 'All Categories', icon: '✨' },
    { tag: '#Sanitation', label: '#Sanitation (Ablutions & Waste)', icon: '🧼', isService: true },
    { tag: '#Equipment', label: '#Equipment (Gazebos, Power, PA)', icon: '⚡', isService: true },
    { tag: '#Security', label: '#Security (PSIRA Marshals & Gates)', icon: '🛡️', isService: true },
    { tag: '#ArtisanalFood', label: '#ArtisanalFood & Coffee', icon: '🍔' },
    { tag: '#Crafts', label: '#Crafts & Ceramics', icon: '🏺' },
    { tag: '#VintageFashion', label: '#VintageFashion & Apparel', icon: '👗' },
    { tag: '#LocalProduce', label: '#LocalProduce & Farm', icon: '🥕' },
    { tag: '#Halal', label: '#Halal Gourmet', icon: '🌙' },
    { tag: '#Vegan', label: '#Vegan Organic', icon: '🌱' },
  ];

  // Filter Logic
  const filteredVendors = vendorsList.filter((vendor) => {
    // City filter
    let matchesCity = true;
    if (filterByMarketLocation) {
      matchesCity = vendor.city.toLowerCase() === activeMarket.city.toLowerCase() ||
        (vendor.operatingZones && vendor.operatingZones.some(z => z.toLowerCase().includes(activeMarket.city.toLowerCase())));
    } else if (selectedCity !== 'All') {
      matchesCity = vendor.city.toLowerCase() === selectedCity.toLowerCase() ||
        (vendor.operatingZones && vendor.operatingZones.some(z => z.toLowerCase().includes(selectedCity.toLowerCase())));
    }

    // Category filter
    const matchesCategory = selectedCategory === 'all' || vendor.category === selectedCategory;

    // Supplier type filter
    let matchesType = true;
    if (selectedSupplierType === 'suppliers_only') {
      matchesType = vendor.category === '#Sanitation' || vendor.category === '#Equipment' || vendor.category === '#Security' || vendor.supplierType !== 'merchant';
    } else if (selectedSupplierType === 'merchants_only') {
      matchesType = vendor.category !== '#Sanitation' && vendor.category !== '#Equipment' && vendor.category !== '#Security';
    } else if (selectedSupplierType === 'verified_only') {
      matchesType = vendor.verified && (vendor.complianceBadges && vendor.complianceBadges.length > 0);
    }

    // Search query
    const matchesSearch = searchQuery === '' ||
      vendor.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.ownerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (vendor.suburb && vendor.suburb.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (vendor.servicesOffered && vendor.servicesOffered.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))) ||
      (vendor.complianceBadges && vendor.complianceBadges.some(b => b.toLowerCase().includes(searchQuery.toLowerCase())));

    return matchesCity && matchesCategory && matchesType && matchesSearch;
  });

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteModalVendor) return;
    const targetMarket = markets.find(m => m.id === targetMarketId) || activeMarket;
    showToast(`🎉 Official market invitation sent to ${inviteModalVendor.businessName} for "${targetMarket.title}"! Vendor notified via Plazr WhatsApp & Email.`);
    setInviteModalVendor(null);
    setInviteCustomMessage('');
  };

  const handleSendQuoteRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteModalVendor) return;
    showToast(`📋 Formal quote & scope request dispatched to ${quoteModalVendor.businessName} (${quoteModalVendor.email}). Response expected within 2-4 hours.`);
    setQuoteModalVendor(null);
    setQuoteServiceRequirements('');
    setQuoteBudgetZar('');
  };

  return (
    <div className="space-y-6">

      {/* TOAST NOTIFICATION */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-6 z-50 p-4 rounded-2xl bg-slate-950 text-white border border-emerald-500/50 shadow-2xl flex items-center space-x-3 text-xs font-bold"
          >
            <Sparkles className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER & OPERATING LOCATION SELECTOR */}
      <div className="bg-white border border-slate-200/90 rounded-3xl p-6 shadow-xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <Award className="w-6 h-6 text-indigo-600" />
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">Source Vendors, Artisans & Event Suppliers</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-black border border-emerald-200 uppercase tracking-wide">
                ORGANISER HUB
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-1">
              Browse vetted stall merchants, sanitation trailers, power & gazebo equipment, and PSIRA security contractors across South Africa
            </p>
          </div>

          {/* Quick Active Market Sync Badge */}
          <div className="p-3 rounded-2xl bg-indigo-50/70 border border-indigo-100 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center space-x-2">
              <Building className="w-4 h-4 text-indigo-600 shrink-0" />
              <div>
                <p className="text-[10px] text-indigo-700 font-bold uppercase tracking-wider">Active Market Location</p>
                <p className="font-black text-slate-900 truncate max-w-[200px]">{activeMarket.title} ({activeMarket.city})</p>
              </div>
            </div>
            <button
              onClick={() => setFilterByMarketLocation(!filterByMarketLocation)}
              className={`px-3 py-1.5 rounded-xl font-extrabold text-[11px] transition-all cursor-pointer ${
                filterByMarketLocation
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white text-indigo-900 border border-indigo-200 hover:bg-indigo-100'
              }`}
            >
              {filterByMarketLocation ? '✓ Local to Market' : 'Filter Local Only'}
            </button>
          </div>
        </div>

        {/* Operating Location Cities */}
        <div className="space-y-2 pt-1 border-t border-slate-100">
          <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center space-x-1">
            <MapPin className="w-3.5 h-3.5 text-indigo-500" />
            <span>Select Operating Region / City Hub</span>
          </label>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {cityHubs.map((hub) => (
              <button
                key={hub.name}
                onClick={() => {
                  setSelectedCity(hub.name);
                  setFilterByMarketLocation(false);
                }}
                className={`px-3.5 py-2 rounded-2xl text-xs font-black transition-all flex items-center space-x-1.5 shrink-0 cursor-pointer ${
                  selectedCity === hub.name && !filterByMarketLocation
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200/80'
                }`}
              >
                <span>{hub.flag}</span>
                <span>{hub.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Search Bar & Supplier Type Quick Toggles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by supplier name, sanitation, generators, security, food specialty, suburb..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-2xl border border-slate-200 text-[11px] font-bold">
            <button
              onClick={() => setSelectedSupplierType('all')}
              className={`flex-1 py-1.5 px-2 rounded-xl text-center transition-all ${
                selectedSupplierType === 'all' ? 'bg-white text-slate-900 shadow-xs font-black' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Types
            </button>
            <button
              onClick={() => setSelectedSupplierType('suppliers_only')}
              className={`flex-1 py-1.5 px-2 rounded-xl text-center transition-all ${
                selectedSupplierType === 'suppliers_only' ? 'bg-white text-indigo-900 shadow-xs font-black' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🏗️ Services
            </button>
            <button
              onClick={() => setSelectedSupplierType('merchants_only')}
              className={`flex-1 py-1.5 px-2 rounded-xl text-center transition-all ${
                selectedSupplierType === 'merchants_only' ? 'bg-white text-emerald-900 shadow-xs font-black' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🎪 Stalls
            </button>
            <button
              onClick={() => setSelectedSupplierType('verified_only')}
              className={`flex-1 py-1.5 px-2 rounded-xl text-center transition-all ${
                selectedSupplierType === 'verified_only' ? 'bg-white text-amber-900 shadow-xs font-black' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🛡️ Vetted
            </button>
          </div>
        </div>

        {/* Category Pills (Including Sanitation, Equipment, Security, Food, Crafts, etc.) */}
        <div className="space-y-2 pt-1 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center space-x-1">
              <Filter className="w-3.5 h-3.5 text-indigo-500" />
              <span>Filter by Service & Vendor Category</span>
            </label>
            <span className="text-[11px] font-bold text-indigo-600">
              Showing {filteredVendors.length} matches
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {organizerCategories.map((cat) => {
              const isSelected = selectedCategory === cat.tag;
              return (
                <button
                  key={cat.tag}
                  onClick={() => setSelectedCategory(cat.tag)}
                  className={`px-3 py-1.5 rounded-full text-xs font-extrabold transition-all flex items-center space-x-1.5 cursor-pointer ${
                    isSelected
                      ? cat.isService
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'bg-slate-900 text-white shadow-md'
                      : cat.isService
                        ? 'bg-indigo-50 text-indigo-900 border border-indigo-200 hover:bg-indigo-100'
                        : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* VENDOR & SUPPLIER CARDS GRID */}
      {filteredVendors.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-3">
          <Building className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-base font-black text-slate-800">No vendors or suppliers found</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Try selecting a broader city region, changing the category filter, or resetting the search query.
          </p>
          <button
            onClick={() => {
              setSelectedCity('All');
              setSelectedCategory('all');
              setSelectedSupplierType('all');
              setSearchQuery('');
              setFilterByMarketLocation(false);
            }}
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVendors.map((vendor) => {
            const isInfrastructureSupplier = vendor.category === '#Sanitation' || vendor.category === '#Equipment' || vendor.category === '#Security';

            return (
              <div
                key={vendor.id}
                className="bg-slate-950 text-white border border-slate-800 rounded-3xl p-5 shadow-xl hover:shadow-2xl hover:border-slate-700 transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3.5">
                  
                  {/* Hero Media / Banner */}
                  <div className="relative h-48 w-full rounded-2xl overflow-hidden bg-slate-900">
                    <img
                      src={vendor.heroProductImage}
                      alt={vendor.businessName}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                    {/* Category badge */}
                    <span className={`absolute top-3 left-3 px-3 py-1 rounded-full font-black text-[10px] shadow-xs backdrop-blur-md border ${
                      isInfrastructureSupplier
                        ? 'bg-indigo-950/90 text-indigo-300 border-indigo-400/40'
                        : 'bg-emerald-950/90 text-emerald-300 border-emerald-400/40'
                    }`}>
                      {vendor.category}
                    </span>

                    {/* Location Badge */}
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-slate-950/90 text-white font-black text-[10px] shadow-xs flex items-center space-x-1 border border-slate-800">
                      <MapPin className="w-3 h-3 text-red-400" />
                      <span>{vendor.city}</span>
                    </span>

                    {/* Pricing / Rate Pill */}
                    {vendor.pricingEstimate && (
                      <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-slate-950/90 text-amber-300 font-extrabold text-[10px] border border-amber-400/30">
                        💰 {vendor.pricingEstimate}
                      </span>
                    )}

                    {/* Total Events Count */}
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-slate-900/90 text-slate-200 font-black text-[10px] border border-slate-800">
                      {vendor.totalEventsCompleted} Markets Completed
                    </span>
                  </div>

                  {/* Header: Avatar, Name & Compliance */}
                  <div className="flex items-start space-x-3">
                    <img
                      src={vendor.avatar}
                      alt={vendor.ownerName}
                      className="w-11 h-11 rounded-full object-cover border-2 border-indigo-500 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-1.5">
                        <h3 className="text-sm font-black text-white truncate">{vendor.businessName}</h3>
                        {vendor.verified && (
                          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" title="Plazr Verified & Compliance Audited" />
                        )}
                      </div>
                      <p className="text-xs text-slate-400 font-medium truncate">{vendor.ownerName} • {vendor.suburb || vendor.city}</p>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-xs text-slate-300 font-medium line-clamp-2 leading-relaxed bg-slate-900/80 p-3 rounded-2xl border border-slate-800/80">
                    "{vendor.bio}"
                  </p>

                  {/* Services / Equipment Tags */}
                  {vendor.servicesOffered && vendor.servicesOffered.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Services & Equipment</p>
                      <div className="flex flex-wrap gap-1">
                        {vendor.servicesOffered.slice(0, 3).map((srv, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-0.5 rounded-md bg-slate-900 text-[10px] font-bold text-slate-200 border border-slate-800"
                          >
                            ✓ {srv}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Compliance Badges */}
                  {vendor.complianceBadges && vendor.complianceBadges.length > 0 && (
                    <div className="p-2.5 rounded-xl bg-emerald-950/70 border border-emerald-800/80 flex items-center justify-between text-[10px] font-bold text-emerald-300">
                      <span className="flex items-center space-x-1">
                        <Shield className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{vendor.complianceBadges[0]}</span>
                      </span>
                      {vendor.complianceBadges.length > 1 && (
                        <span className="text-emerald-400">+{vendor.complianceBadges.length - 1} more docs</span>
                      )}
                    </div>
                  )}

                </div>

                {/* ACTION BUTTONS FOR ORGANISER */}
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setInviteModalVendor(vendor)}
                      className="py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs transition-all flex items-center justify-center space-x-1.5 shadow-xs cursor-pointer active:scale-95"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Invite to Market</span>
                    </button>

                    {isInfrastructureSupplier ? (
                      <button
                        onClick={() => setQuoteModalVendor(vendor)}
                        className="py-2.5 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs transition-all flex items-center justify-center space-x-1.5 cursor-pointer active:scale-95 shadow-xs"
                      >
                        <FileText className="w-3.5 h-3.5 text-slate-950" />
                        <span>Request Quote</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => setSelectedVendorDetail(vendor)}
                        className="py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-extrabold text-xs transition-all flex items-center justify-center space-x-1 cursor-pointer active:scale-95"
                      >
                        <span>View Portfolio</span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold px-1">
                    <button
                      onClick={() => {
                        if (onOpenChatWithVendor) {
                          onOpenChatWithVendor(vendor.id);
                        } else {
                          showToast(`Opened direct message thread with ${vendor.businessName}`);
                        }
                      }}
                      className="hover:text-indigo-400 flex items-center space-x-1 text-slate-400 cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Chat Direct</span>
                    </button>

                    <button
                      onClick={() => setSelectedVendorDetail(vendor)}
                      className="text-slate-400 hover:text-white font-bold cursor-pointer"
                    >
                      Full Details & Contact →
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* MODAL 1: INVITE VENDOR / SUPPLIER TO MARKET */}
      {inviteModalVendor && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl space-y-0">
            <div className="p-5 bg-gradient-to-r from-indigo-900 to-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <Send className="w-5 h-5 text-indigo-400" />
                <div>
                  <h3 className="text-base font-black text-white">Invite {inviteModalVendor.businessName}</h3>
                  <p className="text-xs text-slate-300">Dispatch an official direct invitation to trade or supply</p>
                </div>
              </div>
              <button
                onClick={() => setInviteModalVendor(null)}
                className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSendInvite} className="p-6 space-y-4">
              
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Select Market Event:</label>
                <select
                  value={targetMarketId}
                  onChange={(e) => setTargetMarketId(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500"
                >
                  {markets.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.title} — {m.city} ({m.eventStartDate})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Reserved Spot / Role:</label>
                  <input
                    type="text"
                    value={inviteStallType}
                    onChange={(e) => setInviteStallType(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Organiser Fee Discount (%):</label>
                  <input
                    type="text"
                    value={discountPercent}
                    onChange={(e) => setDiscountPercent(e.target.value)}
                    placeholder="e.g. 10% or Free"
                    className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Custom Invitation Message:</label>
                <textarea
                  rows={3}
                  value={inviteCustomMessage}
                  onChange={(e) => setInviteCustomMessage(e.target.value)}
                  placeholder={`Hi ${inviteModalVendor.ownerName}, we love your offerings and would be thrilled to host you as a spotlight trader at our upcoming market edition!`}
                  className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-100 text-xs text-indigo-900 space-y-1 font-medium">
                <p className="font-bold flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Instant WhatsApp & Email Notification</span>
                </p>
                <p className="text-[11px] text-indigo-800">
                  {inviteModalVendor.businessName} will receive a VIP invitation link allowing 1-click spot reservation with their verified documents pre-attached.
                </p>
              </div>

              <div className="flex items-center space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setInviteModalVendor(null)}
                  className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs shadow-md transition-all flex items-center justify-center space-x-1.5"
                >
                  <Send className="w-4 h-4" />
                  <span>Send VIP Invitation</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: REQUEST FORMAL QUOTE / SCOPE (FOR SANITATION, EQUIPMENT, SECURITY) */}
      {quoteModalVendor && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl space-y-0">
            <div className="p-5 bg-gradient-to-r from-slate-900 to-indigo-950 text-white flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <FileText className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="text-base font-black text-white">Request Quote from {quoteModalVendor.businessName}</h3>
                  <p className="text-xs text-slate-300">Category: {quoteModalVendor.category} ({quoteModalVendor.city})</p>
                </div>
              </div>
              <button
                onClick={() => setQuoteModalVendor(null)}
                className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSendQuoteRequest} className="p-6 space-y-4">
              
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Market Date:</label>
                  <input
                    type="date"
                    value={quoteEventDate}
                    onChange={(e) => setQuoteEventDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Estimated Budget (ZAR):</label>
                  <input
                    type="text"
                    value={quoteBudgetZar}
                    onChange={(e) => setQuoteBudgetZar(e.target.value)}
                    placeholder="e.g. R 8,500"
                    className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-900"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Scope & Infrastructure Requirements:</label>
                <textarea
                  rows={4}
                  value={quoteServiceRequirements}
                  onChange={(e) => setQuoteServiceRequirements(e.target.value)}
                  placeholder={`Specify required equipment or services (e.g. 2x Solar VIP Restroom Trailers + 4x Handwash sinks, or 6x PSIRA Marshals for 08:00-17:00 shift, or 40kVA silent generator with 3-phase DB boards).`}
                  className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              {quoteModalVendor.servicesOffered && (
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                  <p className="font-bold text-slate-700">Available from {quoteModalVendor.businessName}:</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {quoteModalVendor.servicesOffered.map((srv, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-white text-[10px] font-semibold text-slate-800 border border-slate-200">
                        {srv}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setQuoteModalVendor(null)}
                  className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs shadow-md transition-all flex items-center justify-center space-x-1.5"
                >
                  <FileText className="w-4 h-4 text-amber-400" />
                  <span>Dispatch Quote Request</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: FULL VENDOR / SUPPLIER DETAIL & CREDENTIALS VIEW */}
      {selectedVendorDetail && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl space-y-0 max-h-[90vh] flex flex-col">
            
            {/* Media Header */}
            <div className="relative h-48 w-full bg-slate-100 shrink-0">
              <img
                src={selectedVendorDetail.heroProductImage}
                alt={selectedVendorDetail.businessName}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              
              <button
                onClick={() => setSelectedVendorDetail(null)}
                className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 hover:bg-black text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                <span className="px-3 py-1 rounded-full bg-slate-950/90 text-emerald-300 font-black text-xs border border-emerald-400/30">
                  {selectedVendorDetail.category}
                </span>
                <span className="text-xs font-bold text-slate-200">
                  📍 {selectedVendorDetail.city} ({selectedVendorDetail.suburb})
                </span>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="p-6 space-y-5 overflow-y-auto">
              
              <div className="flex items-center space-x-3.5">
                <img
                  src={selectedVendorDetail.avatar}
                  alt={selectedVendorDetail.ownerName}
                  className="w-14 h-14 rounded-full object-cover border-2 border-indigo-500 shrink-0"
                />
                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-1.5">
                    <span>{selectedVendorDetail.businessName}</span>
                    <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  </h3>
                  <p className="text-xs text-slate-500 font-semibold">{selectedVendorDetail.ownerName} • {selectedVendorDetail.totalEventsCompleted} Verified Editions</p>
                </div>
              </div>

              {/* Bio & Story */}
              <div className="space-y-1">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Business Description</p>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  {selectedVendorDetail.bio}
                </p>
              </div>

              {/* Verified Compliance & Safety Badges */}
              {selectedVendorDetail.complianceBadges && (
                <div className="space-y-2">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Verified Compliance & Official Certifications</span>
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedVendorDetail.complianceBadges.map((badge, idx) => (
                      <div key={idx} className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center space-x-2 text-xs font-bold text-emerald-900">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{badge}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Services / Equipment Catalog */}
              {selectedVendorDetail.servicesOffered && (
                <div className="space-y-2">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Service Scope & Offerings</p>
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs font-semibold text-slate-800">
                    {selectedVendorDetail.servicesOffered.map((srv, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <Zap className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                        <span>{srv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Direct Contact Info */}
              <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-2 text-xs font-semibold">
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Direct Verified Contact Channel</p>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
                  {selectedVendorDetail.phone && (
                    <span className="flex items-center space-x-1.5 text-slate-200">
                      <Phone className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{selectedVendorDetail.phone}</span>
                    </span>
                  )}
                  {selectedVendorDetail.email && (
                    <span className="flex items-center space-x-1.5 text-slate-200">
                      <Mail className="w-3.5 h-3.5 text-indigo-400" />
                      <span>{selectedVendorDetail.email}</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-3 pt-2">
                <button
                  onClick={() => {
                    const v = selectedVendorDetail;
                    setSelectedVendorDetail(null);
                    setInviteModalVendor(v);
                  }}
                  className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs shadow-md transition-all flex items-center justify-center space-x-1.5"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Market Invitation</span>
                </button>

                <button
                  onClick={() => {
                    const v = selectedVendorDetail;
                    setSelectedVendorDetail(null);
                    if (onOpenChatWithVendor) {
                      onOpenChatWithVendor(v.id);
                    }
                  }}
                  className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-extrabold text-xs transition-all flex items-center space-x-1"
                >
                  <MessageSquare className="w-4 h-4 text-indigo-600" />
                  <span>Chat</span>
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
