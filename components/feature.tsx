import Image from "next/image"
import Link from "next/link"
import { connection } from "next/server"
import { ArrowRightIcon, Clock3Icon, TagIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { getActiveServices } from "@/lib/services"
import { getServiceCategoryLabel } from "@/lib/service-types"

const FEATURED_SERVICES_LIMIT = 6

const FeaturePage = async () => {
  await connection()

  const services = (await getActiveServices()).slice(0, FEATURED_SERVICES_LIMIT)

  return (
    <section
      aria-labelledby="featured-services-heading"
      className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium tracking-wide text-primary uppercase">
            Featured
          </p>
          <h2
            id="featured-services-heading"
            className="mt-2 font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            Featured Salon Services
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-pretty text-muted-foreground">
            Handpicked treatments and styling services from our salon, ready to
            book at a time that suits you.
          </p>
        </div>

        <Button
          variant="outline"
          size="lg"
          nativeButton={false}
          className="w-full gap-2 sm:w-auto"
          render={<Link href="/browse-services" />}
        >
          View all services
          <ArrowRightIcon className="size-4" />
        </Button>
      </div>

      {services.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service._id} className="h-full pt-0">
              <div className="relative aspect-4/3 w-full overflow-hidden bg-muted">
                {service.image ? (
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center px-4 text-center text-sm text-muted-foreground">
                    No image available
                  </div>
                )}
              </div>

              <CardHeader className="gap-2">
                <Badge variant="secondary" className="w-fit">
                  {getServiceCategoryLabel(service.category)}
                </Badge>
                <CardTitle className="line-clamp-1 text-lg">
                  {service.name}
                </CardTitle>
                <CardDescription className="line-clamp-2">
                  {service.description || "No description available."}
                </CardDescription>
              </CardHeader>

              <CardContent className="mt-auto flex items-center justify-between gap-3 text-sm">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <TagIcon className="size-4 text-muted-foreground" />$
                  {service.price.toFixed(2)}
                </span>
                <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                  <Clock3Icon className="size-4" />
                  {service.duration} min
                </span>
              </CardContent>

              <CardFooter>
                <Button
                  variant="outline"
                  nativeButton={false}
                  className="w-full"
                  render={<Link href={`/browse-services/${service._id}`} />}
                >
                  View Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed p-10 text-center text-sm text-muted-foreground">
          No featured services available right now. Please check back soon.
        </div>
      )}
    </section>
  )
}

export default FeaturePage
