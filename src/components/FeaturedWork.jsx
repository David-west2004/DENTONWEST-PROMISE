import { motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { projects } from '../data/project';

export default function FeaturedWork() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[#dfd5c7] bg-[#f5f0e8] px-6 py-20 text-[#16202a]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#dfd5c7] bg-[#fffdf9] px-3.5 py-1 text-xs font-semibold text-[#b45309]">
              <FolderGit2 className="h-3.5 w-3.5" />
              Selected Work
            </div>
            <h2
              id="projects-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-[#16202a] sm:text-3xl"
            >
              Systems, APIs &amp; Web Apps
            </h2>
          </div>

          <a
            href="https://github.com/David-west2004"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#44403c] transition hover:text-[#c86d2d]"
          >
            More on GitHub
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="flex flex-col justify-between rounded-2xl border border-[#dfd5c7] bg-[#fffdf9] p-6 shadow-xs transition hover:border-[#c86d2d]"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#b45309]">
                  {project.category}
                </span>
                <h3 className="mt-2 text-lg font-bold tracking-tight text-[#16202a]">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#44403c]">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-[#ece4d8] pt-4">
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-[#e6ddd0] bg-[#f5f0e8] px-2.5 py-1 text-xs font-medium text-[#292524]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-center gap-5 text-xs font-bold">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#16202a] transition hover:text-[#c86d2d]"
                    >
                      Repository
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#b45309] transition hover:text-[#16202a]"
                    >
                      Live Demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}