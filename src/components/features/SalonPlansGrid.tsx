"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { useRouter } from "../../i18n/navigation";
import { cn } from "@/lib/utils";
import { formatCurrency } from "@/utils/format";
import { PricingPlan } from "@/types";
import { useCartStore } from "@/store/cartStore";
import {
  Sparkles,
  Scissors,
  Heart,
  Palette,
  Clock,
  ArrowLeft,
  ChevronRight,
  Smile,
  ShoppingBasket,
  Check
} from "lucide-react";

interface SalonPlansGridProps {
  plans: PricingPlan[];
  serviceSlug: string;
  detailT: {
    mostPopular: string;
    bookNow: string;
    salonBackToCategories?: string;
    salonServicesCount?: string;
  };
  subCategoryLabels: Record<string, string>;
  subCategoryDescs?: Record<string, string>;
}

// Category visual configuration mapping
const categoryMeta: Record<
  string,
  { icon: React.ComponentType<any>; bg: string; text: string; iconBg: string; image: string }
> = {
  waxing: {
    icon: Sparkles,
    bg: "from-pink-50/60 to-rose-50/20 border-pink-100/60 hover:border-pink-300",
    text: "text-pink-600",
    iconBg: "bg-pink-100/80 text-pink-600",
    image: "/images/wax.png"
  },
  "hair-care": {
    icon: Scissors,
    bg: "from-purple-50/60 to-indigo-50/20 border-purple-100/60 hover:border-purple-300",
    text: "text-purple-600",
    iconBg: "bg-purple-100/80 text-purple-600",
    image: "/images/hair-care.png"
  },
  facials: {
    icon: Smile,
    bg: "from-emerald-50/60 to-teal-50/20 border-emerald-100/60 hover:border-emerald-300",
    text: "text-emerald-600",
    iconBg: "bg-emerald-100/80 text-emerald-600",
    image: "/images/facial.png"
  },
  "manicure-pedicure": {
    icon: Heart,
    bg: "from-rose-50/60 to-red-50/20 border-rose-100/60 hover:border-rose-300",
    text: "text-rose-600",
    iconBg: "bg-rose-100/80 text-rose-600",
    image: "/images/mani-pedi.png"
  },
  makeup: {
    icon: Palette,
    bg: "from-amber-50/60 to-orange-50/20 border-amber-100/60 hover:border-amber-300",
    text: "text-amber-600",
    iconBg: "bg-amber-100/80 text-amber-600",
    image: "/images/makeup.png"
  }
};

