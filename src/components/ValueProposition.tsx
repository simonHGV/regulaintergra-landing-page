import { CheckCircle } from "@phosphor-icons/react"
import { motion } from "framer-motion"

const benefits = [
  {
    title: "Accelerate Growth",
    description:
      "Leverage cutting-edge tools to scale operations faster and more efficiently than ever before.",
  },
  {
    title: "Reduce Operational Costs",
    description:
      "Streamline processes and eliminate redundancies to maximize ROI and reduce overhead.",
  },
  {
    title: "Enhance Team Productivity",
    description:
      "Empower your workforce with integrated systems that eliminate friction and boost output.",
  },
  {
    title: "Future-Proof Your Business",
    description:
      "Build on modern, scalable foundations that adapt to changing market demands and technologies.",
  },
]

export function ValueProposition() {
  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Why Partner With Us
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              We don't just implement technology—we transform how your business operates.
              Our proven methodologies and deep expertise ensure seamless integration that
              delivers measurable results from day one.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether you're a startup looking to establish solid foundations or an
              enterprise seeking to modernize legacy systems, we provide tailored solutions
              that align with your unique goals and challenges.
            </p>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="flex gap-4 items-start"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mt-1">
                  <CheckCircle weight="fill" className="text-primary" size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
