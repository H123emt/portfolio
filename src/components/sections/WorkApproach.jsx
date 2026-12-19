import { motion } from "framer-motion";
import {
  ClipboardList,
  Layers,
  Palette,
  GitBranch,
  Server,
  Code2,
  CheckCircle2,
  ShieldCheck,
  Rocket,
  Wrench,
} from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { workApproachSteps } from "../../data/portfolioData";

const iconMap = {
  ClipboardList,
  Layers,
  Palette,
  GitBranch,
  Server,
  Code2,
  CheckCircle2,
  ShieldCheck,
  Rocket,
  Wrench,
};

function ApproachCard({ item, index }) {
  const Icon = iconMap[item.icon] || ClipboardList;

  return (
    <motion.div
      className="relative p-5 sm:p-6 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-primary/35 hover:bg-primary/[0.04] transition-all duration-300 group flex flex-col"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
      whileHover={{ y: -4 }}
    >
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl border border-primary/25 bg-primary/10 flex items-center justify-center group-hover:border-primary/45 group-hover:bg-primary/15 transition-colors duration-300 shrink-0">
          <Icon size={18} className="text-primary" />
        </div>
        <span className="px-2.5 py-1 rounded-full border border-primary/25 bg-primary/10 text-primary font-mono text-xs tracking-wider">
          Step {item.step}
        </span>
      </div>

      <h3 className="font-display text-white font-semibold text-base sm:text-lg mb-3 group-hover:text-primary-light transition-colors duration-200">
        {item.title}
      </h3>

      <ul className="flex flex-col gap-2">
        {item.points.map((point) => (
          <li
            key={point}
            className="flex items-start gap-2.5 text-white/55 font-body text-xs sm:text-sm leading-relaxed"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary/70 mt-1.5 shrink-0" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function WorkApproach() {
  return (
    <section
      id="work-approach"
      className="relative py-20 sm:py-28 overflow-hidden"
      aria-labelledby="work-approach-heading"
    >
      <div className="absolute inset-0 bg-purple-glow opacity-15 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="My Work Approach"
          subtitle="A structured end-to-end process I follow to take ideas from concept to production."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 max-w-6xl mx-auto">
          {workApproachSteps.map((item, i) => (
            <ApproachCard key={item.step} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
