import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Star,
  CheckCircle,
  ArrowLeft,
  Phone,
  Clock,
  Shield,
  BadgeIndianRupee,
  Wrench,
  Zap,
} from "lucide-react";
import { getServiceBySlug, getServices } from "@/services/services.service";
import { mockTestimonials } from "@/mock/testimonials.mock";
import { cn } from "@/lib/utils";
import FaqAccordion from "@/components/features/FaqAccordion";
import SalonPlansGrid from "@/components/features/SalonPlansGrid";
import InspectionBookingActions from "@/components/features/InspectionBookingActions";
import MobileStickyBar from "@/components/features/MobileStickyBar";
import { formatCurrency } from "@/utils/format";
import { getTranslations } from "next-intl/server";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: `${service.title} | Utility Hub`,
    description: service.description,
  };
}

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({
    slug: s.slug,
  }));
}

export default async function ServiceDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const detailT = await getTranslations({ locale, namespace: "serviceDetail" });
  const servicesT = await getTranslations({ locale, namespace: "services" });

  const plans = service.pricingPlans;
  const isInspectionService = service.slug === "plumbing" || service.slug === "electrician";

  const reviews = mockTestimonials
    .filter((t) =>
      t.serviceType.toLowerCase().includes(service.category.split("-")[0])
    )
    .slice(0, 3);

  // Dynamic translated details
  const serviceTitle = servicesT.has(`${service.slug}.title`) ? servicesT(`${service.slug}.title` as any) : service.title;
  const serviceDesc = servicesT.has(`${service.slug}.description`) ? servicesT(`${service.slug}.description` as any) : service.description;

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* 1. Hero Section */}
      <div className="relative h-64 sm:h-80 lg:h-96 overflow-hidden">
        <Image
          src={service.image}
          alt={serviceTitle}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 max-w-7xl mx-auto left-0 right-0">
          <Link
            href="/services"
            className="flex items-center gap-1.5 text-white/80 text-sm mb-3 hover:text-white transition-colors w-fit font-medium"
          >
            <ArrowLeft className="w-4 h-4" /> {detailT("backToServices")}
          </Link>
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                {serviceTitle}
              </h1>
              <p className="text-white/80 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
                {serviceDesc}
              </p>
              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                  <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                  <span className="text-white text-sm font-semibold">
                    {service.rating}
                  </span>
                  <span className="text-white/70 text-xs">
                    ({service.reviewCount.toLocaleString()} {detailT("customerReviews")})
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* 2. Service Options Grid (CORE REQUIREMENT - IMMEDIATELY BELOW HERO) */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100/60">
          <div className="mb-8 border-b border-gray-100 pb-5 text-center sm:text-left">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              {isInspectionService ? detailT("inspectionTitle") : detailT("chooseService")}
            </h2>
            <p className="text-gray-500 text-sm mt-1.5 leading-relaxed max-w-3xl">
              {isInspectionService ? detailT("inspectionDesc") : detailT("chooseServiceDesc")}
            </p>
          </div>

          {isInspectionService ? (
            /* Trust-focused Inspection Service Card layout for Plumbing and Electrician */
            <div className="max-w-3xl mx-auto bg-gradient-to-br from-slate-50 to-white rounded-2xl border-2 border-blue-500 p-6 sm:p-8 hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                    {service.slug === "plumbing" ? (
                      <Wrench className="w-6 h-6" />
                    ) : (
                      <Zap className="w-6 h-6" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-lg sm:text-xl">
                      {detailT("inspectionVisit")}
                    </h3>
                    <p className="text-gray-400 text-xs mt-0.5 font-medium">
                      {detailT("noAdvancePayment")}
                    </p>
                  </div>
                </div>
                <div className="sm:text-right shrink-0">
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
                    {detailT("visitingCharge")}
                  </p>
                  <p className="font-black text-blue-600 text-2xl mt-0.5">
                    {formatCurrency(service.startingPrice)}
                  </p>
                </div>
              </div>

              {/* Diagnosis Details List */}
              <div className="py-6 space-y-4">
                {[
                  {
                    title: detailT("visitingCharge"),
                    desc: `${formatCurrency(service.startingPrice)} - Standard dynamic visit charge covering travel, diagnostics, and diagnostic reporting by a certified specialist.`,
                  },
                  {
                    title: detailT("inspectionDiagnosis"),
                    desc: "Comprehensive problem tracing, leak mapping, or circuit testing. Technicians diagnose the exact root causes professionally.",
                  },
                  {
                    title: detailT("finalQuotationNote"),
                    desc: "Upfront, fair task-based pricing offered on-site prior to starting any work. Zero pressure, complete transparency.",
                  },
                ].map((point, index) => (
                  <div key={index} className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-gray-800 text-sm">{point.title}</p>
                      <p className="text-gray-500 text-xs mt-0.5 leading-relaxed">{point.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-gray-400 text-xs text-center sm:text-left leading-normal">
                  * Note: The visiting fee is fully adjusted / waived if you proceed with the suggested repair work quotation!
                </p>
                <InspectionBookingActions
                  serviceCategory={service.category}
                  planId={plans[0]?.id || `${service.slug}-visit`}
                  planName={plans[0]?.name || detailT("inspectionVisit")}
                  price={service.startingPrice}
                  addToCartText={detailT("addToCart") || "Add to Cart"}
                  bookNowText={detailT("bookNow")}
                  addedToCartText={detailT("addedToCart") || "Added!"}
                />
              </div>
            </div>
          ) : (
            <SalonPlansGrid
              plans={plans}
              serviceSlug={service.slug}
              detailT={{
                mostPopular: detailT("mostPopular"),
                bookNow: detailT("bookNow"),
                salonBackToCategories: detailT("salonBackToCategories"),
                salonServicesCount: detailT("salonServicesCount"),
              }}
              subCategoryLabels={{
                all: detailT("salonSubCategories.all"),
                waxing: detailT("salonSubCategories.waxing"),
                "hair-care": detailT("salonSubCategories.hair-care"),
                facials: detailT("salonSubCategories.facials"),
                "manicure-pedicure": detailT("salonSubCategories.manicure-pedicure"),
                makeup: detailT("salonSubCategories.makeup"),
              }}
              subCategoryDescs={{
                waxing: detailT("salonCategoriesDesc.waxing"),
                "hair-care": detailT("salonCategoriesDesc.hair-care"),
                facials: detailT("salonCategoriesDesc.facials"),
                "manicure-pedicure": detailT("salonCategoriesDesc.manicure-pedicure"),
                makeup: detailT("salonCategoriesDesc.makeup"),
              }}
            />
          )}
        </section>

        {/* Two-Column Details Area */}
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-12">
            {/* 3. Why Choose Us */}
            <div className="bg-gradient-to-r from-blue-50 to-sky-50 rounded-3xl p-6 sm:p-8 border border-blue-100">
              <h2 className="text-xl font-bold text-gray-900 mb-5">
                {detailT("whyBookWithUs")}
              </h2>
              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  {
                    icon: Shield,
                    label: "Verified Technicians",
                    color: "text-blue-600",
                    desc: "Every professional is background checked and skill verified.",
                  },
                  {
                    icon: BadgeIndianRupee,
                    label: "Transparent Pricing",
                    color: "text-green-600",
                    desc: "Standard pricing arrays with clear quotes and no hidden charges.",
                  },
                  {
                    icon: Clock,
                    label: "Same-Day Service",
                    color: "text-orange-600",
                    desc: "Book a slot and have a specialist arrive at your door same-day.",
                  },
                  {
                    icon: Phone,
                    label: "7-Day Support",
                    color: "text-sky-600",
                    desc: "Help is always just a quick call away, seven days a week.",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex gap-3">
                    <item.icon className={cn("w-6 h-6 shrink-0 mt-0.5", item.color)} />
                    <div>
                      <span className="text-gray-800 text-sm font-bold block">
                        {item.label}
                      </span>
                      <span className="text-gray-400 text-xs block mt-0.5">
                        {item.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. What's Included */}
            {service.serviceInclusions && service.serviceInclusions.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  {detailT("whatsIncluded")}
                </h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {service.serviceInclusions.map((inc) => (
                    <div
                      key={inc}
                      className="flex items-center gap-3 p-3.5 bg-green-50/50 rounded-xl"
                    >
                      <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                      <span className="text-gray-700 text-sm font-semibold">{inc}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. Common Issues We Fix */}
            {service.commonIssues && service.commonIssues.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  {detailT("commonIssues")}
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {service.commonIssues.map((issue) => (
                    <span
                      key={issue}
                      className="bg-blue-50 text-blue-700 text-xs sm:text-sm px-4 py-2 rounded-full font-medium"
                    >
                      {issue}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* 6. FAQ Accordion */}
            {service.faqItems && service.faqItems.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  {detailT("faq")}
                </h2>
                <FaqAccordion items={service.faqItems} />
              </div>
            )}

            {/* 7. Reviews */}
            {reviews.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-5">
                  {detailT("customerReviews")}
                </h2>
                <div className="space-y-5">
                  {reviews.map((r) => (
                    <div
                      key={r.id}
                      className="border-b border-gray-100 pb-5 last:border-0 last:pb-0"
                    >
                      <div className="flex items-center gap-3.5 mb-2.5">
                        {r.image ? (
                          <div className="relative w-9 h-9 rounded-full overflow-hidden">
                            <Image
                              src={r.image}
                              alt={r.customerName}
                              fill
                              className="object-cover"
                            />
                          </div>
                        ) : (
                          <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                            {r.customerName[0]}
                          </div>
                        )}
                        <div>
                          <p className="font-bold text-gray-800 text-sm">
                            {r.customerName}
                          </p>
                          <div className="flex gap-0.5 mt-0.5">
                            {[1, 2, 3, 4, 5].map((i) => (
                              <Star
                                key={i}
                                className={cn(
                                  "w-3 h-3",
                                  i <= r.rating
                                    ? "text-yellow-400 fill-yellow-400"
                                    : "text-gray-200 fill-gray-200"
                                )}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">"{r.comment}"</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Contact & Info Card Sidebar */}
          <div className="space-y-5">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
              <p className="font-bold text-slate-800 mb-3 text-sm">
                {detailT("haveQuestions")}
              </p>
              <a
                href="tel:+916367989006"
                className="flex items-center gap-3.5 p-3.5 bg-blue-50 rounded-2xl hover:bg-blue-100/80 transition-colors"
              >
                <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-blue-600 font-bold text-sm">
                    +91 63679 89006
                  </p>
                  <p className="text-gray-400 text-xs mt-0.5">{detailT("activeTime")}</p>
                </div>
              </a>
            </div>

            <div className="bg-blue-600 rounded-3xl p-6 text-white shadow-lg shadow-blue-600/10">
              <h4 className="font-extrabold text-base mb-2">Verified Protection</h4>
              <p className="text-blue-100 text-xs leading-relaxed">
                All Utility Hub visits come with a ₹10,000 damage coverage warranty, fully certified technicians, and 100% upfront pricing clarity.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 8. Mobile Sticky Booking Bar (Visible only on mobile/tablet viewports) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-5 py-4 z-50 shadow-[0_-8px_30px_rgb(0,0,0,0.08)] flex items-center justify-between pb-safe-bottom">
        <div>
          <p className="text-gray-400 text-[10px] font-semibold uppercase tracking-wider">
            {detailT("startingFrom")}
          </p>
          <p className="font-black text-blue-600 text-xl mt-0.5">
            {formatCurrency(service.startingPrice)}
          </p>
        </div>
        <MobileStickyBar
          serviceCategory={service.category}
          planId={plans[0]?.id || `${service.slug}-visit`}
          planName={plans[0]?.name || detailT("inspectionVisit")}
          price={service.startingPrice}
          bookNowText={detailT("bookNow")}
        />
      </div>
    </div>
  );
}
