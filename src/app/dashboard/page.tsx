import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard Overview",
};

const doctors = [
  {
    name: "Dr. Maya Patel",
    specialty: "Family Medicine",
    description:
      "Chronic care, preventative wellness, and primary care coordination.",
    experience: "12+ years",
    rating: "4.9",
    visits: "1,200",
    image: "/images/doctors/1.jpg",
  },
  {
    name: "Dr. Elena Brooks",
    specialty: "Pediatrics",
    description: "Well-child visits, adolescent care, and family guidance.",
    experience: "9+ years",
    rating: "4.8",
    visits: "980",
    image: "/images/doctors/2.jpg",
  },
  {
    name: "Dr. Omar Khan",
    specialty: "Cardiology",
    description: "Heart health, hypertension management, and cardiac follow-ups.",
    experience: "14+ years",
    rating: "4.9",
    visits: "1,540",
    image: "/images/doctors/3.jpg",
  },
  {
    name: "Dr. Sophia Reyes",
    specialty: "Dermatology",
    description: "Skin health, acne care, and chronic condition support.",
    experience: "8+ years",
    rating: "4.7",
    visits: "860",
    image: "/images/doctors/4.jpg",
  },
  {
    name: "Dr. Ethan Clarke",
    specialty: "Internal Medicine",
    description: "Complex care management and longitudinal care planning.",
    experience: "11+ years",
    rating: "4.8",
    visits: "1,120",
    image: "/images/doctors/5.jpg",
  },
  {
    name: "Dr. Priya Nair",
    specialty: "Endocrinology",
    description: "Diabetes care, thyroid management, and metabolic health.",
    experience: "10+ years",
    rating: "4.9",
    visits: "1,010",
    image: "/images/doctors/6.jpg",
  },
  {
    name: "Dr. Lucas Meyer",
    specialty: "Orthopedics",
    description: "Musculoskeletal care, injury recovery, and mobility plans.",
    experience: "13+ years",
    rating: "4.8",
    visits: "1,340",
    image: "/images/doctors/7.jpg",
  },
  {
    name: "Dr. Aisha Bello",
    specialty: "Psychiatry",
    description: "Behavioral health, anxiety support, and therapy planning.",
    experience: "7+ years",
    rating: "4.7",
    visits: "760",
    image: "/images/doctors/8.jpg",
  },
  {
    name: "Dr. Daniel Cho",
    specialty: "Neurology",
    description: "Headache care, cognitive health, and neuro follow-ups.",
    experience: "15+ years",
    rating: "4.9",
    visits: "1,680",
    image: "/images/doctors/9.jpg",
  },
  {
    name: "Dr. Harper Quinn",
    specialty: "OB-GYN",
    description: "Women’s health, prenatal care, and family planning.",
    experience: "9+ years",
    rating: "4.8",
    visits: "940",
    image: "/images/doctors/10.jpg",
  },
];

export default function DashboardPage() {
  return (
    <section className="grid gap-6 lg:grid-cols-3">
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg lg:col-span-2 animate-float">
        <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
          Live Operations
        </p>
        <h2 className="mt-2 flex items-center gap-2 text-2xl font-semibold text-neutral-900">
          <svg
            aria-hidden="true"
            className="h-5 w-5 text-neutral-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          Today&apos;s virtual care runway
        </h2>
        <p className="mt-2 text-sm text-neutral-500">
          Manage the queue, coordinate care teams, and launch HD visits with one
          click.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            { label: "Visits today", value: "18" },
            { label: "Waiting room", value: "5" },
            { label: "Reminders sent", value: "42" },
            { label: "Avg wait time", value: "6m" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-neutral-200 bg-[var(--primary)] px-4 py-3 shadow-sm"
            >
              <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">
                {item.label}
              </p>
              <p className="mt-1 text-2xl font-semibold text-neutral-900">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg animate-float">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-neutral-900">
          <svg
            aria-hidden="true"
            className="h-4 w-4 text-neutral-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          Quick actions
        </h2>
        <ul className="mt-4 space-y-3 text-sm text-neutral-600">
          <li>Start a virtual visit</li>
          <li>Send a secure message</li>
          <li>Review intake forms</li>
          <li>Assign care team</li>
        </ul>
      </div>
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg animate-float">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-neutral-900">
          <svg
            aria-hidden="true"
            className="h-4 w-4 text-neutral-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="8" cy="10" r="3" />
            <circle cx="16" cy="10" r="3" />
            <path d="M4 19c1.5-3 6.5-3 8 0" />
            <path d="M12 19c1.5-3 6.5-3 8 0" />
          </svg>
          Care team
        </h2>
        <p className="mt-2 text-sm text-neutral-500">
          Coordinate providers, triage nurses, and medical assistants in real
          time.
        </p>
        <div className="mt-4 space-y-2 text-sm text-neutral-600">
          <div className="flex items-center justify-between rounded-2xl border border-neutral-200 px-3 py-2">
            Dr. Harper Malik <span className="text-xs text-emerald-600">On call</span>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-neutral-200 px-3 py-2">
            Nurse Ava Torres <span className="text-xs text-neutral-400">In visit</span>
          </div>
        </div>
      </div>
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg animate-float">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-neutral-900">
          <svg
            aria-hidden="true"
            className="h-4 w-4 text-neutral-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M4 6h16v12H4z" />
            <path d="M4 7l8 6 8-6" />
          </svg>
          Patient outreach
        </h2>
        <p className="mt-2 text-sm text-neutral-500">
          Automated follow-ups, education, and medication reminders.
        </p>
        <div className="mt-4 flex items-center justify-between rounded-2xl bg-neutral-900 px-4 py-3 text-sm font-semibold text-white">
          Launch campaign
          <span className="rounded-full bg-white/20 px-2 py-1 text-xs">SMS + Email</span>
        </div>
      </div>
      <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg lg:col-span-3">
        <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
          Doctor Profiles
        </p>
        <h3 className="mt-2 text-2xl font-semibold text-neutral-900">
          Active providers across specialties.
        </h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {doctors.map((doctor) => (
            <div
              key={doctor.name}
              className="flex flex-col gap-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 overflow-hidden rounded-2xl bg-[var(--primary)]">
                  <Image
                    src={doctor.image}
                    alt={doctor.name}
                    width={48}
                    height={48}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-900">
                    {doctor.name}
                  </p>
                  <p className="text-xs text-neutral-500">{doctor.specialty}</p>
                </div>
              </div>
              <p className="text-xs text-neutral-500">{doctor.description}</p>
              <div className="flex flex-wrap gap-2 text-xs text-neutral-600">
                <span className="rounded-full border border-neutral-200 bg-neutral-50 px-2 py-1">
                  {doctor.experience}
                </span>
                <span className="rounded-full border border-neutral-200 bg-neutral-50 px-2 py-1">
                  {doctor.rating} rating
                </span>
                <span className="rounded-full border border-neutral-200 bg-neutral-50 px-2 py-1">
                  {doctor.visits} visits
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
