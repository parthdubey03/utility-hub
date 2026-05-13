import { z } from 'zod';

export const bookingSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters').max(100),
  phoneNumber: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  address: z.string().min(10, 'Please enter a complete address').max(200),
  city: z.string().min(2, 'City is required').max(50),
  serviceCategory: z.enum([
    'ac-repair', 'refrigerator-repair', 'washing-machine-repair',
    'microwave-repair', 'led-tv-repair', 'beauty-salon',
    'plumbing', 'electrician', 'home-cleaning',
  ] as const),
  preferredDate: z.string().min(1, 'Preferred date is required'),
  preferredTime: z.string().min(1, 'Preferred time is required'),
  problemDescription: z.string().min(10, 'Please describe the issue (at least 10 characters)').max(500),
});

export type BookingFormData = z.infer<typeof bookingSchema>;
