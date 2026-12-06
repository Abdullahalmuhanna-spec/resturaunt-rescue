import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ArrowLeft,
  Search,
  ShoppingBag,
  Sparkles,
  X,
  Flame,
  Dumbbell,
  RotateCcw,
  Utensils,
  Pizza,
  Sandwich,
  Salad,
  CupSoda,
  Cookie,
  Coffee,
  MapPin,
  Clock,
  ExternalLink,
  ChevronDown,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import {
  ZERO_CARB_MENU_ITEMS,
  ZERO_CARB_CATEGORIES,
  ZERO_CARB_LOGO_URL,
  ZeroCarbMenuItem,
  ZeroCarbCategoryId,
  CartItem,
} from '../../data/zeroCarbMenuData';
import { AUDIT_SUMMARY } from '../../data/zeroCarbAuditRegistry';
import { ZeroCarbCard } from './ZeroCarbCard';
import { ZeroCarbModal } from './ZeroCarbModal';
import { ZeroCarbCartDrawer } from './ZeroCarbCartDrawer';
import { ZeroCarbAuditModal } from './ZeroCarbAuditModal';

interface ZeroCarbMenuExperienceProps {
  onBackToOurWork: () => void;
}

export const ZeroCarbMenuExperience: React.FC<ZeroCarbMenuExperienceProps> = ({
  onBackToOurWork,
}) => {
  // Category & Filter States
  const [selectedCategory, setSelectedCategory] = useState<ZeroCarbCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isHighProteinOnly, setIsHighProteinOnly] = useState(false);
  const [maxCalories, setMaxCalories] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<'featured' | 'price_asc' | 'price_desc' | 'protein_desc'>('featured');

  // Detail Modal State
  const [selectedItemForModal, setSelectedItemForModal] = useState<ZeroCarbMenuItem | null>(null);

  // Cart State (Persisted in localStorage, sanitized against legacy item schema)
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('zerocarb_cart');
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (entry) => entry && entry.menuItem && typeof entry.menuItem.id === 'string' && entry.menuItem.id.startsWith('zc_')
      );
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);

  const categoriesRef = useRef<HTMLDivElement>(null);

  // Featured hero cards lookup directly from canonical verified menu data
  const heroSpotlights = useMemo(() => {
    const findById = (talabatId: number) => ZERO_CARB_MENU_ITEMS.find((i) => i.talabatId === talabatId);
    return [
      findById(3552353971), // Keto Energy Pizza
      findById(3552353953), // Beef Guacamole bowl
      findById(3552354063), // Zero Carb Burger
      findById(3552353952), // Mango Salmon Bowl
    ].filter((i): i is ZeroCarbMenuItem => Boolean(i));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('zerocarb_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cartItems]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleScrollToMenu = () => {
    if (categoriesRef.current) {
      categoriesRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Filtered & Sorted Items
  const filteredItems = useMemo(() => {
    return ZERO_CARB_MENU_ITEMS.filter((item) => {
      if (selectedCategory === 'new_featured') {
        if (!item.isNewFeatured) return false;
      } else if (selectedCategory !== 'all') {
        if (item.category !== selectedCategory) return false;
      }

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = item.nameEn.toLowerCase().includes(query);
        const matchesArabic = item.nameAr.includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesTags = item.tags.some((t) => t.toLowerCase().includes(query));
        const matchesCat = item.categoryLabel.toLowerCase().includes(query);
        if (!matchesName && !matchesArabic && !matchesDesc && !matchesTags && !matchesCat) {
          return false;
        }
      }

      if (isHighProteinOnly) {
        if (!item.macros || item.macros.protein < 30) return false;
      }

      if (maxCalories !== null) {
        if (!item.macros || item.macros.calories > maxCalories) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price_asc') {
        const pa = a.priceKD ?? Number.POSITIVE_INFINITY;
        const pb = b.priceKD ?? Number.POSITIVE_INFINITY;
        return pa - pb;
      }
      if (sortBy === 'price_desc') {
        const pa = a.priceKD ?? -1;
        const pb = b.priceKD ?? -1;
        return pb - pa;
      }
      if (sortBy === 'protein_desc') {
        const pa = a.macros?.protein ?? -1;
        const pb = b.macros?.protein ?? -1;
        return pb - pa;
      }
      if (a.isSignature && !b.isSignature) return -1;
      if (!a.isSignature && b.isSignature) return 1;
      if (a.isNewFeatured && !b.isNewFeatured) return -1;
      if (!a.isNewFeatured && b.isNewFeatured) return 1;
      return 0;
    });
  }, [selectedCategory, searchQuery, isHighProteinOnly, maxCalories, sortBy]);

  const activeFiltersCount =
    (selectedCategory !== 'all' ? 1 : 0) +
    (isHighProteinOnly ? 1 : 0) +
    (maxCalories !== null ? 1 : 0) +
    (sortBy !== 'featured' ? 1 : 0);

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setIsHighProteinOnly(false);
    setMaxCalories(null);
    setSortBy('featured');
  };

  const totalCartCount = useMemo(() => {
    return cartItems.reduce((acc, curr) => acc + curr.quantity, 0);
  }, [cartItems]);

  const handleAddToCart = (item: ZeroCarbMenuItem, quantity = 1, options?: { [key: string]: string }) => {
    let extraCost = 0;
    if (options && item.customizations) {
      item.customizations.forEach((c) => {
        const chosen = options[c.id];
        const match = c.options.find((opt) => opt.label === chosen);
        if (match?.extraPriceKD) {
          extraCost += match.extraPriceKD;
        }
      });
    }

    const unitPrice = item.priceKD !== null ? item.priceKD + extraCost : null;
    const cartId = `${item.id}-${JSON.stringify(options || {})}`;

    setCartItems((prev) => {
      const existingIdx = prev.findIndex((i) => i.cartId === cartId);
      if (existingIdx >= 0) {
        const updated = [...prev];
        const newQty = updated[existingIdx].quantity + quantity;
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: newQty,
          itemTotalKD: unitPrice !== null ? unitPrice * newQty : null,
        };
        return updated;
      }
      return [
        ...prev,
        {
          cartId,
          menuItem: item,
          quantity,
          selectedOptions: options,
          unitPriceKD: unitPrice,
          itemTotalKD: unitPrice !== null ? unitPrice * quantity : null,
        },
      ];
    });

    if (selectedItemForModal) {
      setSelectedItemForModal(null);
    }
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (cartId: string, delta: number) => {
    setCartItems((prev) => {
      return prev
        .map((item) => {
          if (item.cartId === cartId) {
            const nextQty = item.quantity + delta;
            if (nextQty <= 0) return null;
            return {
              ...item,
              quantity: nextQty,
              itemTotalKD: item.unitPriceKD !== null ? item.unitPriceKD * nextQty : null,
            };
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveItem = (cartId: string) => {
    setCartItems((prev) => prev.filter((i) => i.cartId !== cartId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const getCategoryIcon = (id: ZeroCarbCategoryId) => {
    switch (id) {
      case 'new_featured':
        return <Sparkles className="w-3.5 h-3.5" />;
      case 'keto_pizza':
      case 'pizza':
        return <Pizza className="w-3.5 h-3.5" />;
      case 'burgers':
      case 'sandwiches':
        return <Sandwich className="w-3.5 h-3.5" />;
      case 'salads':
      case 'bowls':
        return <Salad className="w-3.5 h-3.5" />;
      case 'coffee_cold':
        return <Coffee className="w-3.5 h-3.5" />;
      case 'smoothies':
      case 'protein_shakes':
      case 'soft_drinks':
      case 'drinks':
        return <CupSoda className="w-3.5 h-3.5" />;
      case 'snacks':
      case 'ice_cream':
      case 'dessert':
        return <Cookie className="w-3.5 h-3.5" />;
      default:
        return <Utensils className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#18181B] font-sans antialiased selection:bg-[#EA580C]/20 selection:text-[#EA580C]">
      {/* 1. TOP BRAND / AGENCY RETURN BAR */}
      <nav className="sticky top-0 z-40 bg-[#14171A] text-white px-4 sm:px-8 py-3 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onBackToOurWork}
            className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Our Work</span>
          </button>

          <div className="hidden sm:flex items-center gap-2.5 text-xs text-white/70 border-l border-white/15 pl-4">
            <img
              src={ZERO_CARB_LOGO_URL}
              alt="Zero Carb Kuwait official logo"
              className="w-7 h-7 rounded-md object-cover border border-white/20 bg-black"
            />
            <span>Interactive Menu Showcase</span>
            <span className="text-white/40">/</span>
            <span className="text-white font-bold">Zero Carb Kuwait</span>
          </div>
        </div>

        {/* Right Nav Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setIsAuditModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-bold transition-all cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">Photo Audit ({AUDIT_SUMMARY.verifiedCount}/{AUDIT_SUMMARY.totalAudited})</span>
            <span className="sm:hidden">Audit</span>
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-[#EA580C] hover:bg-[#D9480F] text-white font-bold text-xs sm:text-sm transition-all shadow-xs cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden xs:inline">Order Tray</span>
            <span className="bg-[#18181B] text-white text-xs font-black px-1.5 py-0.5 rounded-full min-w-5 text-center">
              {totalCartCount}
            </span>
          </button>
        </div>
      </nav>

      {/* 2. OFFICIAL ZERO CARB MENU HEADER */}
      <header className="relative bg-[#FFFFFF] border-b border-[#1A1D20]/10 px-4 sm:px-8 pt-8 pb-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Official Logo, Brand Title & Real Info */}
            <div className="lg:col-span-7 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF9F5] border border-[#EA580C]/25 text-[#EA580C] text-xs font-bold uppercase tracking-wider">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{AUDIT_SUMMARY.totalAudited} Official Menu Items · {AUDIT_SUMMARY.verifiedCount} Verified Photos</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 aspect-square rounded-2xl overflow-hidden bg-black border border-[#18181B]/15 shadow-sm shrink-0">
                  <img
                    src={ZERO_CARB_LOGO_URL}
                    alt="Zero Carb Kuwait official brand logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#18181B]">
                      ZERO CARB
                    </h1>
                    <span className="text-xl sm:text-3xl font-light text-[#71717A]" dir="rtl">
                      مطعم زيرو كارب
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#EA580C] tracking-wide uppercase pt-1">
                    Healthy Bowls, Keto Chicken-Crust Pizzas, Burgers &amp; Shakes
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#52525B] leading-relaxed max-w-2xl">
                Browse Zero Carb Kuwait&apos;s complete official menu across 26 real categories—from chicken-dough keto pizzas and healthy rice bowls to grilled mains, low-carb burgers, protein shakes, and sugar-free frozen yogurt.
              </p>

              {/* Branch & Source Strip */}
              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#71717A]">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#EA580C]" />
                  <span>Kuwait · Branches across Jabriya, Riggae, Mahboula, Jahra &amp; City</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#18181B]" />
                  <span>Currency: Kuwaiti Dinars (KD)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ExternalLink className="w-3.5 h-3.5 text-[#EA580C]" />
                  <a
                    href="https://www.talabat.com/kuwait/restaurant/604114/zero-carb"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#EA580C] underline underline-offset-2 font-medium"
                  >
                    Official Talabat Menu
                  </a>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleScrollToMenu}
                  className="px-6 py-3.5 rounded-xl bg-[#18181B] hover:bg-[#EA580C] text-white text-xs sm:text-sm font-bold transition-all shadow-md flex items-center gap-2 cursor-pointer group"
                >
                  <span>Explore {ZERO_CARB_MENU_ITEMS.length} Dishes</span>
                  <ChevronDown className="w-4 h-4 text-[#EA580C] group-hover:text-white transition-transform group-hover:translate-y-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsAuditModalOpen(true)}
                  className="px-5 py-3.5 rounded-xl bg-[#FAF9F5] hover:bg-[#E8F1EB] border border-emerald-600/30 text-emerald-900 text-xs sm:text-sm font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>View Photo Verification Registry</span>
                </button>
              </div>
            </div>

            {/* Right Column: Uniform 1:1 Aspect-Square Verified Spotlight Grid */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {heroSpotlights.map((dish) => (
                <button
                  key={dish.id}
                  type="button"
                  onClick={() => setSelectedItemForModal(dish)}
                  className="relative aspect-square rounded-2xl overflow-hidden border border-[#1A1D20]/10 shadow-sm group cursor-pointer text-left bg-[#F4F4F0]"
                >
                  {dish.image && (
                    <img
                      src={dish.image}
                      alt={dish.nameEn}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute top-2.5 left-2.5">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[#18181B] bg-white/95 px-2 py-0.5 rounded">
                      {dish.categoryLabel}
                    </span>
                  </div>
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                    <p className="text-xs font-bold leading-snug line-clamp-1">{dish.nameEn}</p>
                    <p className="text-[10px] text-white/85 font-semibold">
                      {dish.priceKD !== null ? `${dish.priceKD.toFixed(3)} KD` : 'Price by size'}
                      {dish.macros ? ` · ${dish.macros.protein}g Protein` : ''}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* 3. INTERACTIVE CONTROLS & CATEGORY BAR */}
      <div
        ref={categoriesRef}
        id="menu-categories"
        className="sticky top-[52px] z-30 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#1A1D20]/10 py-3.5 px-4 sm:px-8 shadow-xs"
      >
        <div className="max-w-7xl mx-auto space-y-3">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes in English or Arabic..."
                className="w-full pl-10 pr-9 py-2 rounded-xl bg-[#FAF9F5] border border-[#1A1D20]/15 text-sm text-[#18181B] placeholder-[#71717A]/70 focus:outline-none focus:border-[#EA580C] transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-[#18181B] cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Nutrition & Sorting Filters */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
              <button
                type="button"
                onClick={() => setIsHighProteinOnly(!isHighProteinOnly)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border whitespace-nowrap cursor-pointer ${
                  isHighProteinOnly
                    ? 'bg-[#18181B] text-white border-[#18181B]'
                    : 'bg-[#FAF9F5] text-[#18181B] border-[#1A1D20]/15 hover:bg-[#F0EEE9]'
                }`}
              >
                <Dumbbell className={`w-3.5 h-3.5 ${isHighProteinOnly ? 'text-[#EA580C]' : 'text-[#71717A]'}`} />
                <span>High Protein (30g+)</span>
              </button>

              <button
                type="button"
                onClick={() => setMaxCalories(maxCalories === 450 ? null : 450)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border whitespace-nowrap cursor-pointer ${
                  maxCalories === 450
                    ? 'bg-[#18181B] text-white border-[#18181B]'
                    : 'bg-[#FAF9F5] text-[#18181B] border-[#1A1D20]/15 hover:bg-[#F0EEE9]'
                }`}
              >
                <Flame className={`w-3.5 h-3.5 ${maxCalories === 450 ? 'text-[#EA580C]' : 'text-[#71717A]'}`} />
                <span>Under 450 kcal</span>
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'featured' | 'price_asc' | 'price_desc' | 'protein_desc')}
                aria-label="Sort dishes"
                className="bg-[#FAF9F5] text-[#18181B] text-xs font-semibold px-3 py-1.5 rounded-lg border border-[#1A1D20]/15 focus:outline-none focus:border-[#EA580C] cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="protein_desc">Sort: Highest Protein</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>

              {activeFiltersCount > 0 && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 text-xs font-semibold transition-colors cursor-pointer"
                  title="Clear all filters"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span className="hidden xs:inline">Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Horizontal Category Navigation */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-left">
            {ZERO_CARB_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              const count =
                cat.id === 'all'
                  ? ZERO_CARB_MENU_ITEMS.length
                  : cat.id === 'new_featured'
                  ? ZERO_CARB_MENU_ITEMS.filter((i) => i.isNewFeatured).length
                  : ZERO_CARB_MENU_ITEMS.filter((i) => i.category === cat.id).length;

              if (count === 0 && cat.id !== 'all') return null;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#18181B] text-white shadow-xs'
                      : 'bg-[#FAF9F5] text-[#18181B] hover:bg-[#F0EEE9] border border-[#1A1D20]/10'
                  }`}
                >
                  <span className={isActive ? 'text-[#EA580C]' : 'text-[#71717A]'}>
                    {getCategoryIcon(cat.id)}
                  </span>
                  <span>{cat.labelEn}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                      isActive ? 'bg-[#EA580C] text-white' : 'bg-[#E4E4E7] text-[#71717A]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. MAIN PRODUCT CARDS DISPLAY (Uniform 1:1 Square Grid) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#71717A] mb-6 pb-3 border-b border-[#1A1D20]/10">
          <div>
            Showing <strong className="text-[#18181B] font-bold">{filteredItems.length}</strong> dishes
            {selectedCategory !== 'all' && (
              <span>
                {' '}in <strong className="text-[#EA580C]">{ZERO_CARB_CATEGORIES.find((c) => c.id === selectedCategory)?.labelEn}</strong>
              </span>
            )}
            {searchQuery && (
              <span> matching &ldquo;<strong className="text-[#18181B]">{searchQuery}</strong>&rdquo;</span>
            )}
          </div>

          <div className="text-[11px] text-[#71717A]">
            Uniform 1:1 Square Dish Photography · Prices in <strong className="text-[#18181B]">KD</strong>
          </div>
        </div>

        {filteredItems.length === 0 && (
          <div className="py-20 text-center max-w-md mx-auto space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-white border border-[#1A1D20]/10 flex items-center justify-center mx-auto text-[#71717A]">
              <Utensils className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[#18181B]">No dishes match your filter</h3>
            <p className="text-sm text-[#71717A]">
              Try adjusting your calorie threshold, high-protein toggle, or resetting your search term.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="px-5 py-2.5 rounded-xl bg-[#18181B] text-white font-bold text-xs hover:bg-[#EA580C] transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {filteredItems.map((item) => (
            <ZeroCarbCard
              key={item.id}
              item={item}
              onOpenDetails={(selected) => setSelectedItemForModal(selected)}
              onQuickAdd={(selected) => handleAddToCart(selected)}
            />
          ))}
        </div>
      </main>

      {/* 5. ITEM DETAIL MODAL */}
      {selectedItemForModal && (
        <ZeroCarbModal
          item={selectedItemForModal}
          onClose={() => setSelectedItemForModal(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* 6. CART DRAWER */}
      <ZeroCarbCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* 7. PHOTO AUDIT REGISTRY MODAL */}
      <ZeroCarbAuditModal
        isOpen={isAuditModalOpen}
        onClose={() => setIsAuditModalOpen(false)}
      />

      {/* Mobile Floating Sticky Tray Bar */}
      {totalCartCount > 0 && !isCartOpen && (
        <div className="sm:hidden fixed bottom-4 inset-x-4 z-30 animate-fade-in">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="w-full py-3.5 px-5 rounded-2xl bg-[#EA580C] text-white font-bold text-sm shadow-2xl flex items-center justify-between transition-transform transform active:scale-98 cursor-pointer border border-white/20"
          >
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-full bg-white text-[#EA580C] text-xs font-black flex items-center justify-center">
                {totalCartCount}
              </span>
              <span>View Zero Carb Tray</span>
            </div>
            <div className="flex items-center gap-1.5 font-black text-sm">
              <span>
                {cartItems.reduce((acc, curr) => acc + (curr.itemTotalKD ?? 0), 0).toFixed(3)} KD
              </span>
              <ChevronDown className="w-4 h-4 -rotate-90" />
            </div>
          </button>
        </div>
      )}

      {/* Footer Note */}
      <footer className="mt-16 py-8 border-t border-[#1A1D20]/10 bg-[#FFFFFF] text-xs text-[#71717A] px-4 sm:px-8 text-center">
        <div className="max-w-4xl mx-auto space-y-2">
          <p>
            <strong className="text-[#18181B]">Interactive Restaurant Menu Showcase:</strong> Developed for{' '}
            <strong className="text-[#EA580C]">Zero Carb Kuwait</strong> as a Restaurant Rescue portfolio concept.
          </p>
          <p className="text-[#71717A] text-[11px]">
            {AUDIT_SUMMARY.verifiedCount} unique official dish photographs verified across {AUDIT_SUMMARY.totalAudited} menu entries.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onBackToOurWork}
              className="text-[#18181B] hover:text-[#EA580C] underline font-semibold cursor-pointer inline-flex items-center gap-1 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Restaurant Rescue Portfolio</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
