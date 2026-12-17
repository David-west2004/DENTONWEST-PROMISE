import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MessageCircle, Mail, ExternalLink, CheckCircle2 } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    details: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Project Inquiry from ${formData.name || 'Portfolio Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nProject Details:\n${formData.details}`
    );

    window.location.href = `mailto:promisedentonwest@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    "Hi Promise, I saw your portfolio and would like to discuss a project."
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#16202a] px-6 py-20 text-[#f5f0e8]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="md:col-span-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2c3d4f] bg-[#0f1720] px-3.5 py-1 text-xs font-semibold text-[#e0823d]">
              Get in Touch
            </span>

            <h2
              id="contact-heading"
              className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
            >
              Got a project coming up?
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
              Whether you need a web application, backend REST API, database
              setup, or freelance/full-time engineering support, send a note and
              let&apos;s talk through what you&apos;re building.
            </p>

            <div className="mt-8 space-y-3">
              {whatsappNumber && (
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#2c3d4f] bg-[#0f1720] px-4 py-3 text-sm font-semibold text-[#f5f0e8] transition hover:border-[#c86d2d]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <MessageCircle className="h-4 w-4 text-[#e0823d]" />
                    Chat on WhatsApp
                  </span>
                  <span className="text-xs text-[#94a3b8]">Direct</span>
                </a>
              )}

              <a
                href="mailto:promisedentonwest@gmail.com"
                className="flex items-center justify-between rounded-xl border border-[#2c3d4f] bg-[#0f1720] px-4 py-3 text-sm font-semibold text-[#f5f0e8] transition hover:border-[#c86d2d]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#e0823d]" />
                  promisedentonwest@gmail.com
                </span>
                <span className="text-xs text-[#94a3b8]">Email</span>
              </a>

              <a
                href="https://github.com/David-west2004"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#2c3d4f] bg-[#0f1720] px-4 py-3 text-sm font-semibold text-[#f5f0e8] transition hover:border-[#c86d2d]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <ExternalLink className="h-4 w-4 text-[#e0823d]" />
                  github.com/David-west2004
                </span>
                <span className="text-xs text-[#94a3b8]">GitHub</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="md:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#2c3d4f] bg-[#0f1720] p-6 shadow-[6px_6px_0px_#c86d2d] sm:p-8"
            >
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#cbd5e1]"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="mt-1.5 w-full rounded-lg border border-[#2c3d4f] bg-[#16202a] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748b] focus:border-[#e0823d] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#cbd5e1]"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-[#2c3d4f] bg-[#16202a] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748b] focus:border-[#e0823d] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="details"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#cbd5e1]"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={4}
                    required
                    value={formData.details}
                    onChange={handleChange}
                    placeholder="Tell me about the app, API, timeline, or role..."
                    className="mt-1.5 w-full rounded-lg border border-[#2c3d4f] bg-[#16202a] px-3.5 py-2.5 text-sm text-white placeholder:text-[#64748b] focus:border-[#e0823d] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#c86d2d] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#b45309]"
                >
                  Send Inquiry
                  <Send className="h-4 w-4" />
                </button>

                {submitted && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#e0823d]">
                    <CheckCircle2 className="h-4 w-4" />
                    {whatsappNumber
                      ? 'Mail draft prepared—or reach out directly via WhatsApp.'
                      : 'Mail draft prepared.'}
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}