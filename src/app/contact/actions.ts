'use server';

import { z } from 'zod';
import { sendConfirmationEmail } from '@/ai/flows/automated-inquiry-confirmation';
import type { DateRange } from 'react-day-picker';

export const inquirySchema = z.object({
  fullName: z.string().min(2, { message: 'Full name must be at least 2 characters.' }),
  emailAddress: z.string().email({ message: 'Please enter a valid email address.' }),
  phoneNumber: z.string().min(10, { message: 'Please enter a valid phone number.' }),
  dateRange: z.custom<DateRange>().refine(date => !!date?.from && !!date?.to, 'Please select a check-in and check-out date.'),
  numberOfGuests: z.coerce.number().min(1, { message: 'Must have at least 1 guest.' }),
  message: z.string().max(500, 'Message is too long.').optional(),
}).refine((data) => {
    if (data.dateRange.from && data.dateRange.to) {
        return data.dateRange.to > data.dateRange.from;
    }
    return true;
}, {
  message: 'Check-out date must be after check-in date.',
  path: ['dateRange'],
});

type State = {
  status: 'idle' | 'success' | 'error';
  message: string;
};

export async function submitInquiry(prevState: State, formData: FormData): Promise<State> {
  
  const fromValue = formData.get('dateRange.from');
  const toValue = formData.get('dateRange.to');

  const rawData = {
    fullName: formData.get('fullName'),
    emailAddress: formData.get('emailAddress'),
    phoneNumber: formData.get('phoneNumber'),
    dateRange: {
      from: fromValue ? new Date(fromValue as string) : undefined,
      to: toValue ? new Date(toValue as string) : undefined
    },
    numberOfGuests: formData.get('numberOfGuests'),
    message: formData.get('message'),
  };
  
  const validated = inquirySchema.safeParse(rawData);

  if (!validated.success) {
    console.error('Validation Error:', validated.error.flatten().fieldErrors);
    const firstError = Object.values(validated.error.flatten().fieldErrors)[0]?.[0];
    return {
      status: 'error',
      message: firstError || 'Please check your form for errors.',
    };
  }

  try {
    const { fullName, emailAddress, phoneNumber, dateRange, numberOfGuests, message } = validated.data;
    
    // The refine ensures from and to are present.
    await sendConfirmationEmail({
      fullName,
      emailAddress,
      phoneNumber,
      checkInDate: dateRange.from!.toLocaleDateString('en-US'),
      checkOutDate: dateRange.to!.toLocaleDateString('en-US'),
      numberOfGuests,
      message: message || 'No special requests.',
    });

    return { status: 'success', message: 'Inquiry submitted successfully.' };
  } catch (error) {
    console.error('Submission Error:', error);
    return { status: 'error', message: 'An unexpected error occurred on the server.' };
  }
}
