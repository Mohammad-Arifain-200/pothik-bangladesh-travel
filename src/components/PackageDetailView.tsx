import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  CreditCard,
  ExternalLink,
  Flag,
  HelpCircle,
  Map as MapIcon,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  Smartphone,
  Users,
  X,
} from 'lucide-react';
import { FAQS, PageType, TREK_PACKAGES, TrekPackage } from '../data/trekData';
import { getRoutePoints } from '../data/bangladeshCoords';
import { RouteLeafletMap } from './RouteLeafletMap';
import { AuthUser } from './Navbar';

interface PackageDetailViewProps {
  pkg: TrekPackage;
  user: AuthUser | null;
  onBack: () => void;
  onNavigate: (page: PageType) => void;
  onSelectPackage: (pkg: TrekPackage) => void;
}

type PaymentMethod = 'bkash' | 'nagad' | 'rocket' | 'card';

interface BatchOption {
  id: string;
  label: string;
  slotsText: string;
  isUrgent?: boolean;
}

const DEPARTURE_BATCHES: BatchOption[] = [
  { id: 'b1', label: 'Dec 12, 2026 – Dec 14', slotsText: '12 slots left' },
  { id: 'b2', label: 'Dec 26, 2026 – Dec 28', slotsText: 'Filling Fast (4 left)', isUrgent: true },
  { id: 'b3', label: 'Jan 09, 2027 – Jan 11', slotsText: '16 slots left' },
];

