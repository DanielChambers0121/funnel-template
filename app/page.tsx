import Link from 'next/link';
import { Button } from '@/components/Button';
import { Check, Star, TrendingUp, Users, Shield } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-widest text-primary">LADDER</div>
          <Link href="/application">
            <Button size="sm">Apply Now</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 text-center bg-[url('/grid.svg')] bg-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background pointer-events-none"></div>
        <div className="container mx-auto max-w-4xl relative z-10">
          <div className="inline-block px-4 py-1 mb-6 border border-primary/30 rounded-full bg-primary/10 text-primary text-sm font-medium tracking-wide">
            EXCLUSIVE TRAINING FOR ASPIRING INVESTORS
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            <span className="text-muted-foreground block text-2xl md:text-3xl font-medium mb-4">Military Veteran Reveals:</span>
            The &quot;£3K-Per-Deal&quot; System That Generated <span className="text-primary">£720,000 In 12 Months</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted text-pretty max-w-2xl mx-auto mb-10">
            Without needing a mortgage, large deposits, or previous experience.
            Learn the exact system used to control property assets for massive returns.
          </p>

          {/* VSL Placeholder */}
          <div className="aspect-video w-full max-w-3xl mx-auto bg-secondary border border-border rounded-xl shadow-2xl flex items-center justify-center mb-10 group cursor-pointer relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
            <div className="h-20 w-20 bg-primary rounded-full flex items-center justify-center pl-1 shadow-lg group-hover:scale-110 transition-transform">
              <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-black border-b-[10px] border-b-transparent ml-1"></div>
            </div>
            <p className="absolute bottom-4 text-muted text-sm">Case Study Video Loading...</p>
          </div>

          <Link href="/application">
            <Button className="text-lg px-10 py-6 shadow-[0_0_30px_-5px_var(--color-primary)] hover:shadow-[0_0_50px_-5px_var(--color-primary)]">
              Yes, I Want To Apply For The Academy
            </Button>
          </Link>
          <p className="mt-4 text-sm text-muted">Limited Spots Available this Month</p>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 border-y border-border bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-muted opacity-60">
            <div className="flex items-center justify-center gap-2"><Shield /> 100% Success Rate</div>
            <div className="flex items-center justify-center gap-2"><Users /> 120+ Students</div>
            <div className="flex items-center justify-center gap-2"><TrendingUp /> £720k Revenue</div>
            <div className="flex items-center justify-center gap-2"><Star /> 5-Star Rated</div>
          </div>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="py-24 px-4 bg-secondary">
        <div className="container mx-auto max-w-5xl grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">The Old Way Of Inserting Property Is <span className="text-red-500">Broken</span></h2>
            <div className="space-y-6 text-muted">
              <p className="border-l-2 border-red-500 pl-4">Requires huge deposits (£50k+) just to get started.</p>
              <p className="border-l-2 border-red-500 pl-4">Takes months to complete a single purchase.</p>
              <p className="border-l-2 border-red-500 pl-4">High risk if the market turns.</p>
              <p className="border-l-2 border-red-500 pl-4">Years to see a real ROI.</p>
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">The Deal Sourcing Way <span className="text-primary">(New)</span></h2>
            <div className="space-y-6 text-foreground">
              <div className="flex gap-4">
                <div className="h-6 w-6 rounded-full bg-primary/20 text-primary flex items-center justify-center mt-1"><Check size={14} /></div>
                <p>No Mortgages or Deposits required.</p>
              </div>
              <div className="flex gap-4">
                <div className="h-6 w-6 rounded-full bg-primary/20 text-primary flex items-center justify-center mt-1"><Check size={14} /></div>
                <p>Controlling assets instead of owning liabilities.</p>
              </div>
              <div className="flex gap-4">
                <div className="h-6 w-6 rounded-full bg-primary/20 text-primary flex items-center justify-center mt-1"><Check size={14} /></div>
                <p>Generate £3k - £5k fees per deal immediately.</p>
              </div>
              <div className="flex gap-4">
                <div className="h-6 w-6 rounded-full bg-primary/20 text-primary flex items-center justify-center mt-1"><Check size={14} /></div>
                <p>Scale Rapidly with Low Overhead.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bio */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="w-32 h-32 bg-gray-700 rounded-full mx-auto mb-8 border-4 border-primary shadow-xl overflow-hidden">
            {/* Image Placeholder */}
            <div className="w-full h-full bg-gray-600 flex items-center justify-center text-xs text-muted">PROFILE IMG</div>
          </div>
          <h2 className="text-3xl font-bold mb-4">Meet The Founder</h2>
          <p className="text-xl text-primary font-medium mb-8">Role / Title Here</p>
          <p className="text-muted leading-relaxed max-w-2xl mx-auto">
            &quot;I went from a standard 9-5 to building a property empire. It wasn&apos;t luck. It was a system.
            I realized that you don&apos;t need money to make money in property—you need knowledge.
            Now, I help others do the exact same thing.&quot;
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border mt-20 text-center text-muted text-sm">
        <p>© {new Date().getFullYear()} Ladder Properties / Template. All Rights Reserved.</p>
        <div className="flex justify-center gap-6 mt-4">
          <Link href="#" className="hover:text-primary">Privacy Policy</Link>
          <Link href="#" className="hover:text-primary">Terms of Service</Link>
        </div>
      </footer>
    </main>
  );
}
