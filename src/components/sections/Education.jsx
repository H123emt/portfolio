import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Award, Calendar, Sparkles } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { education } from "../../data/portfolioData";

export default function Education() {
  const [selectedId, setSelectedId] = useState(null);
  const [pulseKey, setPulseKey] = useState(0);

  const handleCardClick = (id) => {
    setSelectedId((prev) => (prev === id ? null : id));
    setPulseKey((k) => k + 1);
  };

  return (
    <section
      id="education"
      className="relative py-28 overflow-hidden"
      aria-labelledby="education-heading"
    >
      <div className="absolute inset-0 bg-purple-glow opacity-15 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          title="Education"
          subtitle="My academic journey and qualifications."
        />

        {/* Separate horizontal cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {education.map((edu, index) => {
            const isSelected = selectedId === edu.id;

            return (
              <motion.div
                key={edu.id}
                className="relative group rounded-2xl p-[1px] cursor-pointer focus:outline-none"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => handleCardClick(edu.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleCardClick(edu.id);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`${edu.degree} at ${edu.institution}`}
              >
                {/* Glowing border layer */}
                <div
                  className={`absolute inset-0 rounded-2xl transition-all duration-500 ${
                    isSelected
                      ? "bg-gradient-to-br from-primary via-primary-light to-purple-400 opacity-100 blur-[2px]"
                      : "bg-gradient-to-br from-primary/40 via-white/10 to-primary/40 opacity-50 group-hover:opacity-100 group-hover:blur-[1.5px]"
                  }`}
                />

                {/* Click pulse ripple effect */}
                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      key={`${edu.id}-${pulseKey}`}
                      className="absolute inset-0 rounded-2xl border-2 border-primary pointer-events-none"
                      initial={{ scale: 0.98, opacity: 0.9 }}
                      animate={{ scale: 1.05, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55, ease: "easeOut" }}
                    />
                  )}
                </AnimatePresence>

                {/* Card body */}
                <div
                  className={`relative h-full flex flex-col justify-between p-6 rounded-2xl bg-[#0c0c14]/95 backdrop-blur-xl border transition-all duration-300 ${
                    isSelected
                      ? "border-primary/70 shadow-[0_0_30px_rgba(139,92,246,0.35)]"
                      : "border-white/10 group-hover:border-primary/40 group-hover:shadow-[0_0_24px_rgba(139,92,246,0.2)]"
                  }`}
                >
                  <div>
                    {/* Top badge + icon */}
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <motion.div
                        className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-colors duration-300 ${
                          isSelected
                            ? "border-primary bg-primary/20 text-primary-light"
                            : "border-primary/30 bg-primary/10 text-primary group-hover:bg-primary/20"
                        }`}
                        animate={isSelected ? { rotate: [0, -8, 8, 0], scale: [1, 1.12, 1] } : {}}
                        transition={{ duration: 0.45 }}
                      >
                        <GraduationCap size={20} />
                      </motion.div>

                      <span
                        className={`font-mono text-xs px-3 py-1 rounded-full border transition-all duration-300 ${
                          isSelected
                            ? "border-primary/60 bg-primary/20 text-white"
                            : "border-white/10 bg-white/5 text-white/60 group-hover:border-primary/30 group-hover:text-primary-light"
                        }`}
                      >
                        {edu.level}
                      </span>
                    </div>

                    {/* Degree & Institution */}
                    <h3
                      className={`font-display text-lg font-semibold leading-snug transition-colors duration-300 ${
                        isSelected ? "text-primary-light" : "text-white group-hover:text-primary"
                      }`}
                    >
                      {edu.degree}
                    </h3>
                    <p className="font-body text-sm text-white/60 mt-2 leading-relaxed">
                      {edu.institution}
                    </p>
                  </div>

                  {/* Footer: Score & Year */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-primary-light font-semibold">
                        <Award size={14} className="text-primary" />
                        {edu.score}
                      </span>

                      {edu.duration && (
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-white/45">
                          <Calendar size={12} />
                          {edu.duration}
                        </span>
                      )}
                    </div>

                    <AnimatePresence>
                      {isSelected && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, marginTop: 0 }}
                          animate={{ opacity: 1, height: "auto", marginTop: 6 }}
                          exit={{ opacity: 0, height: 0, marginTop: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="flex items-center gap-1.5 text-xs font-mono text-primary-light/90 bg-primary/10 border border-primary/25 rounded-lg px-2.5 py-1.5">
                            <Sparkles size={12} className="shrink-0" />
                            <span>Score: {edu.score}</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
