"use client";

import { useState, useEffect, Suspense } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from '@/i18n/navigation';
import { useSearchParams } from 'next/navigation';
import { User, MapPin, Building, Calendar, MessageSquare, ChevronDown, Loader2, CheckCircle } from 'lucide-react';
import { bookingSchema, BookingFormData } from '@/validations/booking.schema';
import { createBooking } from '@/services/booking.service';
import { useBookingStore } from '@/store/bookingStore';
import { ServiceCategory } from '@/types';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';
import { getServices } from '@/services/services.service';
import { formatCurrency } from '@/utils/format';
import { useCartStore, CartItem } from '@/store/cartStore';

function BookingForm() {
  const t = useTranslations('booking');
  const commonT = useTranslations('common');
  const servicesT = useTranslations('services');
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setLastBookingId, setBooking } = useBookingStore();

  const serviceOptions: { value: ServiceCategory; label: string }[] = [
    { value: 'ac-repair', label: servicesT('ac-repair.title') },
    { value: 'refrigerator-repair', label: servicesT('refrigerator-repair.title') },
    { value: 'washing-machine-repair', label: servicesT('washing-machine-repair.title') },
    { value: 'microwave-repair', label: servicesT('microwave-repair.title') },
    { value: 'led-tv-repair', label: servicesT('led-tv-repair.title') },
    { value: 'beauty-salon', label: servicesT('beauty-salon.title') },
    { value: 'plumbing', label: servicesT('plumbing.title') },
    { value: 'electrician', label: servicesT('electrician.title') },
  ];

  const timeSlots = [
    '8:00 AM – 10:00 AM',
    '10:00 AM – 12:00 PM',
    '12:00 PM – 2:00 PM',
    '2:00 PM – 4:00 PM',
    '4:00 PM – 6:00 PM',
    '6:00 PM – 8:00 PM',
  ];

  const preselectedService = searchParams.get('service');
  const selectedPlanId = searchParams.get('plan');

  const { items: cartItems, getSubtotal, getTax, getGrandTotal, clearCart } = useCartStore();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      serviceCategory: (preselectedService?.replace(/-service$/, '') as ServiceCategory) || undefined,
    },
  });

  // Dynamic service category resolution from first item
  const firstItem = cartItems[0];
  useEffect(() => {
    if (firstItem) {
      setValue('serviceCategory', firstItem.serviceCategory);
    }
  }, [firstItem, setValue]);

  // Auto-import preselected plan from direct url/link query parameters into cart on mount
  useEffect(() => {
    if (preselectedService && selectedPlanId) {
      const match = serviceOptions.find(o => preselectedService.includes(o.value));
      if (match) {
        getServices().then(services => {
          const serviceObj = services.find(s => s.slug === preselectedService);
          if (serviceObj) {
            const planObj = serviceObj.pricingPlans.find(p => p.id === selectedPlanId);
            if (planObj) {
              const alreadyInCart = cartItems.some((i: CartItem) => i.planId === planObj.id);
              if (!alreadyInCart) {
                useCartStore.getState().addItem({
                  serviceCategory: match.value,
                  planId: planObj.id,
                  planName: planObj.name,
                  price: planObj.price,
                  duration: planObj.duration
                });
              }
            }
          }
        });
      }
    }
  }, [preselectedService, selectedPlanId]);

  // Map slug to category and prefill plan details if legacy direct page is loaded without plan parameter
  useEffect(() => {
    if (preselectedService && !selectedPlanId) {
      const match = serviceOptions.find(o => preselectedService.includes(o.value));
      if (match) {
        setValue('serviceCategory', match.value);
      }
    }
  }, [preselectedService, setValue, serviceOptions]);

  const selectedTime = watch('preferredTime');
  const selectedDateStr = watch('preferredDate');

  const getSlotStartHour = (slot: string): number => {
    if (slot.startsWith('8:00 AM')) return 8;
    if (slot.startsWith('10:00 AM')) return 10;
    if (slot.startsWith('12:00 PM')) return 12;
    if (slot.startsWith('2:00 PM')) return 14;
    if (slot.startsWith('4:00 PM')) return 16;
    if (slot.startsWith('6:00 PM')) return 18;
    return 0;
  };

  const isSlotAvailable = (slot: string): boolean => {
    if (!selectedDateStr) return true;
    
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const todayStr = `${yyyy}-${mm}-${dd}`;
    
    if (selectedDateStr === todayStr) {
      const slotHour = getSlotStartHour(slot);
      const slotDate = new Date();
      slotDate.setHours(slotHour, 0, 0, 0);
      
      const diffMs = slotDate.getTime() - today.getTime();
      const diffHours = diffMs / (1000 * 60 * 60);
      
      return diffHours >= 2;
    }
    
    if (selectedDateStr < todayStr) return false;
    
    return true;
  };

  useEffect(() => {
    if (selectedDateStr && selectedTime) {
      if (!isSlotAvailable(selectedTime)) {
        setValue('preferredTime', '', { shouldValidate: true });
      }
    }
  }, [selectedDateStr, selectedTime]);

  const onSubmit = async (data: BookingFormData) => {
    setSubmitting(true);
    try {
      const { city: _, ...rest } = data;

      // Construct formal booking payload
      const payload = {
        ...rest,
        city: 'Alwar',
        lineItems: cartItems.map((item: CartItem) => ({
          id: item.id,
          serviceCategory: item.serviceCategory,
          subCategory: item.subCategory,
          planId: item.planId,
          planName: item.planName,
          price: item.price,
          quantity: item.quantity,
          duration: item.duration,
          status: 'pending' as const
        })),
        subtotal: getSubtotal(),
        tax: getTax(),
        grandTotal: getGrandTotal()
      };

      const res = await createBooking(payload);
      if (res.success && res.data) {
        setLastBookingId(res.data.id);
        setBooking(res.data);
        clearCart(); // Clear the cart on successful booking
        router.push('/booking-success');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  const minDateStr = `${yyyy}-${mm}-${dd}`;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Section 1: Personal Info */}
      <div className="p-6 sm:p-8 border-b border-gray-100">
        <h2 className="font-bold text-gray-900 text-lg mb-5 flex items-center gap-2">
          <span className="w-6 h-6 bg-blue-600 text-white rounded-full text-xs flex items-center justify-center">1</span>
          {t('personal')}
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('fullName')}</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                {...register('fullName')}
                type="text"
                placeholder="Rajesh Kumar"
                className={cn(
                  'w-full pl-9 pr-3 py-3 rounded-xl border text-sm outline-none transition-colors',
                  errors.fullName
                    ? 'border-red-400 bg-red-50 focus:border-red-500'
                    : 'border-gray-200 focus:border-blue-500'
                )}
              />
            </div>
            {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('phone')}</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">+91</span>
              <input
                {...register('phoneNumber')}
                type="tel"
                placeholder="9876543210"
                maxLength={10}
                className={cn(
                  'w-full pl-10 pr-3 py-3 rounded-xl border text-sm outline-none transition-colors',
                  errors.phoneNumber
                    ? 'border-red-400 bg-red-50 focus:border-red-500'
                    : 'border-gray-200 focus:border-blue-500'
                )}
              />
            </div>
            {errors.phoneNumber && <p className="text-red-500 text-xs mt-1">{errors.phoneNumber.message}</p>}
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('address')}</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
              <textarea
                {...register('address')}
                rows={2}
                placeholder="House no., Street, Area, Locality"
                className={cn(
                  'w-full pl-9 pr-3 py-3 rounded-xl border text-sm outline-none transition-colors resize-none',
                  errors.address
                    ? 'border-red-400 bg-red-50 focus:border-red-500'
                    : 'border-gray-200 focus:border-blue-500'
                )}
              />
            </div>
            {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('city')}</label>
            <div className="relative">
              <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value="Alwar"
                disabled
                className="w-full pl-9 pr-3 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-500 text-sm cursor-not-allowed"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Service Details */}
      <div className="p-6 sm:p-8 border-b border-gray-100">
        <h2 className="font-bold text-gray-900 text-lg mb-5 flex items-center gap-2">
          <span className="w-6 h-6 bg-blue-600 text-white rounded-full text-xs flex items-center justify-center">2</span>
          {t('serviceDetails')}
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">{t('serviceRequired')}</label>
            
            {cartItems.length > 0 ? (
              /* Itemized Cart Summary inside Booking Form */
              <div className="space-y-3 mb-2 bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-100 animate-in fade-in slide-in-from-top-2 duration-200">
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Selected Services ({cartItems.length})</label>
                <div className="space-y-2">
                  {cartItems.map((item: CartItem) => (
                    <div key={item.id} className="flex justify-between items-center bg-white border border-gray-100 px-4 py-3 rounded-xl shadow-sm">
                      <div>
                        <h4 className="font-extrabold text-slate-800 text-xs leading-snug">{item.planName}</h4>
                        <p className="text-[9px] text-gray-400 font-extrabold uppercase mt-0.5">
                          {serviceOptions.find(o => o.value === item.serviceCategory)?.label || item.serviceCategory}
                          {item.subCategory && ` › ${item.subCategory}`}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-[10px] font-extrabold text-gray-400">Qty: {item.quantity}</p>
                        <p className="text-xs font-black text-blue-600 mt-0.5">{formatCurrency(item.price * item.quantity)}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Total Summary */}
                <div className="pt-3 border-t border-slate-200/60 flex justify-between items-baseline mt-4 px-1">
                  <span className="text-gray-500 font-bold text-xs uppercase tracking-wider">Total Booking Amount:</span>
                  <span className="text-lg font-black text-blue-600">{formatCurrency(getGrandTotal())}</span>
                </div>
                <input type="hidden" {...register('serviceCategory')} />
              </div>
            ) : (
              /* Fallback Single Service dropdown for backwards compatibility */
              <div className="relative">
                <select
                  {...register('serviceCategory')}
                  className={cn(
                    'w-full px-4 py-3 rounded-xl border text-sm outline-none transition-colors appearance-none bg-white',
                    errors.serviceCategory
                      ? 'border-red-400 bg-red-50'
                      : 'border-gray-200 focus:border-blue-500'
                  )}
                >
                  <option value="">{t('serviceRequired')}</option>
                  {serviceOptions.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            )}
            {errors.serviceCategory && <p className="text-red-500 text-xs mt-1">{errors.serviceCategory.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('preferredDate')}</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                {...register('preferredDate')}
                type="date"
                min={minDateStr}
                className={cn(
                  'w-full pl-9 pr-3 py-3 rounded-xl border text-sm outline-none transition-colors',
                  errors.preferredDate
                    ? 'border-red-400 bg-red-50'
                    : 'border-gray-200 focus:border-blue-500'
                )}
              />
            </div>
            {errors.preferredDate && <p className="text-red-500 text-xs mt-1">{errors.preferredDate.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('preferredTime')}</label>
            <div className="grid grid-cols-2 gap-2 mt-1">
              {timeSlots.map(slot => {
                const available = isSlotAvailable(slot);
                return (
                  <button
                    type="button"
                    key={slot}
                    disabled={!available}
                    onClick={() => setValue('preferredTime', slot, { shouldValidate: true })}
                    className={cn(
                      'text-xs py-2 px-2 rounded-lg border font-medium transition-all',
                      selectedTime === slot
                        ? 'bg-blue-600 text-white border-blue-600'
                        : available
                          ? 'border-gray-200 text-gray-600 hover:border-blue-300 cursor-pointer'
                          : 'border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed opacity-50'
                    )}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
            <input type="hidden" {...register('preferredTime')} />
            {errors.preferredTime && <p className="text-red-500 text-xs mt-1">{errors.preferredTime.message}</p>}
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('problem')}</label>
            <div className="relative">
              <MessageSquare className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
              <textarea
                {...register('problemDescription')}
                rows={3}
                placeholder="Please describe the issue you're facing."
                className={cn(
                  'w-full pl-9 pr-3 py-3 rounded-xl border text-sm outline-none transition-colors resize-none',
                  errors.problemDescription
                    ? 'border-red-400 bg-red-50'
                    : 'border-gray-200 focus:border-blue-500'
                )}
              />
            </div>
            {errors.problemDescription && <p className="text-red-500 text-xs mt-1">{errors.problemDescription.message}</p>}
          </div>
        </div>
      </div>

      {/* Submit */}
      <div className="p-6 sm:p-8 bg-gray-50">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-500 text-center sm:text-left">
            <p className="flex items-center gap-1.5 text-green-600 font-medium">
              <CheckCircle className="w-4 h-4" /> {t('noPayment')}
            </p>
            <p className="mt-0.5">Our team will call you to confirm the booking.</p>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto min-w-[180px] flex items-center justify-center gap-2 bg-blue-600 text-white font-bold px-8 py-3.5 rounded-xl hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-lg shadow-blue-600/20"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {t('submitting')}
              </>
            ) : (
              t('confirm')
            )}
          </button>
        </div>
      </div>
    </form>
  );
}

export default function BookingPage() {
  const t = useTranslations('booking');

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">{t('title')}</h1>
          <p className="text-blue-200">{t('subtitle')}</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Trust indicators */}
        <div className="flex flex-wrap items-center justify-center gap-5 mb-8 text-sm text-gray-500">
          {[
            t('trust.noAdvance'),
            t('trust.verified'),
            t('trust.upfront'),
            t('trust.doorstep'),
          ].map(item => (
            <span key={item} className="font-medium">{item}</span>
          ))}
        </div>

        <Suspense fallback={<div className="bg-white rounded-2xl h-[600px] animate-pulse border border-gray-100" />}>
          <BookingForm />
        </Suspense>
      </div>
    </div>
  );
}
