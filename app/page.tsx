import Link from "next/link";
import { Sun, Clock, FileCheck, MapPin } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-5 border-b">
        <div className="flex items-center gap-2 font-bold text-lg">
          <Sun className="h-5 w-5 text-amber-500" />
          SunStamp
        </div>
        <div className="flex items-center gap-4">
          <Link href="/sign-in" className="text-sm font-medium text-neutral-600 hover:text-neutral-900">
            Sign in
          </Link>
          <Link
            href="/sign-up"
            className="rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-700"
          >
            Get started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
          Stop paying a permit runner.
          <br />
          <span className="text-amber-500">Let SunStamp do it.</span>
        </h1>
        <p className="mt-6 text-lg text-neutral-600">
          SunStamp tracks every residential solar permit across all 18,000+ AHJs
          in one dashboard — submission requirements, turnaround times, and
          rejection reasons, so your team stops driving to city offices.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/sign-up"
            className="rounded-lg bg-amber-500 px-6 py-3 font-medium text-white hover:bg-amber-600"
          >
            Start free trial
          </Link>
          <Link
            href="#how-it-works"
            className="rounded-lg border border-neutral-300 px-6 py-3 font-medium text-neutral-700 hover:bg-neutral-50"
          >
            See how it works
          </Link>
        </div>
      </section>

      {/* Features */}
      <section id="how-it-works" className="mx-auto max-w-5xl px-6 py-16 grid gap-8 sm:grid-cols-3">
        <div className="text-center">
          <MapPin className="mx-auto h-8 w-8 text-amber-500" />
          <h3 className="mt-4 font-semibold">AHJ Database</h3>
          <p className="mt-2 text-sm text-neutral-600">
            Know exactly what every city/county requires before you submit —
            no more guessing or rejections.
          </p>
        </div>
        <div className="text-center">
          <FileCheck className="mx-auto h-8 w-8 text-amber-500" />
          <h3 className="mt-4 font-semibold">Permit Tracking</h3>
          <p className="mt-2 text-sm text-neutral-600">
            See every project&apos;s permit status in one dashboard instead of
            spreadsheets and sticky notes.
          </p>
        </div>
        <div className="text-center">
          <Clock className="mx-auto h-8 w-8 text-amber-500" />
          <h3 className="mt-4 font-semibold">Faster Approvals</h3>
          <p className="mt-2 text-sm text-neutral-600">
            Cut 10-15 hours of admin work per project down to minutes.
          </p>
        </div>
      </section>

      <footer className="border-t py-8 text-center text-sm text-neutral-500">
        © {new Date().getFullYear()} SunStamp. Built for solar installers.
      </footer>
    </div>
  );
}
