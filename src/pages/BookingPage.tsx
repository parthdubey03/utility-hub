import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { User, MapPin, Building, Calendar, MessageSquare, ChevronDown, Loader2, CheckCircle } from 'lucide-react';
import { bookingSchema, BookingFormData } from '../validations/booking.schema';
import { BookingService } from '../services/booking.service';
import { useBookingStore } from '../store/bookingStore';
import { ServiceCategory } from '../types';
import { cn } from '../lib/cn';

const serviceOptions: { value: ServiceCategory; label: string }[] = [
  { value: 'ac-repair', label: 'AC Repair & Service' },
  { value: 'refrigerator-repair', label: 'Refrigerator Repair' },
  { value: 'washing-machine-repair', label: 'Washing Machine Repair' },
  { value: 'microwave-repair', label: 'Microwave Repair' },
  { value: 'led-tv-repair', label: 'LED TV Repair' },
  { value: 'beauty-salon', label: 'Beauty Salon At Home' },
  { value: 'plumbing', label: 'Plumbing Services' },
  { value: 'electrician', label: 'Electrician Services' },
  { value: 'home-cleaning', label: 'Home Cleaning' },
];

const timeSlots = [
  '8:00 AM – 10:00 AM',
  '10:00 AM – 12:00 PM',
  '12:00 PM – 2:00 PM',
  '2:00 PM – 4:00 PM',
  '4:00 PM – 6:00 PM',
  '6:00 PM – 8:00 PM',
];

const cities = ['Indore', 'Bhopal', 'Jabalpur', 'Gwalior', 'Ujjain', 'Ratlam', 'Sagar', 'Dewas', 'Other'];

export default function BookingPage() {
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { setLastBookingId } = useBookingStore();

  const preselectedService = searchParams.get('service');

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

  // Map slug to category
  useEffect(() => {
    if (preselectedService) {
      const match = serviceOptions.find(o => preselectedService.includes(o.value));
      if (match) setValue('serviceCategory', match.value);
    }
  }, [preselectedService, setValue]);

  const selectedTime = watch('preferredTime');

  const onSubmit = async (data: BookingFormData) => {
    setSubmitting(true);
    try {
      const res = await BookingService.createBooking(data);
      if (res.success && res.data) {
        setLastBookingId(res.data.id);
        navigate('/booking-success');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateStr = minDate.toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Book a Service</h1>
          <p className="text-blue-200">Fill in the details below. A technician will contact you to confirm.</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Trust indicators */}
        <div className="flex flex-wrap items-center justify-center gap-5 mb-8 text-sm text-gray-500">
          {[
            '✓ No advance payment',
            '✓ Verified technician',
            '✓ Upfront pricing',
            '✓ Doorstep service',
          ].map(t => (
            <span key={t} className="font-medium">{t}</span>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Section 1: Personal Info */}
          <div className="p-6 sm:p-8 border-b border-gray-100">
            <h2 className="font-bold text-gray-900 text-lg mb-5 flex items-center gap-2">
              <span className="w-6 h-6 bg-blue-600 text-white rounded-full text-xs flex items-center justify-center">1</span>
              Your Details
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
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
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Mobile Number</label>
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
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Address</label>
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
                <label className="block text-sm font-medium text-gray-700 mb-1.5">City</label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <select
                    {...register('city')}
                    className={cn(
                      'w-full pl-9 pr-3 py-3 rounded-xl border text-sm outline-none transition-colors appearance-none bg-white',
                      errors.city
                        ? 'border-red-400 bg-red-50'
                        : 'border-gray-200 focus:border-blue-500'
                    )}
                  >
                    <option value="">Select city</option>
                    {cities.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
                {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>}
              </div>
            </div>
          </div>

          {/* Section 2: Service Details */}
          <div className="p-6 sm:p-8 border-b border-gray-100">
            <h2 className="font-bold text-gray-900 text-lg mb-5 flex items-center gap-2">
              <span className="w-6 h-6 bg-blue-600 text-white rounded-full text-xs flex items-center justify-center">2</span>
              Service Details
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Service Required</label>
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
                    <option value="">Select a service</option>
                    {serviceOptions.map(o => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
                {errors.serviceCategory && <p className="text-red-500 text-xs mt-1">{errors.serviceCategory.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Preferred Date</label>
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
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Preferred Time Slot</label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  {timeSlots.map(slot => (
                    <button
                      type="button"
                      key={slot}
                      onClick={() => setValue('preferredTime', slot, { shouldValidate: true })}
                      className={cn(
                        'text-xs py-2 px-2 rounded-lg border font-medium transition-all',
                        selectedTime === slot
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'border-gray-200 text-gray-600 hover:border-blue-300'
                      )}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
                <input type="hidden" {...register('preferredTime')} />
                {errors.preferredTime && <p className="text-red-500 text-xs mt-1">{errors.preferredTime.message}</p>}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Describe the Problem</label>
                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                  <textarea
                    {...register('problemDescription')}
                    rows={3}
                    placeholder="Please describe the issue you're facing. The more details, the better prepared our technician will be."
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
                  <CheckCircle className="w-4 h-4" /> No payment required now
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
                    Submitting...
                  </>
                ) : (
                  'Confirm Booking'
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
