import { Card } from "@/components/ui/card"
import { Gear, TrendUp, Lightbulb, Rocket, CloudArrowUp, ChartLine } from "@phosphor-icons/react"
import { motion } from "framer-motion"

const services = [
  {
    icon: Gear,
    title: "System Integration",
    description:
      "Seamlessly connect your existing tools and platforms to create a unified, efficient workflow that eliminates data silos.",
  },
  {
    icon: CloudArrowUp,
    title: "Cloud Migration",
    description:
      "Transition your infrastructure to modern cloud platforms with zero downtime and maximum security.",
  },
  {
    icon: TrendUp,
    title: "Scaling Solutions",
    description:
      "Build systems that grow with your business, ensuring performance and reliability at every stage.",
  },
  {
    icon: Lightbulb,
    title: "Strategic Consulting",
    description:
      "Expert guidance on technology decisions, digital transformation, and operational excellence.",
  },
  {
    icon: Rocket,
    title: "Process Automation",
    description:
      "Automate repetitive tasks and workflows to free your team for high-value strategic work.",
  },
  {
    icon: ChartLine,
    title: "Analytics & Insights",
    description:
      "Transform your data into actionable insights with powerful analytics and reporting tools.",
  },
]

export function Services() {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solutions tailored to your business needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="p-8 h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-border">
                  <div className="flex flex-col gap-4">
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon size={32} weight="duotone" className="text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
