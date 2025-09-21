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
}).refine(data => data.dateRange.from! < data.dateRange.to!, {
  message: 'Check-out date must be after check-in date.',
  path: ['dateRange'],
});

type State = {
  status: 'idle' | 'success' | 'error';
  message: string;
};

export async function submitInquiry(prevState: State, formData: FormData): Promise<State> {
  const rawData = {
    fullName: formData.get('fullName'),
    emailAddress: formData.get('emailAddress'),
    phoneNumber: formData.get('phoneNumber'),
    dateRange: {
      from: new Date(formData.get('dateRange.from') as string),
      to: new Date(formData.get('dateRange.to') as string)
    },
    numberOfGuests: formData.get('numberOfGuests'),
    message: formData.get('message'),
  };
  
  // This is a workaround because FormData doesn't handle nested objects well.
  // The actual dateRange is handled by react-hook-form's state, but we need to create it here
  // for server-side validation from a plain form submission.
  const checkin = formData.get('dateRange.from');
  const checkout = formData.get('dateRange.to');
  
  if (checkin && checkout) {
     rawData.dateRange = { from: new Date(checkin as string), to: new Date(checkout as string)};
  } else {
    // This case will be caught by zod, but we need to provide a valid object structure.
    rawData.dateRange = { from: undefined, to: undefined } as any;
  }
  
  const validated = inquirySchema.safeParse(rawData);

  if (!validated.success) {
    console.error('Validation Error:', validated.error.flatten().fieldErrors);
    return {
      status: 'error',
      message: validated.error.flatten().fieldErrors.dateRange?.[0] || 'Please check your form for errors.',
    };
  }

  try {
    const { fullName, emailAddress, phoneNumber, dateRange, numberOfGuests, message } = validated.data;
    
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
