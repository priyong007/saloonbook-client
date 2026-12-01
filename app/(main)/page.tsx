import FeaturePage from "@/components/feature"
import { HomeBanner } from "@/components/home-banner"

export default function Page() {
  return (
    <div className="flex flex-col">
      <HomeBanner />
      <FeaturePage/>
    </div>
  )
}
