# Planning Guide

RegulaIntegra is a consultancy landing page that helps businesses integrate with modern tools to scale their business capabilities.

**Experience Qualities**: 
  1. **Professional** - Conveys expertise and credibility through clean, structured design
  2. **Modern** - Showcases contemporary approach to business integration and technology
  3. **Approachable** - Balances corporate professionalism with warmth and accessibility

**Complexity Level**: Content Showcase (information-focused)
  - This is primarily an informational landing page designed to present the consultancy's value proposition, services, and credibility without complex interactions or state management.

## Essential Features

### Hero Section
- **Functionality**: Displays company name, tagline, and primary value proposition with a compelling call-to-action
- **Purpose**: Immediately communicate what the company does and capture visitor interest
- **Trigger**: Page load
- **Progression**: Visitor lands on page → Reads value proposition → Understands core offering → Clicks CTA
- **Success criteria**: Clear, compelling headline with obvious next steps

### Services Section
- **Functionality**: Displays grid of service offerings with icons and descriptions
- **Purpose**: Detail the specific ways RegulaIntegra helps businesses
- **Trigger**: Visitor scrolls down from hero
- **Progression**: Visitor browses services → Understands capabilities → Identifies relevant solutions
- **Success criteria**: Six clearly differentiated services with descriptive copy

### Value Proposition Section
- **Functionality**: Explains why partner with RegulaIntegra through benefits list
- **Purpose**: Build credibility and differentiate from competitors
- **Trigger**: Visitor scrolls to mid-page
- **Progression**: Visitor reads benefits → Understands unique value → Builds trust
- **Success criteria**: Clear articulation of business benefits with checkmark visual hierarchy

### Stats Section
- **Functionality**: Displays key metrics and achievements
- **Purpose**: Build credibility through social proof
- **Trigger**: Visitor scrolls to stats section
- **Progression**: Visitor views metrics → Gains confidence → Moves toward conversion
- **Success criteria**: Prominent display of impressive statistics

### Footer with Placeholder Links
- **Functionality**: Contains company info and placeholder navigation for future contact/about pages
- **Purpose**: Provide expected navigation structure and professional finish to the page
- **Trigger**: Visitor scrolls to bottom
- **Progression**: Visitor reaches footer → Sees available links → Notes contact options for later
- **Success criteria**: Well-organized footer with clear sections and placeholder structure

## Edge Case Handling
- **Mobile responsiveness**: Full responsive design ensuring readability on all screen sizes with stacked layouts on mobile
- **Long content**: Generous spacing prevents crowding; sections remain distinct even with varying content lengths
- **Missing images**: Use abstract geometric shapes or gradients instead of requiring external images
- **Slow loads**: Content-first approach ensures text is readable immediately

## Design Direction
The design should feel professional, modern, and trustworthy—conveying both technical expertise and business acumen. It should strike a balance between corporate credibility and contemporary innovation, with a clean, minimal interface that lets the value proposition shine without unnecessary decoration.

## Color Selection
Complementary (opposite colors) - Using a professional blue paired with warm accent tones to create visual interest while maintaining corporate credibility. Blue conveys trust and professionalism while the warm accent adds approachability.

- **Primary Color**: Deep professional blue (oklch(0.45 0.15 250)) - Communicates trust, expertise, and corporate reliability
- **Secondary Colors**: Slate gray (oklch(0.35 0.02 250)) for depth and sophisticated contrast; Light blue-gray (oklch(0.96 0.01 250)) for backgrounds
- **Accent Color**: Warm amber (oklch(0.70 0.15 60)) - Energizing highlight for CTAs and important elements that suggests transformation and growth
- **Foreground/Background Pairings**:
  - Background (Light blue-gray oklch(0.96 0.01 250)): Dark text (oklch(0.20 0.02 250)) - Ratio 12.8:1 ✓
  - Primary (Deep blue oklch(0.45 0.15 250)): White text (oklch(0.99 0 0)) - Ratio 8.2:1 ✓
  - Secondary (Slate oklch(0.35 0.02 250)): White text (oklch(0.99 0 0)) - Ratio 12.1:1 ✓
  - Accent (Warm amber oklch(0.70 0.15 60)): Dark text (oklch(0.20 0.02 250)) - Ratio 6.8:1 ✓
  - Card (White oklch(0.99 0 0)): Dark text (oklch(0.20 0.02 250)) - Ratio 14.3:1 ✓

## Font Selection
Typefaces should balance professionalism with personality, using Quicksand for headers (rounded, friendly), Alegreya for body text (readable, elegant), and JetBrains Mono for technical elements.

- **Typographic Hierarchy**: 
  - H1 (Hero Title): Quicksand Bold/48-60px/tight tracking
  - H2 (Section Headers): Quicksand Bold/36-48px/normal tracking  
  - H3 (Card Titles): Quicksand Semibold/20-24px/normal tracking
  - Body Text: Alegreya Regular/16-18px/relaxed line height
  - Captions: Alegreya Regular/14-16px/normal line height

## Animations
Animations should be subtle and purposeful, enhancing the user experience without drawing attention to themselves. Motion reinforces the modern, polished nature of the brand.

- **Purposeful Meaning**: Gentle fade-ins and slide-ups on scroll communicate polish and guide attention down the page
- **Hierarchy of Movement**: Hero elements animate first to establish presence, followed by cards and content as they enter viewport

## Component Selection
- **Components**: 
  - Button (shadcn) - Primary CTAs with hover states and scale transforms
  - Card (shadcn) - Service offerings with subtle hover lift effects
  - Separator (shadcn) - Footer divider for visual organization
- **Customizations**: Gradient backgrounds for hero section using Tailwind utilities
- **States**: Buttons scale on hover (1.05x) and press (0.95x), Cards lift on hover with shadow increase
- **Icon Selection**: Phosphor Icons with duotone weight for visual interest (Gear, TrendUp, Lightbulb, Rocket, CloudArrowUp, ChartLine, CheckCircle, ArrowRight)
- **Spacing**: Consistent use of Tailwind spacing scale (px-4, py-20, gap-8, etc.) with generous whitespace
- **Mobile**: Stack layouts vertically on mobile, increase touch target sizes, adjust typography scale

## Deployment

The site is configured for automatic deployment to GitHub Pages at **regulaintegra.com**.

- **Platform**: GitHub Pages with custom domain
- **Build Tool**: Vite (configured with base path `/`)
- **Workflow**: Automatic deployment on push to main branch via GitHub Actions
- **DNS**: Custom domain configured via CNAME record
- **Build Output**: Static files in `dist` directory

See `DEPLOYMENT.md` for detailed setup instructions.




















































