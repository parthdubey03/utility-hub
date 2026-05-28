"use client";

import { useCartStore } from "@/store/cartStore";
import { useRouter } from "@/i18n/navigation";
import { ServiceCategory } from "@/types";

interface MobileStickyBarProps {
  serviceCategory: ServiceCategory;
  planId: string;
  planName: string;
  price: number;
  bookNowText: string;
}

export default function MobileStickyBar({
  serviceCategory,
  planId,
  planName,
  price,
  bookNowText,
}: MobileStickyBarProps) {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);

  const handleBook = () => {
    addItem({
      serviceCategory,
      planId,
      planName,
      price,
    });
    router.push("/book");
  };

  return (
    <button
      onClick={handleBook}
      className="bg-blue-600 text-white font-extrabold text-sm px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-md active:scale-95"
    >
      {bookNowText}
    </button>
  );
}
