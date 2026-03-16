import Link from 'next/link';
import { Button } from '@/components/Button';
import { Calendar, CheckCircle2 } from 'lucide-react';

export default function Booking() {
    return (
        <div className="min-h-screen bg-background flex flex-col items-center py-20 px-4">
            <div className="max-w-3xl w-full text-center space-y-8">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-green-500/10 text-green-500 mb-4">
                    <CheckCircle2 size={32} />
                </div>
                <h1 className="text-4xl font-bold">Application Received!</h1>
                <p className="text-xl text-muted">
                    You are one step away. Please book your strategy session below to finalize your enrollment.
                </p>

                <div className="bg-secondary border border-border rounded-xl p-4 min-h-[600px] flex items-center justify-center relative">
                    {/* Calendar Embed Placeholder */}
                    <div className="text-center space-y-4">
                        <Calendar size={48} className="mx-auto text-muted" />
                        <h3 className="text-xl font-medium">Calendar Embed</h3>
                        <p className="text-muted text-sm max-w-md">
                            Replace this div with your Calendly or Cal.com iframe.
                            <br />
                            <code>{`<iframe src="..."></iframe>`}</code>
                        </p>
                    </div>
                </div>

                <div className="text-sm text-muted">
                    Please ensure you are in a quiet place for your call.
                </div>
            </div>
        </div>
    );
}
