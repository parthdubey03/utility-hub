"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { useCartStore } from "@/store/cartStore";
import { ServiceCategory } from "@/types";
import { ShoppingBasket, ArrowRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface InspectionBookingActionsProps {
  serviceCategory: ServiceCategory;
  planId: string;
  planName: string;
  price: number;
  addToCartText: string;
  bookNowText: string;
  addedToCartText: string;
}

export default function InspectionBookingActions({
  serviceCategory,
  planId,
  planName,
  price,
  addToCartText,
  bookNowText,
  addedToCartText,
}: InspectionBookingActionsProps) {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem({
      serviceCategory,
      planId,
      planName,
      price,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBookNow = () => {
    addItem({
      serviceCategory,
      planId,
      planName,
      price,
    });
    router.push("/book");
  };

  return (
    <div className="w-full flex flex-col sm:flex-row items-center gap-3">
      {/* Add to Cart - Clean white elevated button */}
      <button
        type="button"
        onClick={handleAddToCart}
        className={cn(
          "w-full sm:w-auto flex items-center justify-center gap-2 border-2 border-blue-600 font-bold px-6 py-3 rounded-xl transition-all active:scale-[0.98] text-sm shrink-0",
          added
            ? "bg-green-50 border-green-500 text-green-600"
            : "bg-white text-blue-600 hover:bg-blue-50"
        )}
      >
        {added ? (
          <>
            <Check className="w-4 h-4" />
            {addedToCartText}
          </>
        ) : (
          <>
            <ShoppingBasket className="w-4 h-4" />
            {addToCartText}
          </>
        )}
      </button>

      {/* Book Now - Clean blue button */}
      <button
        type="button"
        onClick={handleBookNow}
        className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-8 py-3.5 rounded-xl hover:shadow-lg transition-all active:scale-[0.98] text-sm shrink-0 shadow-md shadow-blue-600/10"
      >
        <span>{bookNowText}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
