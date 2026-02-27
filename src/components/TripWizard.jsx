import { TripForm } from './TripForm.jsx'

export function TripWizard({ mood, onMoodChange, onGenerate }) {
  return (
    <div className="p-6 sm:p-8 lg:p-9 space-y-7 sm:space-y-9">
      {/* Header */}
      <header className="space-y-3 text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight sm:tracking-tight">
          Triptune
        </h1>
        <p className="text-sm sm:text-base text-slate-300/90 max-w-xl mx-auto leading-relaxed">
          Tune Your Journey to Your Mood
        </p>
      </header>

      {/* Trip planning form + feature hints */}
      <div className="space-y-4 sm:space-y-5">
        <TripForm mood={mood} onMoodChange={onMoodChange} onGenerate={onGenerate} />
        <div className="flex flex-wrap justify-center gap-2 text-[0.7rem]">
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/50 bg-emerald-400/10 px-3 py-1 text-emerald-200">
            Eco
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-sky-400/50 bg-sky-400/10 px-3 py-1 text-sky-200">
            Culture
          </span>
        </div>
      </div>
    </div>
  )
}