export default function SalonPlansGrid({
  plans,
  serviceSlug,
  detailT,
  subCategoryLabels,
  subCategoryDescs = {}
}: SalonPlansGridProps) {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const isBeautySalon = serviceSlug === "beauty-salon";
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [addedPlanId, setAddedPlanId] = useState<string | null>(null);

  // Group plans by subcategory
  const categoriesList = useMemo(() => {
    if (!isBeautySalon) return [];
    const uniqueKeys = Array.from(
      new Set(plans.map((p) => p.subCategory).filter(Boolean))
    ) as string[];

    return uniqueKeys.map((catKey) => {
      const catPlans = plans.filter((p) => p.subCategory === catKey);
      return {
        key: catKey,
        label: subCategoryLabels[catKey] || catKey,
        desc: subCategoryDescs[catKey] || "",
        plansCount: catPlans.length,
        plans: catPlans
      };
    });
  }, [plans, isBeautySalon, subCategoryLabels, subCategoryDescs]);

  // Related services list inside a selected category
  const activeCategoryPlans = useMemo(() => {
    if (!isBeautySalon) return plans;
    return plans.filter((p) => p.subCategory === selectedCategory);
  }, [plans, selectedCategory, isBeautySalon]);

  const activeCategoryTitle = useMemo(() => {
    if (!selectedCategory) return "";
    return subCategoryLabels[selectedCategory] || selectedCategory;
  }, [selectedCategory, subCategoryLabels]);

  // Handle back to category overview
  const handleBack = () => {
    setSelectedCategory(null);
  };

  // Render multi-layered category based UI for Salon At Home
  if (isBeautySalon && selectedCategory === null) {
    return (
      <div className="space-y-4">
        {/* Category Browsing Grid (First Layer) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoriesList.map((cat) => {
            const meta = categoryMeta[cat.key] || {
              icon: Sparkles,
              bg: "from-slate-50 to-white border-slate-100 hover:border-slate-300",
              text: "text-slate-600",
              iconBg: "bg-slate-100 text-slate-600",
              image: "/images/wax.png"
            };
            const IconComp = meta.icon;

            return (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={cn(
                  "group relative flex flex-col justify-between text-left rounded-3xl border-2 bg-gradient-to-br transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:scale-[0.98] overflow-hidden pb-6",
                  meta.bg
                )}
              >
                <div className="w-full">
                  {/* Category Image Header - Flush with top/sides */}
                  <div className="relative w-full aspect-[16/10] overflow-hidden mb-5 border-b border-slate-100/50 shadow-inner bg-slate-50 shrink-0">
                    <Image
                      src={meta.image}
                      alt={cat.label}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent" />
                    
                    {/* Badge positioned absolutely on the image */}
                    <span className="absolute top-3 right-3 text-[10px] sm:text-xs font-black px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-sm border border-slate-100 shadow-sm text-slate-600 uppercase tracking-wider">
                      {cat.plansCount} {detailT.salonServicesCount || "services"}
                    </span>
                  </div>

                  {/* Text Content - Padded inside the card */}
                  <div className="px-5">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={cn("p-2 rounded-xl transition-transform group-hover:scale-110 shadow-sm shrink-0", meta.iconBg)}>
                        <IconComp className="w-4 h-4" />
                      </div>
                      <h3 className="text-lg font-black text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors">
                        {cat.label}
                      </h3>
                    </div>
                    <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-4 min-h-[40px]">
                      {cat.desc}
                    </p>
                  </div>
                </div>
                
                {/* Explore Services footer link - Padded inside the card */}
                <div className="px-5 flex items-center gap-1.5 text-xs font-black text-blue-600 mt-4 group-hover:gap-2 transition-all">
                  <span>Explore Services</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }



  return (
    <div className="space-y-6">
      {/* Back to Categories navigation */}
      {isBeautySalon && (
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-xs sm:text-sm font-black text-slate-600 hover:text-blue-600 transition-colors px-3 py-2 rounded-xl bg-slate-100 hover:bg-blue-50 active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{detailT.salonBackToCategories || "Back to Categories"}</span>
          </button>
          
          <h3 className="text-base sm:text-lg font-black text-slate-800 tracking-tight">
            {activeCategoryTitle}
          </h3>
        </div>
      )}

      {/* Services Grid (Second Layer / Standard Fallback) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activeCategoryPlans.map((plan) => (
          <div
            key={plan.id}
            className={cn(
              "relative flex flex-col justify-between bg-white rounded-2xl border-2 p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md",
              plan.popular
                ? "border-blue-600 bg-blue-50/20"
                : "border-gray-100 hover:border-blue-200"
            )}
          >
            {plan.popular && (
              <span className="absolute -top-2.5 left-5 bg-blue-600 text-white text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider z-10">
                {detailT.mostPopular}
              </span>
            )}
            
            <div>
              <div className="flex items-start justify-between gap-4 mb-1.5">
                <h4 className="font-extrabold text-slate-900 text-base sm:text-lg tracking-tight leading-snug">
                  {plan.name}
                </h4>
              </div>

              {/* Dynamic Duration Badge (⏱️ duration) */}
              {plan.duration && (
                <div className="inline-flex items-center gap-1 bg-slate-50 text-slate-500 rounded-lg px-2.5 py-1 text-[10px] font-extrabold mb-3 border border-slate-100 shrink-0 shadow-sm">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>{plan.duration}</span>
                </div>
              )}

              <p className="text-gray-500 text-xs mt-1.5 leading-relaxed min-h-[40px]">
                {plan.desc}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-gray-100/60">
              <div className="flex items-baseline justify-between gap-3 mb-4">
                <div>
                  <p className="font-black text-blue-600 text-xl sm:text-2xl tracking-tight">
                    {formatCurrency(plan.price)}
                  </p>
                  {plan.note && (
                    <p className="text-slate-400 font-medium text-[10px] sm:text-xs leading-normal">
                      {plan.note}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex gap-2 w-full">
                {/* Add to Cart button */}
                <button
                  type="button"
                  onClick={() => {
                    addItem({
                      serviceCategory: "beauty-salon",
                      subCategory: plan.subCategory,
                      planId: plan.id,
                      planName: plan.name,
                      price: plan.price,
                      duration: plan.duration,
                    });
                    setAddedPlanId(plan.id);
                    setTimeout(() => setAddedPlanId(null), 2000);
                  }}
                  className={cn(
                    "flex-1 text-center font-extrabold py-2.5 rounded-xl transition-all text-xs border flex items-center justify-center gap-1.5 active:scale-[0.98] shadow-sm",
                    addedPlanId === plan.id
                      ? "bg-green-50 border-green-500 text-green-600"
                      : "bg-white border-blue-600 text-blue-600 hover:bg-blue-50"
                  )}
                >
                  {addedPlanId === plan.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 shrink-0" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBasket className="w-3.5 h-3.5 shrink-0" />
                      <span>Add</span>
                    </>
                  )}
                </button>

                {/* Book Now button */}
                <button
                  type="button"
                  onClick={() => {
                    addItem({
                      serviceCategory: "beauty-salon",
                      subCategory: plan.subCategory,
                      planId: plan.id,
                      planName: plan.name,
                      price: plan.price,
                      duration: plan.duration,
                    });
                    router.push("/book");
                  }}
                  className="flex-1 text-center font-extrabold py-2.5 rounded-xl transition-all text-xs bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-600/10 active:scale-[0.98]"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
