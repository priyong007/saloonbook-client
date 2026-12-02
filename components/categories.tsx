import Link from "next/link"
import { connection } from "next/server"
import {
  ArrowUpRightIcon,
  Flower2Icon,
  HandIcon,
  PaintbrushIcon,
  PaletteIcon,
  ScissorsIcon,
  SmilePlusIcon,
  SparklesIcon,
  type LucideIcon,
} from "lucide-react"

import { Card } from "@/components/ui/card"
import { getActiveServices } from "@/lib/services"
import { SERVICE_CATEGORIES } from "@/lib/service-types"

type CategoryDetails = {
  icon: LucideIcon
  description: string
}

const CATEGORY_DETAILS: Record<string, CategoryDetails> = {
  haircut: {
    icon: ScissorsIcon,
    description: "Cuts, trims, blowouts, and styling for every look.",
  },
  "hair-color": {
    icon: PaletteIcon,
    description: "Full color, highlights, balayage, and root touch-ups.",
  },
  "hair-treatment": {
    icon: SparklesIcon,
    description: "Repair, hydrate, and strengthen your hair.",
  },
  "facial-skincare": {
    icon: SmilePlusIcon,
    description: "Cleansing, exfoliation, and glow-boosting facials.",
  },
  makeup: {
    icon: PaintbrushIcon,
    description: "Everyday looks, bridal makeup, and special occasions.",
  },
  "manicure-pedicure": {
    icon: HandIcon,
    description: "Nail care, polish, and finishing touches for hands and feet.",
  },
  "spa-massage": {
    icon: Flower2Icon,
    description: "Relaxing massages and body treatments to help you unwind.",
  },
}

const CategoriesPage = async () => {
  await connection()

  const services = await getActiveServices()

  const serviceCounts = services.reduce<Record<string, number>>(
    (counts, service) => {
      counts[service.category] = (counts[service.category] ?? 0) + 1
      return counts
    },
    {}
  )

  return (
    <section
      aria-labelledby="service-categories-heading"
      className="border-t bg-muted/30"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-primary uppercase">
            Explore
          </p>
          <h2
            id="service-categories-heading"
            className="mt-2 font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            Salon Service Categories
          </h2>
          <p className="mt-3 leading-relaxed text-pretty text-muted-foreground">
            Find the right treatment for you. Browse our salon services by
            category and book your next appointment with ease.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SERVICE_CATEGORIES.map((category) => {
            const details = CATEGORY_DETAILS[category.value]
            const Icon = details?.icon ?? SparklesIcon
            const count = serviceCounts[category.value] ?? 0

            return (
              <Link
                key={category.value}
                href={`/browse-services?category=${category.value}`}
                className="group block h-full rounded-xl outline-none"
              >
                <Card className="h-full transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-md group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-ring">
                  <div className="flex items-start justify-between gap-4 px-(--card-spacing)">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </span>
                    <ArrowUpRightIcon className="size-4 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>

                  <div className="space-y-1.5 px-(--card-spacing)">
                    <h3 className="font-heading text-base font-medium">
                      {category.label}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {details?.description ??
                        "Explore services in this category."}
                    </p>
                  </div>

                  <p className="mt-auto px-(--card-spacing) text-xs font-medium text-muted-foreground">
                    {count > 0
                      ? `${count} ${count === 1 ? "service" : "services"}`
                      : "No services yet"}
                  </p>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CategoriesPage
