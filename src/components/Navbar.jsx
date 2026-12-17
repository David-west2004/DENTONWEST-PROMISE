import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#dfd5c7] bg-[#f5f0e8]/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#hero"
          className="text-sm font-extrabold tracking-tight text-[#16202a]"
        >
          Dentonwest <span className="text-[#c86d2d]">Promise</span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#44403c] transition hover:text-[#c86d2d]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-[#16202a] px-4 py-2 text-xs font-bold text-[#fffdf9] transition hover:bg-[#c86d2d]"
          >
            Work with me
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          aria-expanded={open}
          className="rounded-lg p-2 text-[#16202a] hover:bg-[#ebe3d5] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[#dfd5c7] bg-[#f5f0e8] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-1 text-sm font-medium text-[#44403c] hover:text-[#c86d2d]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex w-fit rounded-full bg-[#16202a] px-4 py-2 text-xs font-bold text-[#fffdf9]"
            >
              Work with me
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}