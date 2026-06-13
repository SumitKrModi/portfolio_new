import { NextRequest, NextResponse } from 'next/server';
import * as z from 'zod';
import fs from 'fs/promises';
import path from 'path';

// Schema matching client-side contact validation
const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(3),
  message: z.string().min(10),
  honeypot: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // Validate request body
    const result = contactSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid fields', details: result.error.format() },
        { status: 400 }
      );
    }

    const { name, email, subject, message, honeypot } = result.data;

    // Honeypot check - ignore spam
    if (honeypot) {
      return NextResponse.json({ success: true, message: 'Filtered by spam filters.' });
    }

    // Capture submission data
    const submission = {
      id: Math.random().toString(36).substring(2, 9),
      name,
      email,
      subject,
      message,
      submittedAt: new Date().toISOString(),
    };

    // If Resend API Key is available, we could integrate Resend email delivery here:
    // const resendKey = process.env.RESEND_API_KEY;
    // if (resendKey) { ... send email ... }

    // Local file write backup for developer confirmation
    const submissionsPath = path.join(process.cwd(), 'submissions.json');
    let submissions = [];

    try {
      const data = await fs.readFile(submissionsPath, 'utf-8');
      submissions = JSON.parse(data);
    } catch (e) {
      // File doesn't exist yet, which is fine
    }

    submissions.push(submission);
    await fs.writeFile(submissionsPath, JSON.stringify(submissions, null, 2), 'utf-8');

    console.log(`[Contact Submission Logged]:`, submission);

    return NextResponse.json({
      success: true,
      message: 'Message logged successfully.',
    });
  } catch (error: any) {
    console.error('API Contact route error:', error);
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    );
  }
}
