import { Hero } from "@/components/Hero"
import { Services } from "@/components/Services"
import { ValueProposition } from "@/components/ValueProposition"
import { Stats } from "@/components/Stats"
import { Footer } from "@/components/Footer"

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Services />
      <ValueProposition />
      <Stats />
      <Footer />
    </div>
  )
}

export default App