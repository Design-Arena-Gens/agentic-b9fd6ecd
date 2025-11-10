import GreetingCard from "@/components/GreetingCard";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-950 via-purple-900 to-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-10%] top-[-10%] h-72 w-72 rounded-full bg-purple-500/40 blur-3xl" />
        <div className="absolute right-[-10%] top-24 h-96 w-96 rounded-full bg-sky-400/30 blur-3xl" />
        <div className="absolute bottom-[-20%] left-1/3 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
      </div>
      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center justify-center gap-16 px-6 py-24 text-balance sm:px-12">
        <div className="flex flex-col items-center gap-6 text-center sm:gap-8">
          <span className="rounded-full border border-white/30 bg-white/10 px-4 py-1 text-sm font-medium uppercase tracking-[0.3em] text-white/70 backdrop-blur">
            hii 👋
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
            A cozy corner of the internet that always says hi first.
          </h1>
          <p className="max-w-xl text-lg text-white/70 sm:text-xl">
            Drop by, take a breath, and let a friendly greeting brighten your
            moment. It is simple, warm, and happily waiting for you.
          </p>
        </div>
        <div className="w-full max-w-3xl">
          <GreetingCard />
        </div>
        <div className="flex flex-col items-center gap-4 text-sm text-white/60 sm:flex-row sm:gap-6">
          <span className="font-medium tracking-wide text-white/70">
            Built for quick smiles and gentle pauses.
          </span>
          <span className="hidden h-4 w-px bg-white/20 sm:block" />
          <a
            href="mailto:hello@example.com"
            className="rounded-full border border-white/20 px-4 py-1.5 font-medium text-white transition hover:border-white/40 hover:bg-white/10"
          >
            Say hi back
          </a>
        </div>
      </main>
    </div>
  );
}
