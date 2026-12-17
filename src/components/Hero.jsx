import { motion } from 'framer-motion';
import bigBoss from '../assets/Big Boss.jpeg';

export default function Hero() {
  return (
    <section
      id="hero"
      className="border-b border-[#dfd5c7] bg-[#f5f0e8] px-6 pt-14 pb-20 text-[#16202a] md:pt-20 md:pb-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-4">
          {/* Left Flanking Roles */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="order-2 flex flex-col items-center space-y-2 text-center md:order-1 md:col-span-4 md:items-end md:text-right"
          >
            <span className="text-3xl font-black tracking-tight text-[#16202a] sm:text-4xl lg:text-5xl">
              FULL-STACK
            </span>
            <span className="text-3xl font-black tracking-tight text-[#c86d2d] sm:text-4xl lg:text-5xl">
              BACKEND
            </span>
            <span className="text-3xl font-black tracking-tight text-[#57534e] sm:text-4xl lg:text-5xl">
              APIs &amp; SQL
            </span>
          </motion.div>

          {/* Center Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="order-1 mx-auto w-full max-w-[270px] rounded-2xl border-2 border-[#16202a] bg-[#fffdf9] p-3.5 shadow-[6px_6px_0px_#c86d2d] md:order-2 md:col-span-4"
          >
            <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#ebe3d5]">
              <img
                src={bigBoss}
                alt="Dentonwest Promise Amachree"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="mt-3.5 text-center">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#b45309]">
                Lagos, Nigeria • LASU &apos;27
              </p>
              <h1 className="mt-0.5 text-base font-extrabold tracking-tight text-[#16202a]">
                Dentonwest Promise
              </h1>
              <a
                href="#contact"
                className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-[#16202a] px-4 py-2 text-xs font-bold text-[#fffdf9] transition hover:bg-[#c86d2d]"
              >
                Work with me
              </a>
            </div>
          </motion.div>

          {/* Right Flanking Roles */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="order-3 flex flex-col items-center space-y-2 text-center md:order-3 md:col-span-4 md:items-start md:text-left"
          >
            <span className="text-3xl font-black tracking-tight text-[#57534e] sm:text-4xl lg:text-5xl">
              SYSTEMS
            </span>
            <span className="text-3xl font-black tracking-tight text-[#c86d2d] sm:text-4xl lg:text-5xl">
              NETWORKING
            </span>
            <span className="text-3xl font-black tracking-tight text-[#16202a] sm:text-4xl lg:text-5xl">
              SECURITY
            </span>
          </motion.div>
        </div>

        <div className="mx-auto mt-12 max-w-2xl text-center">
          <p className="text-base font-medium leading-relaxed text-[#44403c] sm:text-lg">
            Building reliable web applications, REST APIs, and database-backed
            systems with React, Node.js, Express, MySQL, PostgreSQL, and MongoDB.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#projects"
              className="rounded-full bg-[#c86d2d] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#b45309]"
            >
              View projects
            </a>
            <a
              href="https://github.com/David-west2004"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[#16202a] bg-[#fffdf9] px-5 py-2 text-xs font-bold text-[#16202a] transition hover:bg-[#ebe3d5]"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}