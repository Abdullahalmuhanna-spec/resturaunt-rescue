import React, { useState } from 'react';
import { ShoppingBag, X, Plus, Minus, Trash2, Check, ChevronRight, ImageOff } from 'lucide-react';
import { CartItem } from '../../data/zeroCarbMenuData';

interface ZeroCarbCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
}

const CartThumbnail: React.FC<{ image: string | null; name: string }> = ({ image, name }) => {
  const [failed, setFailed] = useState(false);

  if (!image || failed) {
    return (
      <div className="w-16 h-16 aspect-square rounded-lg bg-[#F0EEE9] border border-[#1A1D20]/10 shrink-0 flex flex-col items-center justify-center text-[#71717A]">
        <ImageOff className="w-4 h-4" />
        <span className="text-[8px] font-semibold uppercase mt-0.5">No photo</span>
      </div>
    );
  }

  return (
    <div className="w-16 h-16 aspect-square rounded-lg overflow-hidden bg-[#F0EEE9] shrink-0">
      <img
        src={image}
        alt={name}
        onError={() => setFailed(true)}
        className="w-full h-full object-cover object-center"
      />
    </div>
  );
};

export const ZeroCarbCartDrawer: React.FC<ZeroCarbCartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
  const [selectedArea, setSelectedArea] = useState('Jabriya / Hawally');
  const [orderNotes, setOrderNotes] = useState('');
  const [orderPlacedMessage, setOrderPlacedMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const totalCartCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);
  const cartSubtotalKD = cartItems.reduce((acc, curr) => acc + (curr.itemTotalKD ?? 0), 0);
  const hasPriceBySizeItem = cartItems.some((curr) => curr.itemTotalKD === null);
  const deliveryFeeKD = deliveryType === 'delivery' ? (cartSubtotalKD >= 10 ? 0 : 0.750) : 0;
  const grandTotalKD = cartSubtotalKD + deliveryFeeKD;

  const handleSimulateCheckout = () => {
    const code = `ZC-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderPlacedMessage(
      `Order #${code} simulated successfully! In production, this interactive menu links directly to your WhatsApp ordering or Kuwait delivery dispatch.`
    );
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FFFFFF] border-l border-[#1A1D20]/15 h-full flex flex-col justify-between shadow-2xl text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-[#1A1D20]/10 flex items-center justify-between bg-[#FAF9F5]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#18181B] flex items-center justify-center text-[#EA580C]">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#18181B]">Your Zero Carb Tray</h3>
              <span className="text-xs text-[#71717A]">
                {totalCartCount} {totalCartCount === 1 ? 'dish' : 'dishes'} selected
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[#F0EEE9] text-[#71717A] hover:text-[#18181B] transition-colors cursor-pointer"
            aria-label="Close tray"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Demonstration Notice */}
        <div className="bg-[#FAF9F5] border-b border-[#1A1D20]/10 px-5 py-2 flex items-center gap-2 text-[11px] text-[#52525B]">
          <span className="w-2 h-2 rounded-full bg-[#EA580C] shrink-0" />
          <span><strong>Demonstration Only:</strong> Zero Carb Kuwait Concept • No live payments processed</span>
        </div>

        {/* Order Placed Notification */}
        {orderPlacedMessage && (
          <div className="m-4 p-4 rounded-xl bg-[#EA580C]/10 border border-[#EA580C]/30 text-[#18181B] text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#EA580C]">
              <Check className="w-4 h-4" />
              <span>Interactive Menu Demonstration Complete</span>
            </div>
            <p className="text-[#52525B] leading-relaxed">{orderPlacedMessage}</p>
            <button
              type="button"
              onClick={() => setOrderPlacedMessage(null)}
              className="mt-2 text-[10px] text-[#EA580C] underline font-bold cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3.5 bg-[#FFFFFF]">
          {cartItems.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-[#FAF9F5] border border-[#1A1D20]/10 flex items-center justify-center mx-auto text-[#71717A]">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-bold text-[#18181B]">Your tray is empty</h4>
              <p className="text-xs text-[#71717A] max-w-xs mx-auto">
                Explore the menu to add chicken-crust keto pizzas, protein bowls, burgers, and shakes.
              </p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.cartId}
                className="p-3 rounded-xl bg-[#FAF9F5] border border-[#1A1D20]/10 flex gap-3 items-start justify-between shadow-xs"
              >
                <CartThumbnail image={item.menuItem.image} name={item.menuItem.nameEn} />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-[#18181B] truncate">
                    {item.menuItem.nameEn}
                  </h4>
                  <span className="text-[11px] text-[#71717A] block">
                    {item.menuItem.macros
                      ? `${item.menuItem.macros.calories} kcal · ${item.menuItem.macros.protein}g protein`
                      : item.menuItem.categoryLabel}
                  </span>
                  {item.selectedOptions && Object.keys(item.selectedOptions).length > 0 && (
                    <div className="text-[10px] text-[#71717A] pt-0.5">
                      {Object.values(item.selectedOptions).join(', ')}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center bg-[#FFFFFF] border border-[#1A1D20]/15 rounded-lg p-0.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.cartId, -1)}
                        className="p-1 text-[#71717A] hover:text-[#18181B] cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-xs font-bold text-[#18181B]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.cartId, 1)}
                        className="p-1 text-[#71717A] hover:text-[#18181B] cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-xs font-bold text-[#EA580C] tabular-nums">
                      {item.itemTotalKD !== null ? `${item.itemTotalKD.toFixed(3)} KD` : 'Price by size'}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onRemoveItem(item.cartId)}
                  className="text-[#71717A] hover:text-red-500 p-1 cursor-pointer transition-colors"
                  title="Remove item"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}

          {/* Fulfillment & Area Details */}
          {cartItems.length > 0 && (
            <div className="space-y-3 pt-3 border-t border-[#1A1D20]/10">
              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#71717A] block mb-1">
                  Order Fulfillment
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryType('delivery')}
                    className={`py-1.5 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      deliveryType === 'delivery'
                        ? 'bg-[#18181B] text-white border-[#18181B]'
                        : 'bg-[#FAF9F5] text-[#71717A] border-[#1A1D20]/10'
                    }`}
                  >
                    Delivery (+0.750 KD)
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryType('pickup')}
                    className={`py-1.5 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      deliveryType === 'pickup'
                        ? 'bg-[#18181B] text-white border-[#18181B]'
                        : 'bg-[#FAF9F5] text-[#71717A] border-[#1A1D20]/10'
                    }`}
                  >
                    Branch Pickup (Free)
                  </button>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#71717A] block mb-1">
                  Kuwait Delivery Area
                </label>
                <select
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  aria-label="Kuwait delivery area"
                  className="w-full bg-[#FAF9F5] border border-[#1A1D20]/15 rounded-lg px-3 py-1.5 text-xs text-[#18181B] focus:outline-none focus:border-[#EA580C]"
                >
                  <option value="Jabriya / Hawally">Jabriya (HQ Branch Area)</option>
                  <option value="Al-Riqqa / Mahboula">Mahboula / Coastal Ahmadi</option>
                  <option value="Riggae / Al-Ardiya">Riggae / Al-Ardiya</option>
                  <option value="Jahra">Jahra Branch Area</option>
                  <option value="Kuwait City / Sharq">Kuwait City / Sharq</option>
                  <option value="Salmiya">Salmiya Waterfront</option>
                  <option value="Abu Ftaira / Qurain">Abu Ftaira / Qurain</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-[#71717A] block mb-1">
                  Special Kitchen Instructions
                </label>
                <input
                  type="text"
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  placeholder="e.g. Dressing on the side, extra pickles..."
                  className="w-full bg-[#FAF9F5] border border-[#1A1D20]/15 rounded-lg px-3 py-1.5 text-xs text-[#18181B] placeholder-[#71717A]/60 focus:outline-none focus:border-[#EA580C]"
                />
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-[#1A1D20]/10 bg-[#FAF9F5] space-y-3">
            <div className="space-y-1.5 text-xs text-[#52525B]">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="text-[#18181B] font-semibold tabular-nums">
                  {cartSubtotalKD.toFixed(3)} KD{hasPriceBySizeItem ? ' + sized items' : ''}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Fulfillment ({deliveryType}):</span>
                <span className="text-[#18181B] font-semibold">
                  {deliveryFeeKD === 0 ? 'Free' : `${deliveryFeeKD.toFixed(3)} KD`}
                </span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#18181B] pt-1.5 border-t border-[#1A1D20]/10">
                <span>Estimated Total:</span>
                <span className="text-[#EA580C] text-base font-black tabular-nums">
                  {grandTotalKD.toFixed(3)} KD
                </span>
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={onClearCart}
                className="p-2.5 rounded-xl bg-white hover:bg-red-50 text-[#71717A] hover:text-red-500 border border-[#1A1D20]/10 transition-colors cursor-pointer"
                title="Clear tray"
                aria-label="Clear tray"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleSimulateCheckout}
                className="flex-1 py-3 rounded-xl bg-[#EA580C] hover:bg-[#D9480F] text-white font-bold text-xs sm:text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Simulate Order Dispatch</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
