import { NextResponse } from 'next/server';
import { saveLead } from '@/lib/db';

export async function POST(request: Request) {
    try {
        const data = await request.json();

        // Simple verification
        if (!data.email || !data.name) {
            return NextResponse.json({ error: 'Name and email are required' }, { status: 400 });
        }

        const savedLead = await saveLead(data);

        // Optional: Webhook to Zapier/Make for Google Sheets
        const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
        if (webhookUrl) {
            try {
                // Serverless environments (like Netlify) can terminate background fetches.
                // We use a small timeout to let the webhook fire without holding up the user too long.
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 sec timeout

                await fetch(webhookUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(savedLead || data),
                    signal: controller.signal
                });
                clearTimeout(timeoutId);
                console.log("Webhook triggered successfully for:", data.email);
            } catch (webhookErr) {
                console.error("Webhook push failed or timed out:", webhookErr);
                // We don't fail the main request if the webhook fails, just log it.
            }
        }

        return NextResponse.json({ success: true, lead: savedLead });
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
