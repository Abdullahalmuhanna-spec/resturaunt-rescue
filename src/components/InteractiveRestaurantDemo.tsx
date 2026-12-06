import React, { useState } from 'react';
import { Smartphone, Tablet, Monitor, Check, ShoppingBag, Coffee, UtensilsCrossed, Utensils } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';
import { resolveAssetUrl } from '../lib/assets';

interface DemoDish {
  id: string;
  category: string;
  name: string;
  desc: string;
  priceKD: number;
  calories: number;
  tag: string;
  image: string;
}

type VenueKey = 'bistro' | 'roastery';

const VENUE_CONCEPTS: Record<
  VenueKey,
  {
    name: string;
    subtitle: string;
    monogram: string;
    tableLabel: string;
    categories: string[];
    dishes: DemoDish[];
  }
> = {
  bistro: {
    name: "L'Osteria Modern Bistro",
    subtitle: 'Table 14 · Bilingual QR & Table Ordering',
    monogram: 'OB',
    tableLabel: 'Dine-In Table 14',
    categories: ['Mains', 'Pasta', 'Bowls', 'Desserts'],
    dishes: [
      {
        id: 'b1',
        category: 'Mains',
        name: 'Truffle Brioche Wagyu Burger',
        desc: 'Double grass-fed smash patties, aged gruyère, caramelized shallots, black summer truffle aioli.',
        priceKD: 5.250,
        calories: 680,
        tag: 'Chef Signature',
        image: '/src/assets/images/bistro_wagyu_burger_1794910684920.jpg',
      },
      {
        id: 'b2',
        category: 'Mains',
        name: 'Charred Atlantic Salmon',
        desc: 'Crispy-skin fillet over herb quinoa, grilled greens, and lemon herb emulsion.',
        priceKD: 6.500,
        calories: 540,
        tag: 'Omega-3 Pick',
        image: '/src/assets/images/zero_carb_salmon_bowl_1794564338883.jpg',
      },
      {
        id: 'b3',
        category: 'Pasta',
        name: 'Handcrafted Tagliatelle Ragù',
        desc: 'Slow-braised beef short rib, San Marzano tomato reduction, 24-month aged Parmigiano.',
        priceKD: 5.750,
        calories: 620,
        tag: 'Handmade Daily',
        image: '/src/assets/images/fiore_trattoria_pasta_1794910683955.jpg',
      },
      {
        id: 'b4',
        category: 'Bowls',
        name: 'Herb Beef & Avocado Bowl',
        desc: 'Seared prime striploin over mixed greens, fresh avocado crema, and toasted seeds.',
        priceKD: 4.750,
        calories: 460,
        tag: 'High Protein',
        image: '/src/assets/images/zero_carb_guac_bowl_1793295632925.jpg',
      },
      {
        id: 'b5',
        category: 'Desserts',
        name: 'Roasted Pistachio Kunafa Sundae',
        desc: 'Whipped vanilla cream layered with toasted kataifi crisp and crushed Sicilian pistachios.',
        priceKD: 3.250,
        calories: 410,
        tag: 'Pastry Special',
        image: '/src/assets/images/zero_carb_kunafa_ice_1793295665375.jpg',
      },
    ],
  },
  roastery: {
    name: 'Botanica Coffee Roastery',
    subtitle: 'Salmiya Bar · Specialty Coffee & Bakery',
    monogram: 'BR',
    tableLabel: 'Counter Pickup · Station 02',
    categories: ['Cold Drinks', 'Coffee Bar', 'Bakery'],
    dishes: [
      {
        id: 'r1',
        category: 'Cold Drinks',
        name: 'Citrus Berry Iced Refresher',
        desc: 'Cold-pressed orchard berries shaken with bright citrus zest over crushed ice.',
        priceKD: 2.250,
        calories: 140,
        tag: 'Seasonal',
        image: '/src/assets/images/zero_carb_citrus_shake_1793295757983.jpg',
      },
      {
        id: 'r2',
        category: 'Coffee Bar',
        name: 'Artisanal Espresso & Latte Flight',
        desc: 'Single-origin Ethiopian beans roasted daily with steamed silky milk and crema.',
        priceKD: 2.400,
        calories: 110,
        tag: 'Barista Choice',
        image: '/src/assets/images/botanica_cafe_roastery_1794910683581.jpg',
      },
      {
        id: 'r3',
        category: 'Bakery',
        name: 'Dark Cacao Hazelnut Truffle Bites',
        desc: 'Hand-rolled Belgian dark chocolate bites dusted with cocoa and roasted nuts.',
        priceKD: 1.950,
        calories: 210,
        tag: 'Fresh Batch',
        image: '/src/assets/images/zero_carb_protein_bites_1794564338022.jpg',
      },
    ],
  },
};

