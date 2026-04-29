"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

const WHATSAPP_NUMBER = "9130162181";
const PAYMENT_LINK_99 = "https://rzp.io/l/your-payment-link";

const tripIdeas = [
  { from: "Pune", to: "Goa", budget: "8000", days: "3", tag: "Beach trip" },
  { from: "Mumbai", to: "Lonavala", budget: "5000", days: "2", tag: "Weekend trip" },
  { from: "Delhi", to: "Jaipur", budget: "7000", days: "3", tag: "Culture trip" },
  { from: "Chandigarh", to: "Manali", budget: "10000", days: "3", tag: "Mountain trip" },
];

export default function HomePage() {
  const router = useRouter();

  const [from, setFrom] = useState("Pune");
  const [to, setTo] = useState("Goa");
  const [budget, setBudget] = useState("8000");
  const [days, setDays] = useState("3");
  const [people, setPeople] = useState("2");
  const [mode, setMode] = useState("Friends");
  const [showEnquiry, setShowEnquiry] = useState(false);

  const bookingLinks = useMemo(() => getBookingLinks(from, to), [from, to]);
  const cost = useMemo(
    () => calculateCost(Number(budget || 0), Number(people || 1)),
    [budget, people]
  );

  const whatsappLink = getWhatsAppLink({ from, to, budget, days, people, mode });

  const openResult = (tripTo = to, tripBudget = budget) => {
    router.push(
      `/results?from=${encodeURIComponent(from)}&to=${encodeURIComponent(
        tripTo || "Goa"
      )}&budget=${encodeURIComponent(tripBudget || "8000")}&mode=${encodeURIComponent(mode)}`
    );
  };

  return (
    <main className="min-h-screen bg-[#f7f7f4] text-[#151515]">
      <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f7f7f4]/90 backdrop-blur-xl">
        <div className="mx-auto flex min-h-20 max-w-7xl flex-wrap items-center justify-between gap-4 px-5">
          <button onClick={() => router.push("/")} className="text-2xl font-black">
            Trip<span className="text-[#0f8b6f]">Sasta</span>
          </button>

          <nav className="hidden items-center gap-2 md:flex">
            <NavButton label="Hotel" onClick={() => openLink(bookingLinks.hotels)} />
            <NavButton label="Flight" onClick={() => openLink(bookingLinks.flights)} />
            <NavButton label="Bus" onClick={() => openLink(bookingLinks.bus)} />
            <NavButton label="Cab" onClick={() => openLink(bookingLinks.cab)} />
          </nav>

          <button
            onClick={() => openLink(whatsappLink)}
            className="rounded-full bg-[#0f8b6f] px-5 py-3 text-sm font-black text-white transition hover:bg-black"
          >
            WhatsApp Help
          </button>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-10 lg:grid-cols-[1fr_430px]">
        <div className="rounded-[32px] bg-[#151515] p-7 text-white shadow-2xl sm:p-12">
          <p className="w-fit rounded-full bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-white/70">
            India budget trip planner
          </p>

          <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[0.98] tracking-tight sm:text-7xl">
            Find trips under your budget.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            Free AI trip plan, real booking links, travel packages, WhatsApp
            booking help, and a ₹99 premium custom plan.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <HeroBox title="Free" text="AI trip plan" />
            <HeroBox title="Real" text="hotel, bus, cab links" />
            <HeroBox title="₹99" text="premium custom plan" />
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <button
              onClick={() => openResult()}
              className="rounded-full bg-white px-6 py-3 font-black text-black transition hover:bg-[#54d6a1]"
            >
              Get Free Plan
            </button>

            <button
              onClick={() => openLink(PAYMENT_LINK_99)}
              className="rounded-full border border-white/20 px-6 py-3 font-black text-white transition hover:bg-white/10"
            >
              Buy Premium Plan ₹99
            </button>
          </div>
        </div>

        <aside className="rounded-[32px] border border-black/10 bg-white p-6 shadow-sm">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-[#0f8b6f]">
            Start Planning
          </p>

          <h2 className="mt-3 text-3xl font-black">Budget-first search</h2>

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
              onClick={() => openResult()}
              className="w-full rounded-2xl bg-[#0f8b6f] px-6 py-4 text-lg font-black text-white transition hover:bg-black"
            >
              Find Trip Under Budget
            </button>
          </div>
        </aside>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-6 md:grid-cols-4">
        <QuickLink title="Book Hotel" text="Open real hotel listings" onClick={() => openLink(bookingLinks.hotels)} />
        <QuickLink title="Book Flight" text="Search real flights" onClick={() => openLink(bookingLinks.flights)} />
        <QuickLink title="Book Bus" text="Open bus booking" onClick={() => openLink(bookingLinks.bus)} />
        <QuickLink title="Book Cab" text="Open cab booking" onClick={() => openLink(bookingLinks.cab)} />
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-10 lg:grid-cols-[0.9fr_1.1fr]">
        <Panel title="Budget Calculator">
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

        <Panel title="Travel Packages">
          <div className="grid gap-4 md:grid-cols-3">
            <PackageCard
              title={`${to} Budget Package`}
              price={`From ₹${budget || "6999"}`}
              text="Hotel, transport guidance, and sightseeing help."
              onClick={() => openLink(getWhatsAppLink({ from, to, budget, days, people, mode, packageName: `${to} Budget Package` }))}
            />
            <PackageCard
              title={`${to} Friends Package`}
              price="Group pricing"
              text="Per-person cost split, bus/cab help, and stay options."
              onClick={() => openLink(getWhatsAppLink({ from, to, budget, days, people, mode, packageName: `${to} Friends Package` }))}
            />
            <PackageCard
              title={`${to} Family Package`}
              price="Custom quote"
              text="Family hotels, cab support, and safer itinerary."
              onClick={() => openLink(getWhatsAppLink({ from, to, budget, days, people, mode, packageName: `${to} Family Package` }))}
            />
          </div>
        </Panel>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-10 lg:grid-cols-3">
        <Panel title="Premium AI Plan ₹99">
          <p className="leading-7 text-black/60">
            Sell a detailed custom plan with hotels, transport links, food
            places, day-wise schedule, and WhatsApp support.
          </p>
          <button
            onClick={() => openLink(PAYMENT_LINK_99)}
            className="mt-6 w-full rounded-2xl bg-black px-5 py-4 font-black text-white transition hover:bg-[#0f8b6f]"
          >
            Buy ₹99 Plan
          </button>
        </Panel>

        <Panel title="Booking Enquiry">
          <p className="leading-7 text-black/60">
            Users send their trip requirement on WhatsApp. You can close
            bookings manually or forward leads to local partners.
          </p>
          <button
            onClick={() => setShowEnquiry(true)}
            className="mt-6 w-full rounded-2xl bg-[#0f8b6f] px-5 py-4 font-black text-white transition hover:bg-black"
          >
            Open Enquiry Form
          </button>
        </Panel>

        <Panel title="Share Trip Plan">
          <p className="leading-7 text-black/60">
            Let users share their trip plan with friends or family on WhatsApp.
          </p>
          <button
            onClick={() => openLink(getShareLink({ from, to, budget, days, people, mode }))}
            className="mt-6 w-full rounded-2xl bg-black px-5 py-4 font-black text-white transition hover:bg-[#0f8b6f]"
          >
            Share on WhatsApp
          </button>
        </Panel>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-[#0f8b6f]">
              Popular Budget Trips
            </p>
            <h2 className="mt-3 text-4xl font-black">SEO-friendly trip ideas</h2>
          </div>
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-4">
          {tripIdeas.map((item) => (
            <button
              key={`${item.from}-${item.to}`}
              onClick={() => {
                setFrom(item.from);
                setTo(item.to);
                setBudget(item.budget);
                setDays(item.days);
                openResult(item.to, item.budget);
              }}
              className="rounded-[28px] border border-black/10 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-[#0f8b6f] hover:shadow-xl"
            >
              <p className="text-sm font-black text-[#0f8b6f]">{item.tag}</p>
              <h3 className="mt-3 text-2xl font-black">
                {item.to} under ₹{item.budget}
              </h3>
              <p className="mt-2 text-black/60">
                From {item.from} for {item.days} days
              </p>
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20">
        <div className="rounded-[32px] bg-[#151515] p-7 text-white sm:p-10">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-[#54d6a1]">
            Why users trust TripSasta
          </p>
          <div className="mt-7 grid gap-4 md:grid-cols-4">
            <TrustItem title="No hidden charges" />
            <TrustItem title="WhatsApp support" />
            <TrustItem title="Real booking links" />
            <TrustItem title="Budget-first planning" />
          </div>
        </div>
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

              <button onClick={() => setShowEnquiry(false)} className="rounded-full bg-black px-4 py-2 font-black text-white">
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

function TrustItem({ title }: { title: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
      <p className="font-black">{title}</p>
    </div>
  );
}