export const PackageDetailView: React.FC<PackageDetailViewProps> = ({
  pkg,
  user,
  onBack,
  onNavigate,
  onSelectPackage,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'itinerary' | 'map' | 'amenities' | 'faqs'>('overview');
  const [selectedCity, setSelectedCity] = useState<string>(pkg.departureCities[0] || 'Dhaka');
  const [selectedBatch, setSelectedBatch] = useState<BatchOption>(DEPARTURE_BATCHES[0]);
  const [travellers, setTravellers] = useState<number>(2);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);

  // Payment Checkout Modal State
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('bkash');
  const [fullName, setFullName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || '');
  const [walletNumber, setWalletNumber] = useState('');
  const [trxId, setTrxId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const overviewRef = useRef<HTMLDivElement | null>(null);
  const itineraryRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<HTMLDivElement | null>(null);
  const amenitiesRef = useRef<HTMLDivElement | null>(null);
  const faqsRef = useRef<HTMLDivElement | null>(null);

  const siblingPhotos = useMemo(() => {
    const sameDivision = TREK_PACKAGES.filter(
      (item) => item.category === pkg.category && item.slug !== pkg.slug
    ).slice(0, 2);
    return [pkg, ...sameDivision];
  }, [pkg]);

  const activePhotoItem = siblingPhotos[activePhotoIndex] || pkg;
  const routePoints = useMemo(
    () => getRoutePoints(pkg.slug, selectedCity),
    [pkg.slug, selectedCity]
  );

  const totalAmount = pkg.price * travellers;

  const scrollToSection = (tab: typeof activeTab) => {
    setActiveTab(tab);
    const map = {
      overview: overviewRef.current,
      itinerary: itineraryRef.current,
      map: mapRef.current,
      amenities: amenitiesRef.current,
      faqs: faqsRef.current,
    };
    map[tab]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenCheckout = () => {
    if (user) {
      if (!fullName) setFullName(user.name);
      if (!email) setEmail(user.email);
      if (!phone && user.phone) setPhone(user.phone);
    }
    setErrorMsg('');
    setConfirmedRef(null);
    setCheckoutOpen(true);
  };

  const handleConfirmPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !email.includes('@')) {
      setErrorMsg('Please enter traveler name, valid phone number, and email address.');
      return;
    }
    if (paymentMethod === 'card') {
      if (cardNumber.replace(/\s+/g, '').length < 12 || !cardExpiry.trim() || cardCvv.length < 3) {
        setErrorMsg('Please enter valid card details.');
        return;
      }
    } else if (walletNumber.trim().length < 10) {
      setErrorMsg(`Please enter a valid ${paymentMethod.toUpperCase()} account number.`);
      return;
    }

    setErrorMsg('');
    const refCode = `PTH-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedRef(refCode);
  };

  const paymentMethods: { id: PaymentMethod; name: string; sub: string; badgeClass: string }[] = [
    { id: 'bkash', name: 'bKash', sub: 'Mobile Wallet', badgeClass: 'bg-pink-600 text-white' },
    { id: 'nagad', name: 'Nagad', sub: 'Digital Payment', badgeClass: 'bg-orange-500 text-white' },
    { id: 'rocket', name: 'Rocket', sub: 'DBBL Mobile', badgeClass: 'bg-purple-700 text-white' },
    { id: 'card', name: 'Card', sub: 'Visa / MasterCard', badgeClass: 'bg-slate-900 text-white' },
  ];

  const googleMapsStartUrl = `https://www.google.com/maps/search/?api=1&query=${routePoints.start.lat},${routePoints.start.lng}`;
  const googleMapsEndUrl = `https://www.google.com/maps/search/?api=1&query=${routePoints.end.lat},${routePoints.end.lng}`;

  return (
    <div className="bg-slate-50/60 min-h-screen pb-16">
      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-4">
          <nav className="flex items-center gap-1.5 text-xs text-slate-500 min-w-0" aria-label="Breadcrumb">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-sky-600 cursor-pointer shrink-0"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <button
              type="button"
              onClick={() => onNavigate('packages')}
              className="hover:text-sky-600 cursor-pointer shrink-0"
            >
              Packages
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="font-semibold text-slate-900 truncate">{pkg.title}</span>
          </nav>

          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-7">
        {/* Header Metadata & Title Block (Matching Screenshot 1) */}
        <div className="mb-6">
          <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-bold tracking-wider uppercase mb-2">
            <span className="px-2.5 py-0.5 rounded bg-sky-100 text-sky-700">
              BANGLADESH-TRIP
            </span>
            <span className="px-2.5 py-0.5 rounded bg-amber-100 text-amber-800">
              {pkg.difficulty}
            </span>
            <span className="px-2.5 py-0.5 rounded bg-slate-200/80 text-slate-700">
              {pkg.duration}
            </span>
            <span className="text-slate-400 font-normal">&middot;</span>
            <span className="text-slate-600 normal-case font-semibold">{pkg.category}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {pkg.title}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 max-w-3xl">
            {pkg.tagline} &mdash; Located in {pkg.district}, {pkg.category}.
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2.5 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 font-medium">
              <Users className="w-3.5 h-3.5 text-sky-500" />
              Age: <strong className="text-slate-900">{pkg.ageGroup}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>{pkg.gender}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 font-medium">
              <MapPin className="w-3.5 h-3.5 text-sky-500" />
              <span>District: {pkg.district}</span>
            </span>
          </div>
        </div>

        {/* Hero Photo Gallery Strip (Matching Screenshot 1) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 mb-6">
          <div className="lg:col-span-8 relative h-[280px] sm:h-[400px] rounded-2xl overflow-hidden bg-slate-900 shadow-md border border-slate-200">
            <img
              src={activePhotoItem.image}
              alt={`${activePhotoItem.title} view`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/15" />
            <div className="absolute bottom-4 left-5 right-5 text-white">
              <span className="block text-[10px] font-bold uppercase tracking-widest text-sky-300 tabular-nums">
                PHOTO {activePhotoIndex + 1} OF {siblingPhotos.length}
              </span>
              <p className="font-display text-lg sm:text-xl font-bold leading-snug">
                {activePhotoItem.title} &mdash; {activePhotoItem.district}
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 flex lg:flex-col gap-3">
            {siblingPhotos.map((item, idx) => {
              const isSelected = idx === activePhotoIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActivePhotoIndex(idx)}
                  className={`relative flex-1 h-24 sm:h-28 lg:h-auto lg:min-h-[100px] rounded-xl overflow-hidden border-2 transition-all cursor-pointer text-left ${
                    isSelected
                      ? 'border-sky-500 ring-2 ring-sky-500/20 shadow-md'
                      : 'border-white hover:border-sky-300 opacity-85 hover:opacity-100'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                  <div className="absolute bottom-2 left-2.5 right-2.5 text-white">
                    <p className="text-xs font-bold truncate">{item.title}</p>
                    <p className="text-[10px] text-slate-200 truncate">{item.district}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section Tabs Row */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-6 border-b border-slate-200">
          {[
            { id: 'overview' as const, label: 'Overview', icon: Compass },
            { id: 'itinerary' as const, label: 'Itinerary', icon: Calendar },
            { id: 'map' as const, label: 'Route Map', icon: MapIcon },
            { id: 'amenities' as const, label: 'Amenities & Gear', icon: ShieldCheck },
            { id: 'faqs' as const, label: 'FAQs & Policies', icon: HelpCircle },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => scrollToSection(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-sky-700 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-sky-300'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Two-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Content Column (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* About This Adventure */}
            <div
              ref={overviewRef}
              className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-xs scroll-mt-24"
            >
              <h2 className="font-display text-lg font-bold text-slate-900 mb-2">
                About This Adventure
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{pkg.description}</p>

              <div className="mt-5 pt-5 border-t border-slate-100">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Key Destination Highlights
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {pkg.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 rounded-xl bg-slate-50 border border-slate-100 p-3 text-xs sm:text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Day Wise Itinerary */}
            <div
              ref={itineraryRef}
              className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-xs scroll-mt-24"
            >
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-sky-600" />
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Day Wise Itinerary
                </h2>
              </div>

              <div className="space-y-3">
                {pkg.itinerary.map((step, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-4 rounded-xl bg-slate-50/80 border border-slate-200/70 p-4"
                  >
                    <div className="px-2.5 py-1 rounded-lg bg-sky-100 text-sky-700 text-xs font-bold tabular-nums shrink-0 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{step.time}</span>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Checkpoint {idx + 1}
                      </p>
                      <p className="text-sm font-medium text-slate-800 mt-0.5">{step.activity}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Route Map & Starting Location */}
            <div
              ref={mapRef}
              className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-xs space-y-5 scroll-mt-24"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-sky-600" />
                    <h2 className="font-display text-lg font-bold text-slate-900">
                      Route Map &amp; Starting Location
                    </h2>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Visualizing 2 Checkpoints from {selectedCity} Hub to {pkg.title}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-bold tabular-nums">
                  2 Checkpoints
                </span>
              </div>

              <RouteLeafletMap
                startLat={routePoints.start.lat}
                startLng={routePoints.start.lng}
                startLabel={routePoints.start.label}
                endLat={routePoints.end.lat}
                endLng={routePoints.end.lng}
                endLabel={`${pkg.title}, ${pkg.district}`}
              />

              {/* Sequential Route Checkpoints Card */}
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <span>Sequential Route Checkpoints</span>
                  <span>Step-By-Step Flow</span>
                </div>

                {/* Step 1 */}
                <div className="rounded-xl bg-white border border-slate-200/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <Flag className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-bold">
                        <span className="text-slate-400">STEP 1</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700">
                          START BASE HUB
                        </span>
                      </div>
                      <p className="text-sm font-bold text-slate-900 mt-0.5">
                        {routePoints.start.label}
                      </p>
                      <p className="text-xs text-slate-500">Departure Base</p>
                    </div>
                  </div>
                  <div className="sm:text-right space-y-1.5">
                    <p className="text-[11px] font-mono text-slate-400 tabular-nums">
                      GPS: {routePoints.start.lat.toFixed(3)}&deg;, {routePoints.start.lng.toFixed(3)}&deg;
                    </p>
                    <a
                      href={googleMapsStartUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-semibold text-sky-700 hover:bg-sky-50 transition-colors"
                    >
                      <span>Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="rounded-xl bg-white border border-slate-200/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-bold">
                        <span className="text-slate-400">STEP 2</span>
                        <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700">
                          DESTINATION POINT
                        </span>
                      </div>
                      <p className="text-sm font-bold text-slate-900 mt-0.5">{pkg.title}</p>
                      <p className="text-xs text-slate-500">
                        {pkg.district}, {pkg.category}
                      </p>
                    </div>
                  </div>
                  <div className="sm:text-right space-y-1.5">
                    <p className="text-[11px] font-mono text-slate-400 tabular-nums">
                      GPS: {routePoints.end.lat.toFixed(3)}&deg;, {routePoints.end.lng.toFixed(3)}&deg;
                    </p>
                    <a
                      href={googleMapsEndUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-semibold text-sky-700 hover:bg-sky-50 transition-colors"
                    >
                      <span>Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Amenities & Gear */}
            <div
              ref={amenitiesRef}
              className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-xs scroll-mt-24"
            >
              <h2 className="font-display text-lg font-bold text-slate-900 mb-3">
                Amenities &amp; Included Support
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pkg.inclusions.map((inc, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl bg-slate-50 border border-slate-100 p-3 text-xs sm:text-sm text-slate-700"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs & Policies */}
            <div
              ref={faqsRef}
              className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-xs scroll-mt-24"
            >
              <h2 className="font-display text-lg font-bold text-slate-900 mb-3">
                FAQs &amp; Travel Policies
              </h2>
              <div className="space-y-3">
                {FAQS.slice(0, 4).map((faq) => (
                  <div key={faq.id} className="rounded-xl bg-slate-50 border border-slate-100 p-4">
                    <p className="text-sm font-bold text-slate-900">{faq.question}</p>
                    <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Explore Nearby in Same Division */}
            {siblingPhotos.length > 1 && (
              <div className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-xs">
                <h2 className="font-display text-base font-bold text-slate-900 mb-3">
                  More Destinations in {pkg.category}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {siblingPhotos.slice(1).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActivePhotoIndex(0);
                        onSelectPackage(item);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="flex items-center gap-3 p-2.5 rounded-xl border border-slate-200 hover:border-sky-300 bg-slate-50/70 hover:bg-sky-50/40 text-left transition-colors cursor-pointer"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-16 h-14 rounded-lg object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">{item.title}</p>
                        <p className="text-xs text-slate-500 truncate">
                          {item.district} &middot; ৳{item.price.toLocaleString('en-BD')}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sticky Booking Sidebar (4 cols, Matching Screenshot 1) */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-white border border-slate-200 shadow-lg p-5 sm:p-6 sticky top-24 space-y-5">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                  BEST PRICE GUARANTEED
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-3xl font-extrabold text-sky-700 tabular-nums">
                    ৳{pkg.price.toLocaleString('en-BD')}
                  </span>
                  <span className="text-xs text-slate-500">/ person</span>
                </div>
              </div>

              {/* Departure Hub Selector */}
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Select Departure Hub
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {pkg.departureCities.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => setSelectedCity(city)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors ${
                        selectedCity === city
                          ? 'bg-sky-600 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      <MapPin className="w-3 h-3" />
                      <span>{city}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Departure Batch Selector */}
              <div>
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                  <span>Select Departure Batch</span>
                  <span className="px-2 py-0.5 rounded bg-sky-50 text-sky-700 normal-case">
                    {DEPARTURE_BATCHES.length} Batches
                  </span>
                </div>

                <div className="space-y-2">
                  {DEPARTURE_BATCHES.map((batch) => {
                    const active = selectedBatch.id === batch.id;
                    return (
                      <button
                        key={batch.id}
                        type="button"
                        onClick={() => setSelectedBatch(batch)}
                        className={`w-full rounded-xl border p-3 text-left transition-all cursor-pointer ${
                          active
                            ? 'border-sky-500 bg-sky-50/40 ring-1 ring-sky-500/30'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-sky-600" />
                            {batch.label}
                          </span>
                          <span className="text-sky-700 tabular-nums">
                            ৳{pkg.price.toLocaleString('en-BD')}
                          </span>
                        </div>
                        <div className="mt-1.5 flex items-center justify-between text-[11px]">
                          <span className="text-slate-400 uppercase font-semibold">Status</span>
                          <span
                            className={`px-2 py-0.5 rounded font-semibold ${
                              batch.isUrgent
                                ? 'bg-amber-50 text-amber-700'
                                : 'bg-emerald-50 text-emerald-700'
                            }`}
                          >
                            {batch.slotsText}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Number of Travelers Stepper */}
              <div>
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                  <span>Number of Travelers</span>
                  <span className="normal-case font-medium text-slate-400">Max: 12 slots</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2">
                  <span className="text-xs font-medium text-slate-600">Travelers / Peoples:</span>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setTravellers((t) => Math.max(1, t - 1))}
                      aria-label="Decrease travelers"
                      className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-bold text-slate-900 tabular-nums w-5 text-center">
                      {travellers}
                    </span>
                    <button
                      type="button"
                      onClick={() => setTravellers((t) => Math.min(12, t + 1))}
                      aria-label="Increase travelers"
                      className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Total & Proceed CTA */}
              <div className="pt-3 border-t border-slate-100 space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-medium text-slate-600">Estimated Total:</span>
                  <span className="font-display text-xl font-extrabold text-sky-700 tabular-nums">
                    ৳{totalAmount.toLocaleString('en-BD')}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleOpenCheckout}
                  className="w-full py-3.5 px-4 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-sm font-bold shadow-md shadow-sky-700/20 transition-colors cursor-pointer"
                >
                  Proceed to Book ({travellers} {travellers === 1 ? 'Traveler' : 'Travelers'})
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment & Checkout Modal */}
      {checkoutOpen && (
        <div
          className="fixed inset-0 z-[120] bg-slate-950/70 backdrop-blur-xs flex items-start sm:items-center justify-center p-4 overflow-y-auto"
          onClick={() => setCheckoutOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden my-auto"
          >
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                  Pothik Secure Checkout
                </p>
                <h3 className="font-display text-lg font-bold">{pkg.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                aria-label="Close payment modal"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {confirmedRef ? (
              <div className="p-6 sm:p-8 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="font-display text-2xl font-extrabold text-slate-900">
                    Booking &amp; Payment Confirmed!
                  </h4>
                  <p className="text-xs font-mono font-bold text-sky-600 mt-1">
                    Booking Reference: {confirmedRef}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-left text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Destination:</span>
                    <span className="font-bold text-slate-900">{pkg.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Departure Hub &amp; Batch:</span>
                    <span className="font-semibold text-slate-900">
                      {selectedCity} &middot; {selectedBatch.label}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Traveler:</span>
                    <span className="font-semibold text-slate-900">
                      {fullName} ({travellers} pax)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Payment Method:</span>
                    <span className="font-bold uppercase text-emerald-700">{paymentMethod}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-slate-200 text-sm">
                    <span className="font-bold text-slate-700">Total Paid:</span>
                    <span className="font-extrabold text-sky-700 tabular-nums">
                      ৳{totalAmount.toLocaleString('en-BD')}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setCheckoutOpen(false)}
                  className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmPayment} className="p-6 space-y-4">
                <div className="rounded-xl bg-sky-50/70 border border-sky-200/80 px-4 py-3 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-slate-900">{selectedBatch.label}</p>
                    <p className="text-slate-600">
                      From {selectedCity} &middot; {travellers} Traveler(s)
                    </p>
                  </div>
                  <span className="font-display text-lg font-extrabold text-sky-700 tabular-nums">
                    ৳{totalAmount.toLocaleString('en-BD')}
                  </span>
                </div>

                {/* Traveler Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Lead Traveler Name
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Arifur Rahman"
                      required
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 1711-000000"
                      required
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      required
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                {/* Payment Method Selection */}
                <div>
                  <span className="block text-xs font-semibold text-slate-700 mb-2">
                    Select Payment Method
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {paymentMethods.map((m) => {
                      const active = paymentMethod === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setPaymentMethod(m.id)}
                          className={`rounded-xl border p-2.5 text-center transition-all cursor-pointer ${
                            active
                              ? 'border-sky-500 bg-sky-50/50 ring-2 ring-sky-500/20'
                              : 'border-slate-200 hover:border-slate-300 bg-white'
                          }`}
                        >
                          <span
                            className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold ${m.badgeClass}`}
                          >
                            {m.name}
                          </span>
                          <span className="block text-[10px] text-slate-500 mt-1">{m.sub}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Method-Specific Inputs */}
                {paymentMethod === 'card' ? (
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                      <CreditCard className="w-4 h-4 text-sky-600" />
                      <span>Visa / Mastercard / Amex</span>
                    </div>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="Card Number (e.g. 4532 •••• •••• 8910)"
                      required
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs focus:outline-none focus:border-sky-500 tabular-nums"
                    />
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM / YY"
                        required
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs focus:outline-none focus:border-sky-500 tabular-nums"
                      />
                      <input
                        type="password"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="CVV"
                        maxLength={4}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs focus:outline-none focus:border-sky-500 tabular-nums"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                      <span className="inline-flex items-center gap-1.5">
                        <Smartphone className="w-4 h-4 text-sky-600" />
                        <span>{paymentMethod.toUpperCase()} Merchant: 01711-004529</span>
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="tel"
                        value={walletNumber}
                        onChange={(e) => setWalletNumber(e.target.value)}
                        placeholder={`Your ${paymentMethod.toUpperCase()} No. (01XXX...)`}
                        required
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs focus:outline-none focus:border-sky-500 tabular-nums"
                      />
                      <input
                        type="text"
                        value={trxId}
                        onChange={(e) => setTrxId(e.target.value)}
                        placeholder="TrxID (Optional for instant pay)"
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs focus:outline-none focus:border-sky-500 uppercase"
                      />
                    </div>
                  </div>
                )}

                {errorMsg && (
                  <p className="text-xs font-medium text-rose-600">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold shadow-md shadow-sky-600/20 transition-colors cursor-pointer"
                >
                  Pay ৳{totalAmount.toLocaleString('en-BD')} &amp; Confirm Booking
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
