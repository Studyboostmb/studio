import { z } from 'zod';
import type { DateRange } from 'react-day-picker';

export const inquirySchema = z.object({
  fullName: z.string().min(2, { message: 'Full name must be at least 2 characters.' }),
  emailAddress: z.string().email({ message: 'Please enter a valid email address.' }),
  phoneNumber: z.string().min(10, { message: 'Please enter a valid phone number.' }),
  dateRange: z.custom<DateRange>().refine(date => !!date?.from, 'Please select a check-in date.'),
  numberOfGuests: z.coerce.number().min(1, { message: 'Must have at least 1 guest.' }),
  message: z.string().max(500, 'Message is too long.').optional(),
});
