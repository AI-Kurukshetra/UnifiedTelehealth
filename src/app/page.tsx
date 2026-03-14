import Image from "next/image";
import Link from "next/link";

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

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_var(--primary),_transparent_55%)]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-semibold text-neutral-900 shadow-sm animate-pulse-soft">
            T
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-neutral-500">
              Telehealth
            </p>
            <p className="text-base font-semibold text-neutral-900">Care Suite</p>
          </div>
        </div>
        <nav className="hidden items-center gap-6 text-sm text-neutral-600 md:flex">
          <span>Platform</span>
          <span>Solutions</span>
          <span>Security</span>
        </nav>
        <Link
          className="rounded-full bg-neutral-900 px-4 py-2 text-sm font-semibold text-white"
          href="/login"
        >
          Get Started
        </Link>
      </header>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 pb-16 pt-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6 animate-float">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-1 text-xs font-medium text-neutral-600">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            HIPAA-aligned virtual care
          </div>
          <h1 className="text-4xl font-semibold leading-tight text-neutral-900 md:text-5xl">
            A unified telehealth hub for care teams, patients, and operations.
          </h1>
          <p className="max-w-2xl text-base text-neutral-600">
            Orchestrate HD video visits, secure messaging, clinical workflows, and
            patient engagement from one modern platform.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              className="rounded-full bg-neutral-900 px-6 py-2.5 text-sm font-semibold text-white"
              href="/login"
            >
              Send magic link
            </Link>
            <Link
              className="rounded-full border border-neutral-300 bg-white px-6 py-2.5 text-sm font-semibold text-neutral-900"
              href="/dashboard"
            >
              View Dashboard
            </Link>
          </div>
          <div className="grid gap-4 pt-4 sm:grid-cols-2">
            {[
              "Virtual waiting room with questionnaires",
              "Care team collaboration & shared notes",
              "Automated reminders via SMS/email",
              "Secure file sharing with audit trails",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-neutral-200 bg-white p-4 text-sm text-neutral-700 shadow-sm"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg animate-float">
            <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
              Live Visit
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-neutral-900">
              9:30 AM - Patel Family Clinic
            </h2>
            <p className="mt-2 text-sm text-neutral-500">
              Upcoming consult with Jordan Lee. Video, charts, and prescriptions
              ready.
            </p>
            <div className="mt-6 flex items-center justify-between rounded-2xl bg-[var(--primary)] px-4 py-3 text-sm font-medium text-neutral-800 shadow-sm">
              <span className="flex items-center gap-2">
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                Room ready - 3 participants
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-neutral-700">
                Join
              </span>
            </div>
          </div>
          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg animate-float">
            <h3 className="text-lg font-semibold text-neutral-900">
              Patient experience
            </h3>
            <p className="mt-2 text-sm text-neutral-500">
              Surveys, vitals, and documents delivered before the visit.
            </p>
            <div className="mt-4 grid gap-3">
              {["Intake complete", "Consent signed", "Insurance verified"].map(
                (item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-2xl border border-neutral-200 px-4 py-2 text-sm text-neutral-700 shadow-sm"
                  >
                    {item}
                    <span className="text-xs text-emerald-600">Done</span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 pb-20 pt-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg">
          <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
            Our Doctors
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-neutral-900">
            Meet the care team ready to support your patients.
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

        <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-lg">
          <p className="text-xs uppercase tracking-[0.3em] text-neutral-400">
            Share Feedback
          </p>
          <h3 className="mt-2 text-xl font-semibold text-neutral-900">
            Tell us how we can improve your experience.
          </h3>
          <p className="mt-2 text-sm text-neutral-500">
            Your feedback helps us refine workflows, reduce wait times, and
            improve patient satisfaction.
          </p>
          <form className="mt-6 grid gap-4">
            <label className="text-sm font-medium text-neutral-700">
              Name
              <input
                className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
                name="name"
                placeholder="Jordan Lee"
                type="text"
              />
            </label>
            <label className="text-sm font-medium text-neutral-700">
              Email
              <input
                className="mt-1 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
                name="email"
                placeholder="you@clinic.com"
                type="email"
              />
            </label>
            <label className="text-sm font-medium text-neutral-700">
              Feedback
              <textarea
                className="mt-1 min-h-[120px] w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
                name="feedback"
                placeholder="Share your experience..."
              />
            </label>
            <button
              className="w-full rounded-lg bg-neutral-900 px-4 py-2 text-sm font-semibold text-white"
              type="button"
            >
              Submit feedback
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
