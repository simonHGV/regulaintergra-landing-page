import { Separator } from "@/components/ui/separator"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">ScaleForce Consulting</h3>
            <p className="text-secondary-foreground/80 leading-relaxed max-w-md">
              Empowering businesses to reach their full potential through strategic
              technology integration and modern tools.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-2 text-secondary-foreground/80">
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  System Integration
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Cloud Migration
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Process Automation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Strategic Consulting
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Company</h4>
            <ul className="space-y-2 text-secondary-foreground/80">
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Blog
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-secondary-foreground/20" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-secondary-foreground/70">
          <p>© 2024 ScaleForce Consulting. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