export const InteractiveRestaurantDemo: React.FC = () => {
  const [deviceMode, setDeviceMode] = useState<'phone' | 'tablet' | 'board'>('phone');
  const [venueKey, setVenueKey] = useState<VenueKey>('bistro');
  const [activeCategory, setActiveCategory] = useState<string>('Mains');
  const [demoCart, setDemoCart] = useState<{ id: string; name: string; priceKD: number }[]>([]);
  const [notification, setNotification] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const venue = VENUE_CONCEPTS[venueKey];

  const handleSwitchVenue = (key: VenueKey) => {
    setVenueKey(key);
    setActiveCategory(VENUE_CONCEPTS[key].categories[0]);
    setDemoCart([]);
    setNotification(null);
  };

  const filteredDishes = venue.dishes.filter((d) => d.category === activeCategory);
  const cartTotalKD = demoCart.reduce((sum, item) => sum + item.priceKD, 0);

  const handleSimulateAdd = (dish: DemoDish) => {
    setDemoCart((prev) => [
      ...prev,
      { id: `${dish.id}-${Date.now()}`, name: dish.name, priceKD: dish.priceKD },
    ]);
    setNotification(`Added "${dish.name}"`);
    setTimeout(() => setNotification(null), 2400);
  };

  const renderDishImage = (dish: DemoDish, className: string) => {
    if (failedImages[dish.id]) {
      return (
        <div
          className={`${className} bg-[#EBF2EE] flex items-center justify-center text-[#123C2D]/60`}
          aria-label={dish.name}
        >
          <Utensils className="w-6 h-6" />
        </div>
      );
    }

    return (
      <img
        src={resolveAssetUrl(dish.image)}
        alt={dish.name}
        onError={() => setFailedImages((prev) => ({ ...prev, [dish.id]: true }))}
        className={className}
      />
    );
  };

  return (
    <section
      id="interactive-demo"
      className="py-20 lg:py-24 bg-white text-[#111A16] border-b border-[#123C2D]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <RevealOnScroll className="max-w-3xl mb-10 text-left space-y-3" direction="up">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#123C2D]">
            <span className="h-px w-8 bg-[#123C2D]" aria-hidden="true" />
            <span>Interactive Multi-Device Sandbox</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111A16] tracking-tight text-balance">
            Test a Menu Across{' '}
            <span className="font-editorial italic font-normal text-[#123C2D]">
              Every Screen Size
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#475750] leading-relaxed font-normal">
            Switch between hospitality concepts and device formats below to experience how Restaurant Rescue layouts adapt from mobile QR menus to 4K counter menu boards.
          </p>
        </RevealOnScroll>

        {/* Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#123C2D]/12 mb-10">
          <div className="flex flex-wrap items-center gap-3">
            {/* Device Mode Tabs */}
            <div className="flex items-center gap-1 bg-[#F6F9F7] p-1 rounded-xl border border-[#123C2D]/12">
              <button
                type="button"
                onClick={() => setDeviceMode('phone')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  deviceMode === 'phone'
                    ? 'bg-[#123C2D] text-white shadow-xs'
                    : 'text-[#475750] hover:text-[#123C2D]'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                <span>Phone QR</span>
              </button>

              <button
                type="button"
                onClick={() => setDeviceMode('tablet')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  deviceMode === 'tablet'
                    ? 'bg-[#123C2D] text-white shadow-xs'
                    : 'text-[#475750] hover:text-[#123C2D]'
                }`}
              >
                <Tablet className="w-4 h-4" />
                <span>Tabletop Tablet</span>
              </button>

              <button
                type="button"
                onClick={() => setDeviceMode('board')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  deviceMode === 'board'
                    ? 'bg-[#123C2D] text-white shadow-xs'
                    : 'text-[#475750] hover:text-[#123C2D]'
                }`}
              >
                <Monitor className="w-4 h-4" />
                <span>4K Counter Board</span>
              </button>
            </div>

            {/* Venue Concept Switcher */}
            <div className="flex items-center gap-1 bg-[#F6F9F7] p-1 rounded-xl border border-[#123C2D]/12">
              <button
                type="button"
                onClick={() => handleSwitchVenue('bistro')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  venueKey === 'bistro'
                    ? 'bg-[#123C2D] text-white shadow-xs'
                    : 'text-[#475750] hover:text-[#123C2D]'
                }`}
              >
                <UtensilsCrossed className="w-3.5 h-3.5" />
                <span>Bistro</span>
              </button>
              <button
                type="button"
                onClick={() => handleSwitchVenue('roastery')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  venueKey === 'roastery'
                    ? 'bg-[#123C2D] text-white shadow-xs'
                    : 'text-[#475750] hover:text-[#123C2D]'
                }`}
              >
                <Coffee className="w-3.5 h-3.5" />
                <span>Café &amp; Roastery</span>
              </button>
            </div>
          </div>

          {/* Demo Tray Counter */}
          <div className="flex items-center gap-3">
            {notification && (
              <span className="text-xs text-[#123C2D] font-semibold bg-[#EBF2EE] px-3 py-1.5 rounded-lg flex items-center gap-1.5 border border-[#123C2D]/20">
                <Check className="w-3.5 h-3.5 text-[#123C2D]" />
                {notification}
              </span>
            )}
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F6F9F7] border border-[#123C2D]/15 text-xs text-[#111A16] font-bold tabular-nums">
              <ShoppingBag className="w-4 h-4 text-[#123C2D]" />
              <span>
                Tray: {demoCart.length} ({cartTotalKD.toFixed(3)} KD)
              </span>
              {demoCart.length > 0 && (
                <button
                  type="button"
                  onClick={() => setDemoCart([])}
                  className="text-[11px] text-[#123C2D] underline font-semibold ml-1 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Sandbox Device Viewport */}
        <div>
          {deviceMode === 'phone' && (
            <div className="max-w-md mx-auto bg-[#0B261C] rounded-[34px] p-3.5 border-4 border-[#123C2D] shadow-xl">
              <div className="w-16 h-2.5 bg-[#123C2D] rounded-full mx-auto mb-3" />

              <div className="bg-[#F6F9F7] rounded-[24px] overflow-hidden p-4 space-y-4 text-left min-h-[520px] flex flex-col justify-between text-[#111A16]">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-[#123C2D]/12">
                    <div>
                      <h3 className="text-base font-extrabold text-[#111A16]">{venue.name}</h3>
                      <p className="text-[11px] text-[#475750] font-medium">{venue.tableLabel}</p>
                    </div>
                    <span className="text-[10px] bg-[#123C2D] text-white font-bold px-2.5 py-1 rounded uppercase tracking-wider">
                      Live QR
                    </span>
                  </div>

                  {/* Category Selector */}
                  <div className="flex gap-1.5 overflow-x-auto py-3 no-scrollbar">
                    {venue.categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setActiveCategory(cat)}
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                          activeCategory === cat
                            ? 'bg-[#123C2D] text-white'
                            : 'bg-white text-[#475750] border border-[#123C2D]/15 hover:text-[#123C2D]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  {/* Dish Cards */}
                  <div className="space-y-3 pt-1">
                    {filteredDishes.map((dish) => (
                      <div
                        key={dish.id}
                        className="bg-white rounded-xl p-3 border border-[#123C2D]/12 flex gap-3 items-center shadow-2xs hover:border-[#123C2D]/40 transition-colors"
                      >
                        {renderDishImage(dish, 'w-18 h-18 rounded-lg object-cover shrink-0')}
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#111A16] truncate">
                              {dish.name}
                            </span>
                            <span className="text-xs font-extrabold text-[#123C2D] shrink-0 tabular-nums">
                              {dish.priceKD.toFixed(3)} KD
                            </span>
                          </div>
                          <p className="text-[10px] text-[#475750] line-clamp-2 leading-snug">
                            {dish.desc}
                          </p>
                          <div className="flex items-center justify-between pt-1">
                            <span className="text-[10px] text-[#123C2D] font-semibold tabular-nums">
                              {dish.calories} kcal · {dish.tag}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleSimulateAdd(dish)}
                              className="px-2.5 py-1 rounded-md bg-[#123C2D] hover:bg-[#0B261C] text-white text-[10px] font-bold transition-colors cursor-pointer"
                            >
                              + Add
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Order Bar */}
                <div className="pt-3 border-t border-[#123C2D]/12 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#475750] block font-medium">
                      Table Tray Total
                    </span>
                    <span className="text-xs font-extrabold text-[#111A16] tabular-nums">
                      {demoCart.length} items · {cartTotalKD.toFixed(3)} KD
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (demoCart.length === 0) {
                        setNotification('Add an item first');
                      } else {
                        setNotification('Demo order recorded!');
                        setDemoCart([]);
                      }
                      setTimeout(() => setNotification(null), 2400);
                    }}
                    className="px-4 py-2.5 rounded-lg bg-[#123C2D] hover:bg-[#0B261C] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                  >
                    Place Demo Order
                  </button>
                </div>
              </div>
            </div>
          )}

          {deviceMode === 'tablet' && (
            <div className="max-w-4xl mx-auto bg-[#0B261C] rounded-[28px] p-4 border-4 border-[#123C2D] shadow-xl">
              <div className="bg-[#F6F9F7] rounded-[18px] p-6 text-left min-h-[480px] flex flex-col justify-between text-[#111A16]">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#123C2D]/12">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#123C2D] text-white flex items-center justify-center font-bold text-sm">
                        {venue.monogram}
                      </div>
                      <div>
                        <h3 className="text-lg font-extrabold text-[#111A16]">{venue.name}</h3>
                        <p className="text-xs text-[#475750] font-medium">{venue.subtitle}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {venue.categories.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setActiveCategory(cat)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            activeCategory === cat
                              ? 'bg-[#123C2D] text-white'
                              : 'bg-white text-[#475750] border border-[#123C2D]/15 hover:text-[#123C2D]'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5">
                    {filteredDishes.map((dish) => (
                      <div
                        key={dish.id}
                        className="bg-white rounded-xl p-4 border border-[#123C2D]/12 space-y-3 flex flex-col justify-between shadow-2xs hover:border-[#123C2D]/40 transition-colors"
                      >
                        <div className="flex gap-3.5">
                          {renderDishImage(dish, 'w-20 h-20 rounded-lg object-cover shrink-0')}
                          <div className="space-y-1">
                            <h4 className="text-sm font-bold text-[#111A16] leading-snug">
                              {dish.name}
                            </h4>
                            <p className="text-xs text-[#475750] line-clamp-2">{dish.desc}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-[#123C2D]/10">
                          <div>
                            <span className="text-sm font-extrabold text-[#123C2D] tabular-nums">
                              {dish.priceKD.toFixed(3)} KD
                            </span>
                            <span className="text-[11px] text-[#475750] ml-2 tabular-nums">
                              {dish.calories} kcal
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleSimulateAdd(dish)}
                            className="px-3.5 py-1.5 rounded-lg bg-[#123C2D] hover:bg-[#0B261C] text-white text-xs font-bold transition-colors cursor-pointer"
                          >
                            + Add
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#123C2D]/12 flex items-center justify-between text-xs text-[#475750]">
                  <span>{venue.tableLabel}</span>
                  <span className="font-bold text-[#123C2D] tabular-nums">
                    {demoCart.length} dishes · {cartTotalKD.toFixed(3)} KD
                  </span>
                </div>
              </div>
            </div>
          )}

          {deviceMode === 'board' && (
            <div className="max-w-5xl mx-auto bg-[#123C2D] text-white rounded-2xl p-6 sm:p-8 border border-[#123C2D] shadow-xl text-left">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4 mb-6">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#DCEAE2] block">
                    4K Widescreen 16:9 Counter Display
                  </span>
                  <h3 className="text-2xl font-extrabold text-white tracking-tight mt-0.5">
                    {venue.name.toUpperCase()} — COUNTER BOARD
                  </h3>
                </div>
                <span className="px-3 py-1.5 rounded-lg bg-[#0B261C] text-[#DCEAE2] text-xs font-semibold uppercase tracking-wider border border-white/15">
                  Instant Price Sync
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {venue.dishes.slice(0, 3).map((dish) => (
                  <div
                    key={dish.id}
                    className="bg-[#0B261C] rounded-xl p-4 border border-white/15 space-y-3"
                  >
                    <div className="relative aspect-[16/10] rounded-lg overflow-hidden">
                      {renderDishImage(dish, 'w-full h-full object-cover')}
                      <div className="absolute top-2.5 left-2.5 bg-[#0B261C]/90 px-2.5 py-0.5 rounded text-[10px] font-semibold text-white border border-white/15">
                        {dish.tag}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="text-base font-bold text-white">{dish.name}</h4>
                        <span className="text-base font-extrabold text-[#DCEAE2] shrink-0 tabular-nums">
                          {dish.priceKD.toFixed(3)} KD
                        </span>
                      </div>
                      <p className="text-xs text-white/75 line-clamp-2 leading-relaxed">
                        {dish.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
