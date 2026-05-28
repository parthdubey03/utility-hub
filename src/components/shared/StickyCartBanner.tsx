"use client";

import { useCartStore } from "@/store/cartStore";
import { Link, usePathname } from "@/i18n/navigation";
import { ShoppingBasket, ArrowRight } from "lucide-react";
import { formatCurrency } from "@/utils/format";
import { useTranslations, useLocale } from "next-intl";

export default function StickyCartBanner() {
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations("cart");
  const { items, getGrandTotal } = useCartStore();

  const cartItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  // Do not render on the checkout/book page itself or when the cart is empty
  if (cartItemsCount === 0 || pathname === "/book") {
    return null;
  }

  return (
    <div className="fixed bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)] max-w-lg animate-in slide-in-from-bottom duration-300">
      <div className="bg-slate-900 border border-slate-800 text-white px-3 sm:px-5 py-3 sm:py-4 rounded-2xl shadow-2xl flex items-center justify-between gap-2 sm:gap-4">
        {/* Cart Info */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="w-10 sm:w-12 h-10 sm:h-12 bg-blue-600 rounded-xl flex items-center justify-center relative shrink-0">
            <ShoppingBasket className="w-5 sm:w-6 h-5 sm:h-6 text-white" />
            <span className="absolute -top-1 sm:-top-1.5 -right-1 sm:-right-1.5 bg-green-500 text-white text-[10px] sm:text-xs font-black w-4.5 sm:w-5 h-4.5 sm:h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
              {cartItemsCount}
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-[9px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider truncate">
              {locale === "en" ? "Selected Services" : "चयनित सेवाएं"}
            </p>
            <p className="text-base sm:text-lg font-black text-white leading-tight">
              {formatCurrency(getGrandTotal())}
            </p>
          </div>
        </div>

        {/* Checkout Link */}
        <Link
          href="/book"
          className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-[10px] sm:text-xs px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-xl transition-all shadow-md active:scale-95 flex items-center gap-1 sm:gap-1.5 shrink-0 uppercase tracking-wider"
        >
          <span>{locale === "en" ? "Book Now" : "अभी बुक करें"}</span>
          <ArrowRight className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
        </Link>
      </div>
    </div>
  );
}
