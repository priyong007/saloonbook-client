import type { ComponentType, SVGProps } from "react"

import Link from "next/link"
import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ScissorsIcon,
} from "lucide-react"

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.45 2.9h-2.33V22C18.34 21.24 22 17.08 22 12.06Z" />
    </svg>
  )
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 1.8c-3.15 0-3.52.01-4.76.07-1.15.05-1.77.24-2.18.4-.55.21-.94.47-1.35.88-.41.41-.67.8-.88 1.35-.16.41-.35 1.03-.4 2.18-.06 1.24-.07 1.61-.07 4.76s.01 3.52.07 4.76c.05 1.15.24 1.77.4 2.18.21.55.47.94.88 1.35.41.41.8.67 1.35.88.41.16 1.03.35 2.18.4 1.24.06 1.61.07 4.76.07s3.52-.01 4.76-.07c1.15-.05 1.77-.24 2.18-.4.55-.21.94-.47 1.35-.88.41-.41.67-.8.88-1.35.16-.41.35-1.03.4-2.18.06-1.24.07-1.61.07-4.76s-.01-3.52-.07-4.76c-.05-1.15-.24-1.77-.4-2.18a3.6 3.6 0 0 0-.88-1.35 3.6 3.6 0 0 0-1.35-.88c-.41-.16-1.03-.35-2.18-.4-1.24-.06-1.61-.07-4.76-.07Zm0 3.06a4.98 4.98 0 1 1 0 9.96 4.98 4.98 0 0 1 0-9.96Zm0 1.8a3.18 3.18 0 1 0 0 6.36 3.18 3.18 0 0 0 0-6.36Zm5.16-2.22a1.16 1.16 0 1 1 0 2.32 1.16 1.16 0 0 1 0-2.32Z" />
    </svg>
  )
}

function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.23l-4.88-6.38L6.5 22H3.36l7.24-8.28L2.8 2h6.39l4.41 5.83L18.9 2Zm-1.09 17.84h1.73L7.28 4.06H5.42l12.39 15.78Z" />
    </svg>
  )
}

function YoutubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.08 0 12 0 12s0 3.92.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
    </svg>
  )
}

type SocialLink = {
  label: string
  href: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/browse-services", label: "Browse Services" },
  { href: "/sign-in", label: "Sign In" },
  { href: "/sign-up", label: "Create Account" },
]

const socialLinks: SocialLink[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/salonbook",
    icon: FacebookIcon,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/salonbook",
    icon: InstagramIcon,
  },
  {
    label: "X",
    href: "https://x.com/salonbook",
    icon: XIcon,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@salonbook",
    icon: YoutubeIcon,
  },
]

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-auto bg-[#241b1a] text-[#f7f0e9]">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-linear-to-r from-[#693c4b] via-[#d8b98a] to-[#693c4b]"
      />

      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight"
            >
              <span className="flex size-9 items-center justify-center rounded-xl bg-[#693c4b] text-white">
                <ScissorsIcon className="size-4" aria-hidden="true" />
              </span>

              <span>SalonBook</span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#f7f0e9]/65">
              Your neighborhood salon booking platform. Discover trusted
              stylists, compare services, and reserve your next appointment in
              seconds.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`SalonBook on ${social.label}`}
                    title={`SalonBook on ${social.label}`}
                    className="flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#f7f0e9]/75 transition hover:border-[#693c4b] hover:bg-[#693c4b] hover:text-white"
                  >
                    <Icon className="size-4" />
                  </a>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-[#d8b98a] uppercase">
              Explore
            </h2>

            <ul className="mt-4 space-y-3 text-sm">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#f7f0e9]/65 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-[#d8b98a] uppercase">
              Contact Us
            </h2>

            <ul className="mt-4 space-y-3 text-sm text-[#f7f0e9]/65">
              <li>
                <a
                  href="tel:+8801712345678"
                  className="flex items-center gap-2 transition hover:text-white"
                >
                  <PhoneIcon
                    className="size-4 shrink-0 text-[#d8b98a]"
                    aria-hidden="true"
                  />
                  +880 1712-345678
                </a>
              </li>

              <li>
                <a
                  href="mailto:hello@salonbook.com"
                  className="flex items-center gap-2 transition hover:text-white"
                >
                  <MailIcon
                    className="size-4 shrink-0 text-[#d8b98a]"
                    aria-hidden="true"
                  />
                  hello@salonbook.com
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-[#d8b98a] uppercase">
              Visit Us
            </h2>

            <div className="mt-4 space-y-4 text-sm text-[#f7f0e9]/65">
              <a
                href="https://maps.google.com/?q=House+12,+Road+5,+Dhanmondi,+Dhaka+1205,+Bangladesh"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2 transition hover:text-white"
              >
                <MapPinIcon
                  className="mt-0.5 size-4 shrink-0 text-[#d8b98a]"
                  aria-hidden="true"
                />
                <span>
                  House 12, Road 5
                  <br />
                  Dhanmondi, Dhaka 1205
                  <br />
                  Bangladesh
                </span>
              </a>

              <div className="flex items-start gap-2">
                <ClockIcon
                  className="mt-0.5 size-4 shrink-0 text-[#d8b98a]"
                  aria-hidden="true"
                />

                <div>
                  <p>Sat – Thu: 9:00 AM – 8:00 PM</p>
                  <p>Friday: 2:00 PM – 8:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-[#f7f0e9]/50 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {year} SalonBook. All rights reserved.</p>

          <p>Made with care for salons and their clients.</p>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
