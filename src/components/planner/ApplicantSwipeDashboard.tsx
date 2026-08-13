import React, { useState } from 'react';
import { VendorProfile, MarketEvent, VendorApplication } from '../../types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Check, 
  X, 
  Star, 
  Sparkles, 
  Instagram, 
  MessageSquare, 
  Clock, 
  ShieldCheck, 
  Zap, 
  Flame,
  XCircle,
  CheckCircle2,
  SlidersHorizontal,
  ChevronRight,
  MapPin,
  Navigation,
  DollarSign,
  Calendar,
  AlertCircle
} from 'lucide-react';

interface ApplicantSwipeDashboardProps {
  applicants: VendorProfile[];
  activeMarket: MarketEvent;
  applications?: VendorApplication[];
  onApproveApplicant: (vendor: VendorProfile, stallSpotId: string) => void;
  onWaitlistApplicant?: (vendor: VendorProfile, stallSpotId: string) => void;
  onDeclineApplicant: (vendor: VendorProfile, reason: string) => void;
  onExpirePaymentAndPromoteWaitlist?: (applicationId: string) => void;
  onPromoteWaitlistVendor?: (applicationId: string) => void;
  onOpenChatWithVendor: (vendorId: string) => void;
  onNavigateToDirectory?: () => void;
}

