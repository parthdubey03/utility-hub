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
} from "lucide-react";
import { getServiceBySlug, getServices } from "@/services/services.service";
import { mockTestimonials } from "@/mock/testimonials.mock";
import { cn } from "@/lib/utils";
import FaqAccordion from "@/components/features/FaqAccordion";

interface Props {
  params: Promise<{ slug: string }>;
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

const pricingPlans = [
  {
    name: "Basic",
    desc: "Inspection + minor fix",
    price: null,
    suffix: "Starting price",
    cta: "Book Basic",
  },
  {
    name: "Standard",
    desc: "Full service + parts if needed",
    price: null,
    suffix: "+ parts extra",
    cta: "Book Standard",
    popular: true,
  },
  {
    name: "Premium",
    desc: "Priority service + warranty",
    price: null,
    suffix: "All inclusive",
    cta: "Book Premium",
  },
];

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const plans = pricingPlans.map((p, i) => ({
    ...p,
    price: service.startingPrice + i * 100,
  }));

  const reviews = mockTestimonials
    .filter((t) =>
      t.serviceType.toLowerCase().includes(service.category.split("-")[0])
    )
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Banner */}
      <div className="relative h-64 sm:h-80 lg:h-96 overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/30 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 max-w-7xl mx-auto left-0 right-0">
          <Link
            href="/services"
            className="flex items-center gap-1.5 text-white/80 text-sm mb-3 hover:text-white transition-colors w-fit"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Services
          </Link>
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white">
                {service.title}
              </h1>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center gap-1 bg-white/20 rounded-full px-2.5 py-1">
                  <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                  <span className="text-white text-sm font-semibold">
                    {service.rating}
                  </span>
                  <span className="text-white/70 text-xs">
                    ({service.reviewCount.toLocaleString()} reviews)
                  </span>
                </div>
              </div>
            </div>
            <Link
              href={`/book?service=${service.slug}`}
              className="bg-blue-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-lg"
            >
              Book Now - from ₹{service.startingPrice}
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-3">
                About This Service
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {service.longDescription}
              </p>
            </div>

            {/* Inclusions */}
            {service.serviceInclusions && service.serviceInclusions.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  What's Included
                </h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {service.serviceInclusions.map((inc) => (
                    <div
                      key={inc}
                      className="flex items-center gap-3 p-3 bg-green-50 rounded-xl"
                    >
                      <CheckCircle className="w-5 h-5 text-green-500 shrink-0" />
                      <span className="text-gray-700 text-sm">{inc}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Common Issues */}
            {service.commonIssues && service.commonIssues.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Common Issues We Fix
                </h2>
                <div className="flex flex-wrap gap-2">
                  {service.commonIssues.map((issue) => (
                    <span
                      key={issue}
                      className="bg-blue-50 text-blue-700 text-sm px-3 py-1.5 rounded-full font-medium"
                    >
                      {issue}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Why Choose Us mini */}
            <div className="bg-gradient-to-r from-blue-50 to-sky-50 rounded-2xl p-6 border border-blue-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Why Book With Utility Hub?
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: Shield,
                    label: "Verified Technicians",
                    color: "text-blue-600",
                  },
                  {
                    icon: BadgeIndianRupee,
                    label: "Transparent Pricing",
                    color: "text-green-600",
                  },
                  {
                    icon: Clock,
                    label: "Same-Day Service",
                    color: "text-orange-600",
                  },
                  {
                    icon: Phone,
                    label: "7-Day Support",
                    color: "text-sky-600",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <item.icon className={cn("w-5 h-5", item.color)} />
                    <span className="text-gray-700 text-sm font-medium">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ */}
            {service.faqItems && service.faqItems.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">FAQ</h2>
                <FaqAccordion items={service.faqItems} />
              </div>
            )}

            {/* Reviews */}
            {reviews.length > 0 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  Customer Reviews
                </h2>
                <div className="space-y-4">
                  {reviews.map((r) => (
                    <div
                      key={r.id}
                      className="border-b border-gray-100 pb-4 last:border-0 last:pb-0"
                    >
                      <div className="flex items-center gap-3 mb-2">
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
                          <p className="font-semibold text-gray-800 text-sm">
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
                      <p className="text-gray-600 text-sm">"{r.comment}"</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar - Pricing */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-20">
              <div className="p-5 border-b border-gray-100">
                <h3 className="font-bold text-gray-900 text-lg">Choose a Plan</h3>
                <p className="text-gray-400 text-sm mt-1">
                  Pick what suits your need
                </p>
              </div>
              <div className="p-4 space-y-3">
                {plans.map((plan) => (
                  <Link
                    key={plan.name}
                    href={`/book?service=${service.slug}`}
                    className={cn(
                      "relative block p-4 rounded-xl border-2 cursor-pointer transition-all",
                      plan.popular
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-100 hover:border-blue-200"
                    )}
                  >
                    {plan.popular && (
                      <span className="absolute -top-2.5 left-4 bg-blue-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                        Most Popular
                      </span>
                    )}
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-bold text-gray-900">{plan.name}</p>
                        <p className="text-gray-500 text-xs mt-0.5">{plan.desc}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-blue-600 text-lg">
                          ₹{plan.price}
                        </p>
                        <p className="text-gray-400 text-xs">{plan.suffix}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="p-4 pt-0">
                <Link
                  href={`/book?service=${service.slug}`}
                  className="block w-full bg-blue-600 text-center text-white font-bold py-3.5 rounded-xl hover:bg-blue-700 transition-colors"
                >
                  Book This Service
                </Link>
                <p className="text-center text-xs text-gray-400 mt-2">
                  No advance payment required
                </p>
              </div>
            </div>

            {/* Quick contact */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <p className="font-semibold text-gray-800 mb-3 text-sm">
                Have questions?
              </p>
              <a
                href="tel:+918888888888"
                className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
              >
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-blue-600 font-bold text-sm">
                    +91 88888 88888
                  </p>
                  <p className="text-gray-400 text-xs">Mon–Sun, 8 AM – 9 PM</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
