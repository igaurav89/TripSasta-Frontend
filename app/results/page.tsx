"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const WHATSAPP_NUMBER = "9130162181";
const PAYMENT_LINK_99 = "https://rzp.io/l/your-payment-link";

export default function ResultsPage() {
  return (
    <Suspense fallback={<ResultsLoading />}>
      <ResultsContent />
    </Suspense>
  );
}

function ResultsContent() {
  const router = useRouter();
  const params = useSearchParams();

  const [from, setFrom] = useState(params.get("from") || "Pune");
  const [to, setTo] = useState(params.get("to") || "Goa");
  const [budget, setBudget] = useState(params.get("budget") || "8000");
  const [mode, setMode] = useState(params.get("mode") || "Friends");
  const [days, setDays] = useState("3");
  const [people, setPeople] = useState("2");
  const [showEnquiry, setShowEnquiry] = useState(false);

  const links = useMemo(() => getBookingLinks(from, to), [from, to]);
  const cost = useMemo(
    () => calculateCost(Number(budget || 8000), Number(people || 1)),
    [budget, people]
  );

  const whatsappLink = getWhatsAppLink({ from, to, budget, days, people, mode });
  const shareLink = getShareLink({ from, to, budget, days, people, mode });

  const refreshResult = () => {
    router.push(
      `/results?from=${encodeURIComponent(from)}&to=${encodeURIComponent(
        to || "Goa"
      )}&budget=${encodeURIComponent(budget || "8000")}&mode=${encodeURIComponent(mode)}`
    );
  };

  return (
    <main className="min-h-screen bg-[#f7f7f4] pb-20 text-[#151515]">
      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f7f7f4]/90 backdrop-blur-xl">
        <div className="mx-auto flex min-h-20 max-w-7xl flex-wrap items-center justify-between gap-4 px-5">
          <button onClick={() => router.push("/")} className="text-2xl font-black">
            Trip<span className="text-[#0f8b6f]">Sasta</span>
          </button>

          <nav className="hidden items-center gap-2 md:flex">
            <NavButton label="Hotel" onClick={() => openLink(links.hotels)} />
            <NavButton label="Flight" onClick={() => openLink(links.flights)} />
            <NavButton label="Bus" onClick={() => openLink(links.bus)} />
            <NavButton label="Cab" onClick={() => openLink(links.cab)} />
          </nav>

          <button
            onClick={() => openLink(whatsappLink)}
            className="rounded-full bg-[#0f8b6f] px-5 py-3 text-sm font-black text-white transition hover:bg-black"
          >
            WhatsApp Help
          </button>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-10 lg:grid-cols-[1fr_420px]">
        <div className="rounded-[32px] bg-[#151515] p-7 text-white shadow-2xl sm:p-12">
          <p className="w-fit rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white/70">
            Your Free Trip Result
          </p>

          <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[0.98] tracking-tight sm:text-7xl">
            {to} under ₹{budget}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            Budget-first trip result from {from || "your city"} with real
            booking links, package enquiry, WhatsApp support, and premium AI plan.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <HeroBox title={`₹${cost.perPerson}`} text="per person" />
            <HeroBox title={days} text="days plan" />
            <HeroBox title={people} text="travelers" />
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <button
              onClick={() => openLink(whatsappLink)}
              className="rounded-full bg-white px-6 py-3 font-black text-black transition hover:bg-[#54d6a1]"
            >
              Book With Help
            </button>

            <button
              onClick={() => openLink(PAYMENT_LINK_99)}
              className="rounded-full border border-white/20 px-6 py-3 font-black text-white transition hover:bg-white/10"
            >
              Premium AI Plan ₹99
            </button>
          </div>
        </div>

        <aside className="rounded-[32px] border border-black/10 bg-white p-6 shadow-sm">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-[#0f8b6f]">
            Edit Result
          </p>

          <h2 className="mt-3 text-3xl font-black">Refine your trip</h2>

          <div className="mt-6 space-y-4">
            <input className="form-input" value={from} onChange={(e) => setFrom(e.target.value)} placeholder="From city" />
            <input className="form-input" value={to} onChange={(e) => setTo(e.target.value)} placeholder="Destination" />
            <input className="form-input" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="Budget" />
            <input className="form-input" value={days} onChange={(e) => setDays(e.target.value)} placeholder="Days" />
            <input className="form-input" value={people} onChange={(e) => setPeople(e.target.value)} placeholder="People" />

            <select className="form-input" value={mode} onChange={(e) => setMode(e.target.value)}>
              <option>Solo</option>
              <option>Couple</option>
              <option>Friends</option>
              <option>Family</option>
              <option>Student Group</option>
            </select>

            <button
              onClick={refreshResult}
              className="w-full rounded-2xl bg-[#0f8b6f] px-6 py-4 text-lg font-black text-white transition hover:bg-black"
            >
              Refresh Result
            </button>
          </div>
        </aside>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-6 md:grid-cols-4">
        <QuickLink title="Book Hotel" text="Open real hotel listings" onClick={() => openLink(links.hotels)} />
        <QuickLink title="Book Flight" text="Search real flights" onClick={() => openLink(links.flights)} />
        <QuickLink title="Book Bus" text="Open bus booking" onClick={() => openLink(links.bus)} />
        <QuickLink title="Book Cab" text="Open cab booking" onClick={() => openLink(links.cab)} />
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-10 lg:grid-cols-[0.9fr_1.1fr]">
        <Panel title="Budget Breakdown">
          <div className="grid gap-4 sm:grid-cols-2">
            <CostRow label="Transport" value={`₹${cost.transport}`} />
            <CostRow label="Hotel" value={`₹${cost.hotel}`} />
            <CostRow label="Food" value={`₹${cost.food}`} />
            <CostRow label="Local Travel" value={`₹${cost.local}`} />
          </div>

          <div className="mt-5 rounded-3xl bg-[#151515] p-5 text-white">
            <p className="text-sm text-white/60">Estimated total</p>
            <p className="mt-1 text-4xl font-black">₹{cost.total}</p>
            <p className="mt-2 text-white/60">Per person: ₹{cost.perPerson}</p>
          </div>
        </Panel>

        <Panel title="Free AI Day Plan">
          <div className="space-y-3">
            {getDayPlan(to).map((item) => (
              <div key={item.time} className="rounded-2xl bg-[#f7f7f4] p-4">
                <p className="text-sm font-black text-[#0f8b6f]">{item.time}</p>
                <h3 className="mt-1 font-black">{item.title}</h3>
                <p className="mt-1 text-sm leading-6 text-black/60">{item.text}</p>
              </div>
            ))}
          </div>
        </Panel>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-10 lg:grid-cols-[1fr_360px]">
        <Panel title="Travel Packages">
          <div className="grid gap-4 md:grid-cols-3">
            {getPackages(to, budget).map((item) => (
              <PackageCard
                key={item.title}
                title={item.title}
                price={item.price}
                text={item.text}
                onClick={() =>
                  openLink(
                    getWhatsAppLink({
                      from,
                      to,
                      budget,
                      days,
                      people,
                      mode,
                      packageName: item.title,
                    })
                  )
                }
              />
            ))}
          </div>
        </Panel>

        <Panel title="Booking Actions">
          <div className="space-y-3">
            <ActionButton label="Buy ₹99 Premium Plan" onClick={() => openLink(PAYMENT_LINK_99)} />
            <ActionButton label="WhatsApp Booking Help" onClick={() => openLink(whatsappLink)} />
            <ActionButton label="Open Enquiry Form" onClick={() => setShowEnquiry(true)} />
            <ActionButton label="Share Plan" onClick={() => openLink(shareLink)} />
          </div>
        </Panel>
      </section>

      {showEnquiry && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-[28px] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.22em] text-[#0f8b6f]">
                  Booking Enquiry
                </p>
                <h2 className="mt-2 text-3xl font-black">Send trip request</h2>
              </div>

              <button
                onClick={() => setShowEnquiry(false)}
                className="rounded-full bg-black px-4 py-2 font-black text-white"
              >
                X
              </button>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <input className="form-input" placeholder="Full name" />
              <input className="form-input" placeholder="Phone number" />
              <input className="form-input" placeholder="Email address" />
              <input className="form-input" placeholder="Travel date" />
              <input className="form-input" value={from} onChange={(e) => setFrom(e.target.value)} placeholder="From city" />
              <input className="form-input" value={to} onChange={(e) => setTo(e.target.value)} placeholder="Destination" />
            </div>

            <textarea
              className="form-input mt-4 min-h-28 resize-none"
              placeholder="Tell us hotel, transport, package, or budget requirement"
            />

            <button
              onClick={() => openLink(whatsappLink)}
              className="mt-5 w-full rounded-2xl bg-[#0f8b6f] px-6 py-4 text-lg font-black text-white transition hover:bg-black"
            >
              Send on WhatsApp
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

function calculateCost(budget: number, people: number) {
  const safeBudget = budget || 8000;
  const safePeople = people || 1;

  const transport = Math.round(safeBudget * 0.3);
  const hotel = Math.round(safeBudget * 0.35);
  const food = Math.round(safeBudget * 0.22);
  const local = safeBudget - transport - hotel - food;

  return {
    transport,
    hotel,
    food,
    local,
    total: safeBudget,
    perPerson: Math.round(safeBudget / safePeople),
  };
}

function getBookingLinks(from: string, to: string) {
  const source = encodeURIComponent(from || "");
  const destination = encodeURIComponent(to || "Goa");

  return {
    hotels: `https://www.booking.com/searchresults.html?ss=${destination}`,
    flights: `https://www.google.com/travel/flights?q=Flights%20from%20${source}%20to%20${destination}`,
    bus: `https://www.redbus.in/bus-tickets/${source}-to-${destination}`,
    cab: "https://www.makemytrip.com/cabs/",
  };
}

function getWhatsAppLink({
  from,
  to,
  budget,
  days,
  people,
  mode,
  packageName,
}: {
  from: string;
  to: string;
  budget: string;
  days: string;
  people: string;
  mode: string;
  packageName?: string;
}) {
  const message = `Hi TripSasta, I need travel booking help.

From: ${from || "Not selected"}
Destination: ${to || "Not selected"}
Budget: ₹${budget || "Not selected"}
Days: ${days || "Not selected"}
People: ${people || "Not selected"}
Travel Type: ${mode}
${packageName ? `Package Interested: ${packageName}` : ""}

Please share hotel, transport, package, and premium plan options.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function getShareLink({
  from,
  to,
  budget,
  days,
  people,
  mode,
}: {
  from: string;
  to: string;
  budget: string;
  days: string;
  people: string;
  mode: string;
}) {
  const message = `TripSasta plan idea:

${from || "My city"} to ${to || "Goa"}
Budget: ₹${budget || "8000"}
Days: ${days || "3"}
People: ${people || "2"}
Type: ${mode}

Let's plan this trip.`;

  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

function getDayPlan(to: string) {
  return [
    { time: "8:00 AM", title: "Breakfast", text: `Start with breakfast near your stay in ${to}.` },
    { time: "10:00 AM", title: "Top attraction", text: `Visit one main tourist place in ${to}.` },
    { time: "1:00 PM", title: "Local lunch", text: "Try a popular local restaurant or food street." },
    { time: "4:00 PM", title: "Market or activity", text: "Explore a market, viewpoint, beach, fort, lake, or activity." },
    { time: "7:00 PM", title: "Dinner", text: "End with dinner and return to your stay." },
  ];
}

function getPackages(to: string, budget: string) {
  return [
    { title: `${to} Budget Package`, price: `From ₹${budget || "6999"}`, text: "Hotel, transport guidance, and sightseeing help." },
    { title: `${to} Friends Package`, price: "Group pricing", text: "Per-person cost split, bus/cab help, and stay options." },
    { title: `${to} Family Package`, price: "Custom quote", text: "Family hotels, cab support, and safer itinerary." },
  ];
}

function openLink(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

function NavButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-black transition hover:border-[#0f8b6f] hover:bg-[#0f8b6f] hover:text-white">
      {label}
    </button>
  );
}

function HeroBox({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/10 p-5">
      <p className="text-3xl font-black">{title}</p>
      <p className="mt-1 text-sm text-white/60">{text}</p>
    </div>
  );
}

function QuickLink({ title, text, onClick }: { title: string; text: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="rounded-[24px] border border-black/10 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-[#0f8b6f] hover:shadow-xl">
      <h3 className="text-xl font-black">{title}</h3>
      <p className="mt-2 text-sm text-black/60">{text}</p>
    </button>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[28px] border border-black/10 bg-white p-6 shadow-sm">
      <h2 className="mb-5 text-2xl font-black">{title}</h2>
      {children}
    </section>
  );
}

function CostRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-[#f7f7f4] p-4">
      <p className="text-sm text-black/55">{label}</p>
      <p className="mt-1 text-2xl font-black">{value}</p>
    </div>
  );
}

function PackageCard({ title, price, text, onClick }: { title: string; price: string; text: string; onClick: () => void }) {
  return (
    <article className="rounded-3xl bg-[#f7f7f4] p-5">
      <p className="text-sm font-black text-[#0f8b6f]">{price}</p>
      <h3 className="mt-3 text-xl font-black">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-black/60">{text}</p>
      <button onClick={onClick} className="mt-5 w-full rounded-2xl bg-[#0f8b6f] px-5 py-3 font-black text-white transition hover:bg-black">
        Enquire
      </button>
    </article>
  );
}

function ActionButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="w-full rounded-2xl bg-[#f7f7f4] px-5 py-4 text-left font-black transition hover:bg-[#0f8b6f] hover:text-white">
      {label}
    </button>
  );
}

function ResultsLoading() {
  return (
    <main className="min-h-screen bg-[#f7f7f4] p-6">
      <div className="mx-auto h-[520px] max-w-7xl animate-pulse rounded-[30px] bg-black/10" />
    </main>
  );
}
