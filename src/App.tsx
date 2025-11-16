import { Hero } from "@/components/Hero"
import { Services } from "@/components/Services"
import { ValueProposition } from "@/components/ValueProposition"
import { Footer } from "@/components/Footer"

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Services />
      <ValueProposition />
      <Footer />
    </div>
  )
}

export default App