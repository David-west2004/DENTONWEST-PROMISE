import { motion } from 'framer-motion';
import { Terminal, MapPin, GraduationCap } from 'lucide-react';
import bigBoss from '../assets/Big Boss.jpeg';

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#243240] bg-[#16202a] px-6 py-20 text-[#f5f0e8]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="md:col-span-5"
          >
            <div className="overflow-hidden rounded-2xl border border-[#2c3d4f] bg-[#0f1720] shadow-[6px_6px_0px_#c86d2d]">
              <img
                src={bigBoss}
                alt="Dentonwest Promise Amachree"
                className="aspect-[4/4] w-full object-cover object-top"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[#cbd5e1]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#e0823d]" />
                Ojo, Lagos, Nigeria
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-[#e0823d]" />
                LASU Computer Science
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="md:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2c3d4f] bg-[#0f1720] px-3.5 py-1 text-xs font-semibold text-[#e0823d]">
              <Terminal className="h-3.5 w-3.5" />
              Behind the Screen
            </div>

            <h2
              id="about-heading"
              className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
            >
              Practical engineering built around real constraints.
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
              <p>
                I&apos;m Dentonwest Promise Amachree, a Computer Science student
                at Lagos State University and full-stack/backend developer
                focused on turning operational workflows into clear, reliable
                software.
              </p>
              <p>
                Across my SIWES placement in Software Development and Enterprise
                Applications at the Lagos State Ministry of Innovation, Science
                and Technology and independent builds, I&apos;ve worked on
                attendance and visitor systems, learning portals, financial
                trackers, and REST APIs backed by relational and document
                databases.
              </p>
              <p>
                I care about clean backend structure, readable code, and software
                that stays responsive on everyday hardware and spotty
                connections.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}