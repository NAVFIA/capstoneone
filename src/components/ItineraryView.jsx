import { motion } from 'framer-motion'

const containerVariants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut', when: 'beforeChildren', staggerChildren: 0.07 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' },
  },
}

export function ItineraryView({ itinerary }) {
  return (
    <section className="mt-7 sm:mt-8 w-full max-w-3xl mx-auto">
      <motion.div
        className="rounded-2xl bg-white/55 border border-white/70 backdrop-blur-xl px-5 py-6 sm:px-6 sm:py-7 shadow-2xl shadow-indigo-900/10"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <div className="flex items-baseline justify-between gap-2 mb-4">
          <h2 className="text-sm sm:text-base font-medium text-slate-900">
            Itinerary
          </h2>
          {itinerary?.title && (
            <p className="text-[0.7rem] sm:text-xs text-slate-600">
              {itinerary.title}
            </p>
          )}
        </div>

        {!itinerary ? (
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Your personalized itinerary will appear here once you generate a plan.
          </p>
        ) : (
          <div className="grid gap-4 sm:gap-5 sm:grid-cols-3">
            {itinerary.days.map((day) => (
              <motion.article
                key={day.label}
                className="flex flex-col gap-3 rounded-xl bg-white/55 border border-white/70 px-3.5 py-3.5 sm:px-4 sm:py-4 will-change-transform"
                variants={cardVariants}
                style={{ transformStyle: 'preserve-3d' }}
                whileHover={{
                  rotateX: 2,
                  rotateY: -3,
                  y: -3,
                  boxShadow: '0 18px 55px rgba(15,23,42,0.35)',
                }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: 'spring', stiffness: 380, damping: 26 }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      {day.label}
                    </p>
                    {day.subtitle && (
                      <p className="text-xs text-slate-700 mt-0.5 line-clamp-2">
                        {day.subtitle}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-2 py-0.5 text-[0.6rem] text-emerald-800">
                      Eco
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-indigo-600/25 bg-indigo-500/10 px-2 py-0.5 text-[0.6rem] text-indigo-800">
                      Culture
                    </span>
                  </div>
                </div>

                <ul className="space-y-1.5">
                  {day.activities.map((activity) => (
                    <li
                      key={`${day.label}-${activity.time}-${activity.name}`}
                      className="flex gap-2"
                    >
                      <span className="shrink-0 text-[0.7rem] font-medium text-slate-500">
                        {activity.time}
                      </span>
                      <span className="text-xs text-slate-800 leading-snug">
                        {activity.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  )
}

