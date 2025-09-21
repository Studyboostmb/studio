interface EmailArgs {
  to: string;
  subject: string;
  body: string;
}

/**
 * Mocks sending an email by logging the details to the console.
 * In a real-world application, this function would integrate with an
 * email sending service like SendGrid, Resend, or AWS SES.
 */
export async function sendEmail({ to, subject, body }: EmailArgs): Promise<void> {
  console.log('--- Sending Email (Mock) ---');
  console.log(`To: ${to}`);
  console.log(`Subject: ${subject}`);
  console.log('--- Body ---');
  console.log(body);
  console.log('--------------------------');
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));

  return Promise.resolve();
}
