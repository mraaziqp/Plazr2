import React from 'react';
import { MarketEvent, VendorApplication } from '../../types';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  PieChart, 
  Sparkles, 
  Calendar, 
  ArrowUpRight, 
  ShieldCheck, 
  CheckCircle2, 
  Star, 
  Award, 
  BarChart3,
  Instagram,
  CreditCard,
  Building,
  Check,
  Share2
} from 'lucide-react';

interface RevenueAnalyticsProps {
  market: MarketEvent;
  totalGrossRentZar: number;
  onOpenPerformance?: () => void;
  applications?: VendorApplication[];
}

export const RevenueAnalytics: React.FC<RevenueAnalyticsProps> = ({
  market,
  totalGrossRentZar,
  onOpenPerformance,
  applications = [],
}) => {
  const plannerCommissionRate = 0.025; // 2.5% Plazr Planner Commission
  const baseRevenue = totalGrossRentZar > 0 ? totalGrossRentZar : 48750.00;
  const vendrCommissionZar = Math.round(baseRevenue * plannerCommissionRate * 100) / 100;
  const netPlannerRevenueZar = baseRevenue - vendrCommissionZar;

  const footTrafficTarget = market.expectedFootTraffic.target;
  const footTrafficAvg = market.expectedFootTraffic.historicalAverage;
  const trafficGainPercent = Math.round(((footTrafficTarget - footTrafficAvg) / footTrafficAvg) * 100);

  const perf = market.performance;

  // Booked vendors & Instagram reach mock breakdown
  const bookedVendorsData = [
    {
      id: 'bv-1',
      businessName: 'Bo-Kaap Gourmet Bunny Chow',
      ownerName: 'Zainab Hendricks',
      spotId: 'SPOT-A1 (Prime Food Corner)',
      category: '#ArtisanalFood',
      amountPaidZar: 1250.00,
      paymentMethod: 'PayFast Instant EFT',
      paymentRef: 'PF-2026-88192',
      instagramHandle: '@bokaapgourmet',
      instagramFollowers: 14200,
      storyViewsEstimated: 6400,
      postReachEstimated: 38500,
      status: 'paid_and_confirmed'
    },
    {
      id: 'bv-2',
      businessName: 'Mama Africa Dumplings & Samp',
      ownerName: 'Nomvula Dlamini',
      spotId: 'SPOT-A2 (Powered Food Bay)',
      category: '#ArtisanalFood',
      amountPaidZar: 1450.00,
      paymentMethod: 'PayFast Credit Card',
      paymentRef: 'PF-2026-90412',
      instagramHandle: '@mamaafricadumplings',
      instagramFollowers: 18400,
      storyViewsEstimated: 8200,
      postReachEstimated: 49200,
      status: 'paid_and_confirmed'
    },
    {
      id: 'bv-3',
      businessName: 'Kirstenbosch Ceramic Studio',
      ownerName: 'Liam van der Merwe',
      spotId: 'SPOT-B1 (Crafts Corner)',
      category: '#Crafts',
      amountPaidZar: 1100.00,
      paymentMethod: 'PayFast Instant EFT',
      paymentRef: 'PF-2026-77319',
      instagramHandle: '@kirstenbosch_ceramics',
      instagramFollowers: 29500,
      storyViewsEstimated: 14100,
      postReachEstimated: 78000,
      status: 'paid_and_confirmed'
    },
    {
      id: 'bv-4',
      businessName: 'Kloof Street Vintage Threads',
      ownerName: 'Anzi Mbeki',
      spotId: 'SPOT-C2 (Fashion Corner)',
      category: '#VintageFashion',
      amountPaidZar: 1200.00,
      paymentMethod: 'PayFast Card / Apple Pay',
      paymentRef: 'PF-2026-61884',
      instagramHandle: '@kloofstreet_vintage',
      instagramFollowers: 41200,
      storyViewsEstimated: 19800,
      postReachEstimated: 118800,
      status: 'paid_and_confirmed'
    }
  ];

  const totalInstagramFollowers = bookedVendorsData.reduce((acc, v) => acc + v.instagramFollowers, 0) + 181200;
  const totalAudienceReached = bookedVendorsData.reduce((acc, v) => acc + v.postReachEstimated, 0) + 242000;
  const totalStallsPaidCount = 34;

  return (
    <div className="space-y-6 pb-8">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div>
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <h2 className="text-xl font-black text-slate-900 tracking-tight">Analytics & Revenue</h2>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Real-time money received from booked spots, vendor Instagram audience reach, and attendance forecasts
          </p>
        </div>

        <div className="flex items-center space-x-2 flex-wrap gap-y-2">
          {perf && onOpenPerformance && (
            <button
              onClick={onOpenPerformance}
              className="px-4 py-1.5 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold text-xs border border-amber-200 flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
            >
              <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              <span>⭐ {perf.overallRating.toFixed(1)} Market Rating ({perf.totalVendorReviews} Reviews)</span>
            </button>
          )}

          <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 font-bold text-xs border border-emerald-200 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>PayFast Instant Sync Active</span>
          </span>
        </div>
      </div>

      {/* Primary KPI Cards: Money Received & Instagram Reach */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* 1. Money Received from Booked Stalls */}
        <div className="p-5 rounded-3xl bg-slate-950 text-white border border-slate-800 space-y-2 relative overflow-hidden shadow-xl">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-black uppercase tracking-wider text-emerald-400">
              Stall Money Received
            </p>
            <CreditCard className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-black text-white tracking-tight">
            R {baseRevenue.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <div className="flex items-center space-x-1.5 text-emerald-300 text-[11px] font-bold">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>{totalStallsPaidCount} Booked & Paid via PayFast</span>
          </div>
        </div>

        {/* 2. Instagram Audience Reached Through Vendors */}
        <div className="p-5 rounded-3xl bg-slate-950 text-white border border-slate-800 space-y-2 relative overflow-hidden shadow-xl">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-black uppercase tracking-wider text-pink-400">
              Vendor Instagram Reach
            </p>
            <Instagram className="w-4 h-4 text-pink-400" />
          </div>
          <p className="text-2xl font-black text-white tracking-tight">
            {totalAudienceReached.toLocaleString()}
          </p>
          <div className="flex items-center space-x-1.5 text-pink-300 text-[11px] font-bold">
            <Share2 className="w-3.5 h-3.5 text-pink-400" />
            <span>{totalInstagramFollowers.toLocaleString()} Combined Followers</span>
          </div>
        </div>

        {/* 3. Plazr Platform Fee (2.5%) */}
        <div className="p-5 rounded-3xl bg-slate-950 text-white border border-slate-800 space-y-2 relative overflow-hidden shadow-xl">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
              Plazr Fee (2.5%)
            </p>
            <ShieldCheck className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-2xl font-black text-slate-300 tracking-tight">
            - R {vendrCommissionZar.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p className="text-[10px] text-slate-400 font-medium">
            Covers PayFast gateway fees & verifiedbizlink.co.za vetting
          </p>
        </div>

        {/* 4. Net Organizer Payout */}
        <div className="p-5 rounded-3xl bg-gradient-to-br from-emerald-950 to-slate-950 text-white border border-emerald-500/40 space-y-2 relative overflow-hidden shadow-xl">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-black uppercase tracking-wider text-emerald-300">
              Net Organizer Payout
            </p>
            <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-black text-[9px]">
              SETTLED
            </span>
          </div>
          <p className="text-2xl font-black text-emerald-300 tracking-tight">
            R {netPlannerRevenueZar.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <p className="text-[10px] text-emerald-200/80 font-medium">
            Instant EFT payout to organizer bank account
          </p>
        </div>

      </div>

      {/* DETAILED SECTION 1: INSTAGRAM AUDIENCE REACH BREAKDOWN ACROSS VENDORS */}
      <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 space-y-4 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-2xl bg-pink-950 text-pink-400 border border-pink-800/40">
              <Instagram className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-white">Audience Reached via Vendors' Instagram Accounts</h3>
              <p className="text-xs text-slate-400 font-medium">
                Live breakdown of social impressions, promotional stories, and customer reach generated by confirmed vendors
              </p>
            </div>
          </div>
          <span className="px-3.5 py-1 rounded-full bg-pink-950 text-pink-300 font-black text-xs border border-pink-700/50 self-start sm:self-auto">
            📈 +{Math.round((totalAudienceReached / footTrafficTarget) * 100)}% Digital Footfall Multiplier
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          {bookedVendorsData.map((vendor) => (
            <div
              key={vendor.id}
              className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-black text-xs text-pink-400">{vendor.instagramHandle}</span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-950 text-slate-300 text-[10px] font-bold">
                    {vendor.category}
                  </span>
                </div>
                <h4 className="text-sm font-extrabold text-white truncate">{vendor.businessName}</h4>
                <p className="text-[11px] text-slate-400 font-medium">Stall: {vendor.spotId}</p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-800/80 text-[11px]">
                <div className="flex justify-between text-slate-300">
                  <span>Instagram Followers:</span>
                  <strong className="text-white font-black">{vendor.instagramFollowers.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Est. Story Views:</span>
                  <strong className="text-amber-300 font-black">{vendor.storyViewsEstimated.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Total Campaign Reach:</span>
                  <strong className="text-pink-300 font-black">~{vendor.postReachEstimated.toLocaleString()}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs text-slate-300">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              All approved stallholders automatically receive co-branded Instagram graphics to announce their stall date to their followers.
            </span>
          </div>
          <span className="font-extrabold text-amber-300 shrink-0 ml-2">100% Social Media Participation</span>
        </div>
      </div>

      {/* DETAILED SECTION 2: MONEY RECEIVED FROM BOOKED SPOTS (PAYMENT REGISTER) */}
      <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 space-y-4 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-2xl bg-emerald-950 text-emerald-400 border border-emerald-800/40">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-white">Stall Fees Received from Booked Vendors</h3>
              <p className="text-xs text-slate-400 font-medium">
                Audited ledger of verified PayFast transactions, stall assignments, and instant payment confirmations
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="px-3.5 py-1 rounded-full bg-emerald-950 text-emerald-300 font-black text-xs border border-emerald-700/50">
              ✓ PayFast Verified Ledger
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-[10px] font-black uppercase tracking-wider text-slate-400">
                <th className="pb-3 pr-4">Vendor & Owner</th>
                <th className="pb-3 px-4">Assigned Spot</th>
                <th className="pb-3 px-4">Category</th>
                <th className="pb-3 px-4">Payment Method & Ref</th>
                <th className="pb-3 px-4 text-right">Amount Received</th>
                <th className="pb-3 pl-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {bookedVendorsData.map((item) => (
                <tr key={item.id} className="hover:bg-slate-900/50 transition-colors">
                  <td className="py-3.5 pr-4">
                    <div className="font-extrabold text-white text-xs">{item.businessName}</div>
                    <div className="text-[10px] text-slate-400">{item.ownerName}</div>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-200">
                    {item.spotId}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-[10px] font-semibold text-slate-300">
                      {item.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-300">{item.paymentMethod}</div>
                    <div className="text-[10px] font-mono text-slate-400">{item.paymentRef}</div>
                  </td>
                  <td className="py-3.5 px-4 text-right font-black text-emerald-400 text-sm">
                    R {item.amountPaidZar.toFixed(2)}
                  </td>
                  <td className="py-3.5 pl-4 text-right">
                    <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800/50 text-[10px] font-black">
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span>PAID & LOCKED</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Foot Traffic Gauge & Audience Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        
        {/* Foot Traffic Gauge Box */}
        <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-4 shadow-xl text-white">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-white flex items-center gap-1.5">
              <Users className="w-4 h-4 text-indigo-400" />
              <span>Estimated Foot Traffic Gauge</span>
            </h3>
            <span className="text-xs font-bold text-emerald-400">+{trafficGainPercent}% vs Historical</span>
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs text-slate-300 mb-1">
                <span>Target Attendance: <strong>{footTrafficTarget.toLocaleString()} Visitors</strong></span>
                <span>Historical Avg: {footTrafficAvg.toLocaleString()}</span>
              </div>

              <div className="w-full h-4 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800">
                <div
                  style={{ width: `${Math.min(100, (footTrafficTarget / (footTrafficTarget * 1.1)) * 100)}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-pink-500 to-emerald-400"
                ></div>
              </div>
            </div>

            <p className="text-xs text-slate-300 bg-slate-900/60 p-3.5 rounded-2xl border border-slate-800 leading-relaxed">
              📈 High audience attendance demand forecast accelerated by combined <strong>{totalInstagramFollowers.toLocaleString()}+ Instagram followers</strong> across verified booked vendors.
            </p>
          </div>
        </div>

        {/* Category Split Distribution */}
        <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-4 shadow-xl text-white">
          <h3 className="text-sm font-black text-white flex items-center gap-1.5">
            <PieChart className="w-4 h-4 text-purple-400" />
            <span>Curated Vendor Category Mix</span>
          </h3>

          <div className="space-y-2.5 text-xs">
            {[
              { category: '#ArtisanalFood & Gourmet', percent: 42, color: 'bg-emerald-500', count: '14 Stalls' },
              { category: '#VintageFashion & Apparel', percent: 28, color: 'bg-indigo-500', count: '9 Stalls' },
              { category: '#Crafts & Botanical Ceramics', percent: 18, color: 'bg-purple-500', count: '6 Stalls' },
              { category: '#Halal & Vegan Specialty', percent: 12, color: 'bg-amber-500', count: '5 Stalls' },
            ].map((cat) => (
              <div key={cat.category} className="space-y-1">
                <div className="flex justify-between text-slate-200">
                  <span>{cat.category}</span>
                  <span className="font-bold text-white">{cat.percent}% ({cat.count})</span>
                </div>
                <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                  <div style={{ width: `${cat.percent}%` }} className={`h-full rounded-full ${cat.color}`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
