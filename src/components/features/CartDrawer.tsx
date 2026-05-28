"use client";

import { useCartStore } from "@/store/cartStore";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { X, Trash2, Plus, Minus, ShoppingBasket } from "lucide-react";
import { formatCurrency } from "@/utils/format";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const t = useTranslations("cart");
  const commonT = useTranslations("common");
  const servicesT = useTranslations("services");

  const { items, removeItem, updateQuantity, getGrandTotal, clearCart } = useCartStore();
  const drawerRef = useRef<HTMLDivElement>(null);

  // Close drawer on clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (drawerRef.current && !drawerRef.current.contains(event.target as Node)) {
        onClose();
      }
    }
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end bg-black/40 backdrop-blur-sm transition-opacity duration-300">
      {/* Drawer Panel: Clean, elevated white card-based panel */}
      <div
        ref={drawerRef}
        className={cn(
          "w-full sm:max-w-md h-full bg-white shadow-2xl flex flex-col justify-between relative transition-transform duration-300 transform translate-x-0 animate-in slide-in-from-right duration-300",
          "rounded-l-3xl sm:rounded-l-3xl overflow-hidden"
        )}
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="flex items-center gap-2">
            <ShoppingBasket className="w-6 h-6 text-blue-600" />
            <h3 className="text-lg font-bold text-gray-900">{t("title") || "Your Cart"}</h3>
            <span className="text-xs bg-blue-100 text-blue-700 font-extrabold px-2.5 py-0.5 rounded-full">
              {items.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-gray-100 text-gray-400 hover:text-gray-600 rounded-xl transition-colors active:scale-95"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 custom-scrollbar">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8">
              <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 mb-4">
                <ShoppingBasket className="w-8 h-8" />
              </div>
              <p className="text-slate-800 font-extrabold text-base mb-1">{t("emptyTitle") || "Your Cart is Empty"}</p>
              <p className="text-gray-400 text-xs leading-normal max-w-[200px] mb-6">
                {t("emptyDesc") || "Add standard services to your cart to begin booking!"}
              </p>
              <button
                onClick={onClose}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-colors shadow-sm"
              >
                {t("browseServices") || "Browse Services"}
              </button>
            </div>
          ) : (
            items.map((item) => (
              /* Clean white cards instead of glassmorphism */
              <div
                key={item.id}
                className="bg-white border border-gray-100 p-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex gap-3"
              >
                <div className="flex-1 min-w-0">
                  {/* Category & Plan Name */}
                  <span className="inline-block bg-slate-100 text-slate-600 text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider mb-1.5">
                    {servicesT.has(`${item.serviceCategory}.title`)
                      ? servicesT(`${item.serviceCategory}.title` as any)
                      : item.serviceCategory}
                    {item.subCategory && ` › ${item.subCategory}`}
                  </span>
                  <h4 className="font-extrabold text-slate-900 text-sm leading-snug truncate mb-1">
                    {item.planName}
                  </h4>
                  <p className="font-black text-blue-600 text-sm">
                    {formatCurrency(item.price)}
                  </p>
                </div>

                {/* Quantity Control & Action */}
                <div className="flex flex-col items-end justify-between shrink-0">
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-lg transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded-lg p-1">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-6 h-6 flex items-center justify-center hover:bg-white text-gray-600 hover:text-blue-600 rounded-md transition-colors active:scale-95"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center text-xs font-extrabold text-gray-800">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-6 h-6 flex items-center justify-center hover:bg-white text-gray-600 hover:text-blue-600 rounded-md transition-colors active:scale-95"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-gray-100 bg-gray-50/50 space-y-4">
            <div className="flex justify-between items-baseline">
              <span className="text-gray-500 font-medium text-sm">{t("totalAmount") || "Total Amount"}:</span>
              <span className="text-2xl font-black text-blue-600">{formatCurrency(getGrandTotal())}</span>
            </div>

            <div className="flex gap-3">
              <button
                onClick={clearCart}
                className="px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-500 hover:text-red-500 hover:bg-red-50 transition-colors font-bold text-xs shrink-0"
                title="Clear Cart"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <Link
                href="/book"
                onClick={onClose}
                className="flex-1 block text-center bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-3 rounded-xl transition-all text-xs shadow-md shadow-blue-600/10 active:scale-[0.99]"
              >
                {t("checkout") || "Proceed to Book"}
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