export const ApplicantSwipeDashboard: React.FC<ApplicantSwipeDashboardProps> = ({
  applicants,
  activeMarket,
  applications = [],
  onApproveApplicant,
  onWaitlistApplicant,
  onDeclineApplicant,
  onExpirePaymentAndPromoteWaitlist,
  onPromoteWaitlistVendor,
  onOpenChatWithVendor,
  onNavigateToDirectory,
}) => {
  const [selectedStalls, setSelectedStalls] = useState<Record<string, string>>({});
  const [decliningVendor, setDecliningVendor] = useState<VendorProfile | null>(null);
  const [declineReason, setDeclineReason] = useState('Category capacity full for this market date');
  const [activeSubTab, setActiveSubTab] = useState<'queue' | 'waitlist'>('queue');
  const [processedVendorIds, setProcessedVendorIds] = useState<Set<string>>(new Set());

  const marketApplications = applications.filter(a => a.marketId === activeMarket.id || true);
  const pendingPaymentApps = marketApplications.filter(a => a.status === 'approved_pending_payment');
  const waitlistedApps = marketApplications.filter(a => a.status === 'waitlisted');

  // Filter out any locally processed vendors
  const visibleApplicants = applicants.filter(a => !processedVendorIds.has(a.id));

  const handleSelectStallForVendor = (vendorId: string, spotId: string) => {
    setSelectedStalls(prev => ({ ...prev, [vendorId]: spotId }));
  };

  const handleApprove = (vendor: VendorProfile) => {
    const spotId = selectedStalls[vendor.id] || 'SPOT-A1';
    onApproveApplicant(vendor, spotId);
    setProcessedVendorIds(prev => new Set(prev).add(vendor.id));
  };

  const handleWaitlist = (vendor: VendorProfile) => {
    const spotId = selectedStalls[vendor.id] || 'SPOT-A1';
    if (onWaitlistApplicant) {
      onWaitlistApplicant(vendor, spotId);
    }
    setProcessedVendorIds(prev => new Set(prev).add(vendor.id));
  };

  const handleDeclineConfirm = () => {
    if (!decliningVendor) return;
    onDeclineApplicant(decliningVendor, declineReason);
    setProcessedVendorIds(prev => new Set(prev).add(decliningVendor.id));
    setDecliningVendor(null);
  };

  return (
    <div className="space-y-6 pb-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-indigo-600" />
            <h2 className="text-xl font-black text-slate-900 tracking-tight">Vendor Applications & Waitlist</h2>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Review live vendor applications for <strong>{activeMarket.title}</strong>, assign stall spots, message applicants, and manage backup waitlists
          </p>
        </div>

        {/* Sub-tab pills */}
        <div className="flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-bold shrink-0">
          <button
            onClick={() => setActiveSubTab('queue')}
            className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeSubTab === 'queue'
                ? 'bg-white text-slate-900 shadow-xs font-black'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>Applications Feed</span>
            <span className="px-2 py-0.2 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black">
              {visibleApplicants.length}
            </span>
          </button>

          <button
            onClick={() => setActiveSubTab('waitlist')}
            className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeSubTab === 'waitlist'
                ? 'bg-white text-slate-900 shadow-xs font-black'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            <span>Backup Waitlist</span>
            <span className="px-2 py-0.2 rounded-full bg-amber-100 text-amber-900 text-[10px] font-black">
              {waitlistedApps.length}
            </span>
          </button>
        </div>
      </div>

      {/* Decline Reason Dialog Modal */}
      {decliningVendor && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 animate-in fade-in duration-200"
          onClick={() => setDecliningVendor(null)}
        >
          <div 
            className="bg-white border border-slate-200 rounded-3xl w-full max-w-md p-6 space-y-4 shadow-2xl text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-xl bg-rose-100 text-rose-600">
                <XCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-black text-slate-900">
                  Decline {decliningVendor.businessName}
                </h3>
                <p className="text-xs text-slate-500 font-medium">Select a feedback notice to send to the vendor</p>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              {[
                'Category capacity full for this market date',
                'Power requirement exceeds Zone A substation capacity',
                'Incompatible product category for this festival edition',
                'Missing or unverified municipal Certificate of Acceptability',
                'Location outside our active regional trading radius'
              ].map((reason) => (
                <button
                  key={reason}
                  onClick={() => setDeclineReason(reason)}
                  className={`w-full p-3 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                    declineReason === reason
                      ? 'bg-rose-50 border-rose-400 text-rose-950 font-bold ring-1 ring-rose-400'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {reason}
                </button>
              ))}
            </div>

            <div className="flex justify-end space-x-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => setDecliningVendor(null)}
                className="px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleDeclineConfirm}
                className="px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs shadow-xs cursor-pointer"
              >
                Confirm & Send Decline Notice
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB: APPLICATIONS QUEUE (VERTICAL SCROLLABLE FEED) */}
      {activeSubTab === 'queue' && (
        <div className="space-y-6">
          {visibleApplicants.length === 0 ? (
            <div className="text-center py-16 bg-white border border-slate-200 rounded-3xl p-8 text-slate-500 shadow-xs space-y-4 max-w-xl mx-auto">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <div>
                <h3 className="text-base font-black text-slate-900">All Applications Processed!</h3>
                <p className="text-xs text-slate-500 mt-1 font-medium">All current applicant vendors for {activeMarket.title} have been reviewed.</p>
              </div>
              {onNavigateToDirectory && (
                <button
                  onClick={onNavigateToDirectory}
                  className="px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-black text-xs shadow-md transition-all inline-flex items-center space-x-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Source More Vendors & Event Suppliers</span>
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                  Showing {visibleApplicants.length} Vendor Applications (Scroll down to review all)
                </span>
                <span className="text-xs font-bold text-indigo-600">
                  ⚡ 24h PayFast invoice issued upon acceptance
                </span>
              </div>

              {/* Vertical feed of vendor applicant cards */}
              <div className="space-y-6">
                {visibleApplicants.map((vendor, idx) => {
                  const assignedSpot = selectedStalls[vendor.id] || 'SPOT-A1';
                  return (
                    <motion.div
                      key={vendor.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.05 }}
                      className="bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl text-white flex flex-col space-y-5 p-6 relative"
                    >
                      {/* Top Header Profile Info */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start space-x-4">
                          <img
                            src={vendor.avatar}
                            alt={vendor.ownerName}
                            className="w-14 h-14 rounded-2xl object-cover border-2 border-indigo-500 shadow-sm shrink-0"
                          />
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                              <h3 className="text-base font-black text-white">{vendor.businessName}</h3>
                              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-950/90 text-emerald-300 border border-emerald-400/40">
                                VERIFIED (verifiedbizlink.co.za)
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 font-medium">
                              Owner: <strong className="text-slate-200">{vendor.ownerName}</strong> • Tel: {vendor.phone}
                            </p>
                            <div className="flex items-center space-x-2 pt-0.5 flex-wrap gap-1">
                              <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-[11px] font-bold text-slate-200 border border-slate-800">
                                {vendor.category}
                              </span>
                              {vendor.locationPreferences && (
                                <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-[10px] font-semibold text-slate-300 border border-slate-800 flex items-center space-x-1">
                                  <MapPin className="w-3 h-3 text-rose-400" />
                                  <span>{vendor.locationPreferences.baseSuburb || vendor.locationPreferences.baseCity} ({vendor.locationPreferences.maxTravelDistanceKm}km radius)</span>
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Direct Chat Action Button */}
                        <button
                          onClick={() => onOpenChatWithVendor(vendor.id)}
                          className="px-3.5 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-indigo-300 hover:text-indigo-200 border border-slate-800 transition-colors shadow-xs cursor-pointer flex items-center space-x-1.5 text-xs font-bold shrink-0"
                          title="Message Vendor Directly"
                        >
                          <MessageSquare className="w-4 h-4 text-indigo-400" />
                          <span>Message</span>
                        </button>
                      </div>

                      {/* Bio Description */}
                      <p className="text-xs text-slate-300 leading-relaxed font-normal bg-slate-900/50 p-3.5 rounded-2xl border border-slate-800/80">
                        "{vendor.bio}"
                      </p>

                      {/* Product Photo Gallery Previews */}
                      {vendor.galleryImages && vendor.galleryImages.length > 0 && (
                        <div className="space-y-1.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                            Stall Setup & Product Showcase:
                          </span>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {vendor.galleryImages.map((imgUrl, imgIdx) => (
                              <div key={imgIdx} className="h-32 rounded-2xl overflow-hidden bg-slate-900 relative group">
                                <img
                                  src={imgUrl}
                                  alt={`${vendor.businessName} product ${imgIdx + 1}`}
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Metrics: Social Reach & Reliability Index */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* Social / Instagram Reach */}
                        <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1.5">
                          <div className="flex items-center justify-between text-xs text-slate-300 font-bold">
                            <span className="flex items-center gap-1.5 text-pink-400">
                              <Instagram className="w-4 h-4" /> Instagram Audience Reach
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-pink-950/80 text-pink-300 text-[10px] font-black border border-pink-800/50">
                              {(vendor.socialReach.totalReach / 1000).toFixed(1)}k Followers
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-300 font-medium">
                            <strong className="text-white">{vendor.socialReach.instagramHandle}</strong> • {(vendor.socialReach.instagramFollowers / 1000).toFixed(1)}k Instagram Followers
                          </p>
                          <p className="text-[10px] text-slate-400">
                            Promotes market dates on active stories & reels (~{Math.round(vendor.socialReach.instagramFollowers * 0.45).toLocaleString()} average story views)
                          </p>
                        </div>

                        {/* Plazr Reliability Index */}
                        <div className="p-3.5 rounded-2xl bg-emerald-950/60 border border-emerald-800/60 space-y-1.5">
                          <div className="flex items-center justify-between text-xs text-emerald-300 font-bold">
                            <span className="flex items-center gap-1.5">
                              <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> Reliability Index
                            </span>
                            <span className="text-white text-sm font-black">
                              {vendor.reliabilityIndex.rating} / 5.0 ⭐
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-300 font-medium">
                            On-Time Setup: <strong className="text-emerald-300">{vendor.reliabilityIndex.onTimeSetupPercent}%</strong> • Cleanliness: <strong className="text-emerald-300">{vendor.reliabilityIndex.cleanlinessScore}/5</strong> • Past Markets: <strong className="text-emerald-300">{vendor.reliabilityIndex.totalMarketsCompleted}</strong>
                          </p>
                          <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-900/60 text-emerald-300 text-[9px] font-black border border-emerald-700/50">
                            VERIFIED LOW-RISK STALLHOLDER
                          </span>
                        </div>
                      </div>

                      {/* Power & Electrical Requirement */}
                      <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900 border border-slate-800 text-xs">
                        <span className="flex items-center gap-1.5 text-slate-300 font-semibold">
                          <Zap className="w-4 h-4 text-amber-400" /> Power Requirement:
                        </span>
                        <span className="font-extrabold text-amber-300">
                          {vendor.powerRequirementKw} kW ({vendor.powerRequirementKw > 3 ? 'High-Draw Appliance & Griddle' : 'Standard 15A Outlet / Lighting'})
                        </span>
                      </div>

                      {/* Stall Assignment Selector */}
                      <div className="space-y-1.5 p-3 rounded-2xl bg-slate-900/90 border border-slate-800">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                          Assign Stall Spot for Acceptance & PayFast Invoice:
                        </label>
                        <select
                          value={assignedSpot}
                          onChange={(e) => handleSelectStallForVendor(vendor.id, e.target.value)}
                          className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-white font-semibold focus:outline-none focus:border-indigo-400"
                        >
                          <option value="SPOT-A1">Spot A1 - Prime Food Alley Corner (R 1,250.00)</option>
                          <option value="SPOT-A2">Spot A2 - Powered Food Bay (R 1,450.00)</option>
                          <option value="SPOT-A3">Spot A3 - Food Truck Bay (R 1,800.00)</option>
                          <option value="SPOT-B1">Spot B1 - Crafts Corner Spot (R 1,100.00)</option>
                          <option value="SPOT-B3">Spot B3 - Standard Crafts 2x2 (R 850.00)</option>
                          <option value="SPOT-C1">Spot C1 - Vintage Apparel Bay (R 900.00)</option>
                          <option value="SPOT-C2">Spot C2 - Vintage Apparel Corner (R 1,200.00)</option>
                        </select>
                      </div>

                      {/* Action Decision Buttons */}
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 pt-2">
                        <button
                          onClick={() => setDecliningVendor(vendor)}
                          className="py-3 px-3 rounded-2xl bg-rose-950/80 hover:bg-rose-900 text-rose-300 font-extrabold text-xs flex items-center justify-center space-x-1.5 border border-rose-800/80 shadow-xs transition-all active:scale-95 cursor-pointer"
                        >
                          <X className="w-4 h-4 text-rose-400" />
                          <span>Decline</span>
                        </button>

                        <button
                          onClick={() => handleWaitlist(vendor)}
                          className="py-3 px-3 rounded-2xl bg-amber-950/80 hover:bg-amber-900 text-amber-300 font-extrabold text-xs flex items-center justify-center space-x-1.5 border border-amber-800/80 shadow-xs transition-all active:scale-95 cursor-pointer"
                        >
                          <Clock className="w-4 h-4 text-amber-400" />
                          <span>Backup Waitlist</span>
                        </button>

                        <button
                          onClick={() => onOpenChatWithVendor(vendor.id)}
                          className="py-3 px-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-indigo-300 font-extrabold text-xs flex items-center justify-center space-x-1.5 border border-slate-700 shadow-xs transition-all active:scale-95 cursor-pointer"
                        >
                          <MessageSquare className="w-4 h-4 text-indigo-400" />
                          <span>Message Vendor</span>
                        </button>

                        <button
                          onClick={() => handleApprove(vendor)}
                          className="py-3 px-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center justify-center space-x-1.5 shadow-md transition-all active:scale-95 cursor-pointer"
                        >
                          <Check className="w-4 h-4 text-slate-950" />
                          <span>Accept & Invoice</span>
                        </button>
                      </div>

                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* BACKUP WAITLIST & PAYMENT TIMEOUT MANAGER SUB-TAB */}
      {activeSubTab === 'waitlist' && (
        <div className="space-y-6">
          
          {/* Info Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 border border-amber-200 text-amber-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-amber-900">
                <Clock className="w-4 h-4 text-amber-600" />
                <span>STANDBY WAITLIST & AUTOMATIC PAYMENT TIMEOUT ENGINE</span>
              </div>
              <p className="text-xs font-bold text-amber-950">
                If an approved vendor fails to pay within 24 hours, their spot is released and automatically offered to Backup Vendor #1.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-amber-200 text-amber-900 text-xs font-black shrink-0">
              {waitlistedApps.length} Vendors on Standby
            </span>
          </div>

          {/* Unpaid Approved Applications Section */}
          <div className="space-y-3">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center space-x-2">
              <Clock className="w-4 h-4 text-indigo-600" />
              <span>Approved Vendors (24h Payment Window)</span>
            </h3>

            {pendingPaymentApps.length === 0 ? (
              <div className="text-center py-6 bg-white border border-slate-200 rounded-2xl p-4 text-xs font-medium text-slate-500">
                No unpaid pending applications.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3">
                {pendingPaymentApps.map((app) => (
                  <div
                    key={app.id}
                    className="p-5 rounded-3xl bg-slate-950 text-white border border-slate-800 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center space-x-2">
                        <span className="font-extrabold text-sm text-white">{app.vendorName}</span>
                        <span className="px-2 py-0.5 rounded-full bg-indigo-950 border border-indigo-500/40 text-[10px] font-black text-indigo-300">
                          {app.selectedSpotId}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 font-medium">
                        Category: {app.vendorCategory} • Total Invoice: <strong className="text-emerald-400">R {app.feeBreakdown.totalZar.toFixed(2)}</strong>
                      </p>
                      <div className="flex items-center space-x-1.5 text-xs font-bold text-amber-400">
                        <Clock className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                        <span>Payment Window Active ({app.unpaidHoursRemaining || 48} Hours Remaining)</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0 flex-wrap gap-y-2">
                      <button
                        onClick={() => onOpenChatWithVendor(app.vendorId)}
                        className="px-3.5 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-indigo-300 border border-slate-700 text-xs font-bold flex items-center space-x-1.5 cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Message</span>
                      </button>

                      <button
                        onClick={() => {
                          if (onExpirePaymentAndPromoteWaitlist) {
                            onExpirePaymentAndPromoteWaitlist(app.id);
                          }
                        }}
                        className="px-4 py-2 rounded-full bg-rose-900/80 hover:bg-rose-800 text-rose-200 border border-rose-700 font-extrabold text-xs flex items-center space-x-1.5 shadow-xs transition-all cursor-pointer"
                        title="Simulate 48h timer expiration and release spot to top waitlisted vendor"
                      >
                        <XCircle className="w-4 h-4 text-rose-400" />
                        <span>Expire Payment & Release to Waitlist #1</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Backup Waitlist Queue Section */}
          <div className="space-y-3">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center space-x-2">
              <Users className="w-4 h-4 text-emerald-600" />
              <span>Standby Backup Queue</span>
            </h3>

            {waitlistedApps.length === 0 ? (
              <div className="text-center py-8 bg-white border border-slate-200 rounded-3xl p-6 text-slate-500 text-xs">
                <p className="font-bold text-slate-900">No backup vendors currently on waitlist.</p>
                <p className="mt-1">When reviewing applications, choose "Backup Waitlist" to place top candidates on standby.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3">
                {waitlistedApps.map((app, index) => (
                  <div
                    key={app.id}
                    className="p-5 rounded-3xl bg-slate-950 text-white border border-slate-800 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center space-x-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black text-[10px] uppercase">
                          STANDBY #{app.waitlistPosition || index + 1}
                        </span>
                        <span className="font-extrabold text-sm text-white">{app.vendorName}</span>
                      </div>
                      <p className="text-xs text-slate-400 font-medium">
                        Category: {app.vendorCategory} • Standby Spot: <strong className="text-slate-200">{app.selectedSpotId}</strong>
                      </p>
                      <p className="text-[11px] text-amber-300 font-semibold">
                        Ready for instant auto-promotion if primary vendor payment expires.
                      </p>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0 flex-wrap gap-y-2">
                      <button
                        onClick={() => onOpenChatWithVendor(app.vendorId)}
                        className="px-3.5 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-indigo-300 border border-slate-700 text-xs font-bold flex items-center space-x-1.5 cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Message</span>
                      </button>

                      <button
                        onClick={() => {
                          if (onPromoteWaitlistVendor) {
                            onPromoteWaitlistVendor(app.id);
                          }
                        }}
                        className="px-4 py-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs flex items-center space-x-1.5 shadow-sm transition-all cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4 text-slate-950" />
                        <span>Promote to Approved & Invoice</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
};
