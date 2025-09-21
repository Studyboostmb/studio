'use server';

import { z } from 'zod';
import { sendConfirmationEmail } from '@/ai/flows/automated-inquiry-confirmation';
import { inquirySchema } from './schema';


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

  const { dateRange } = validated.data;
  
  if (!dateRange?.from || !dateRange?.to) {
    return {
      status: 'error',
      message: 'Please select a check-in and check-out date.',
    };
  }

  if (dateRange.from.getTime() >= dateRange.to.getTime()) {
      return {
          status: 'error',
          message: 'Check-out date must be after check-in date.',
      };
  }

  try {
    const { fullName, emailAddress, phoneNumber, numberOfGuests, message } = validated.data;
    
    await sendConfirmationEmail({
      fullName,
      emailAddress,
      phoneNumber,
      checkInDate: dateRange.from.toLocaleDateString('en-US'),
      checkOutDate: dateRange.to.toLocaleDateString('en-US'),
      numberOfGuests,
      message: message || 'No special requests.',
    });

    return { status: 'success', message: 'Inquiry submitted successfully.' };
  } catch (error) {
    console.error('Submission Error:', error);
    return { status: 'error', message: 'An unexpected error occurred on the server.' };
  }
}
