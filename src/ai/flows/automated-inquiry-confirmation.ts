'use server';

/**
 * @fileOverview Sends an automated confirmation email to the user after submitting an inquiry.
 *
 * - sendConfirmationEmail - Sends the confirmation email.
 * - InquiryConfirmationInput - The input type for the sendConfirmationEmail function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {sendEmail} from '@/src/services/email-service';

const InquiryConfirmationInputSchema = z.object({
  fullName: z.string().describe('The full name of the person submitting the inquiry.'),
  emailAddress: z.string().email().describe('The email address of the person submitting the inquiry.'),
  phoneNumber: z.string().describe('The phone number of the person submitting the inquiry.'),
  checkInDate: z.string().describe('The check-in date for the inquiry.'),
  checkOutDate: z.string().describe('The check-out date for the inquiry.'),
  numberOfGuests: z.number().describe('The number of guests for the inquiry.'),
  message: z.string().describe('Any special requests or additional information.'),
});

export type InquiryConfirmationInput = z.infer<typeof InquiryConfirmationInputSchema>;

export async function sendConfirmationEmail(input: InquiryConfirmationInput): Promise<void> {
  await sendConfirmationEmailFlow(input);
}

const prompt = ai.definePrompt({
  name: 'inquiryConfirmationPrompt',
  input: {schema: InquiryConfirmationInputSchema},
  prompt: `Dear {{{fullName}}},

Thank you for your inquiry! We have received your request for a booking at Olive Hotel BEED.

Here is a summary of your inquiry:

*   Check-in Date: {{{checkInDate}}}
*   Check-out Date: {{{checkOutDate}}}
*   Number of Guests: {{{numberOfGuests}}}
*   Message: {{{message}}}

We will get back to you as soon as possible.

Sincerely,
Olive Hotel BEED`,
});

const sendConfirmationEmailFlow = ai.defineFlow(
  {
    name: 'sendConfirmationEmailFlow',
    inputSchema: InquiryConfirmationInputSchema,
  },
  async input => {
    const emailBody = (await prompt(input)).output;

    if (!emailBody) {
      throw new Error('Email body is empty.');
    }

    await sendEmail({
      to: input.emailAddress,
      subject: 'Olive Hotel BEED - Inquiry Confirmation',
      body: emailBody,
    });
  }
);
