# Planning Guide

A professional landing page showcasing a consultancy company that empowers businesses to scale through modern tool integration and strategic technology adoption.

**Experience Qualities**: 
1. **Professional** - Projects credibility and expertise through clean design and authoritative messaging
2. **Forward-thinking** - Conveys innovation and modern approach through contemporary visual language
3. **Trustworthy** - Establishes confidence through balanced layout and clear value communication

**Complexity Level**: Content Showcase (information-focused)
  - This is primarily an informational landing page designed to present the consultancy's value proposition, services, and credibility without complex interactions or state management.

## Essential Features

### Hero Section
- **Functionality**: Displays company name, tagline, and primary value proposition with a compelling call-to-action
- **Purpose**: Immediately communicate what the company does and capture visitor interest
- **Trigger**: Page load
- **Progression**: Visitor lands on page → Reads headline and subheadline → Understands value proposition → Sees CTA button
- **Success criteria**: Clear, compelling message visible above the fold that communicates the core business value

### Services Overview
- **Functionality**: Showcases 3-4 key service areas with icons and brief descriptions
- **Purpose**: Help visitors understand specific ways the consultancy can help their business
- **Trigger**: Visitor scrolls past hero section
- **Progression**: Visitor scrolls → Views service cards → Reads service descriptions → Understands offerings
- **Success criteria**: Each service clearly explained with visual hierarchy and scannable format

### Value Proposition Section
- **Functionality**: Highlights key benefits and outcomes clients can expect
- **Purpose**: Convert interest into consideration by articulating tangible business value
- **Trigger**: Continued scrolling through page
- **Progression**: Visitor continues down page → Sees benefit statements → Understands ROI potential → Builds confidence
- **Success criteria**: 3-4 compelling benefit statements that resonate with target audience pain points

### Social Proof/Trust Indicators
- **Functionality**: Displays placeholder metrics, testimonial quotes, or trust badges
- **Purpose**: Build credibility and reduce friction in decision-making process
- **Trigger**: Visitor scrolls to trust section
- **Progression**: Visitor views section → Sees success metrics/testimonials → Gains confidence → Moves toward conversion
- **Success criteria**: Authentic-feeling social proof elements that reinforce expertise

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
Typography should balance professionalism with approachability, using a clean sans-serif system that conveys modern business credibility.

- **Typographic Hierarchy**:
  - H1 (Hero headline): Inter Bold / 48px (mobile: 32px) / -0.02em letter spacing / line-height 1.1
  - H2 (Section titles): Inter Semibold / 36px (mobile: 28px) / -0.01em letter spacing / line-height 1.2
  - H3 (Service/feature titles): Inter Semibold / 24px (mobile: 20px) / normal letter spacing / line-height 1.3
  - Body (Descriptions): Inter Regular / 18px (mobile: 16px) / normal letter spacing / line-height 1.6
  - Small (Footer/metadata): Inter Regular / 14px / normal letter spacing / line-height 1.5

## Animations
Animations should be subtle and purposeful—primarily serving to guide attention and add polish during scroll interactions. The overall feel should be smooth and professional, not playful or attention-seeking.

- **Purposeful Meaning**: Gentle fade-ins and subtle slide-ups on scroll reinforce the forward-thinking, progressive nature of the consultancy while maintaining professional restraint
- **Hierarchy of Movement**: Hero section elements (headline, subheadline, CTA) receive priority with staggered entrance animations; service cards animate in as they enter viewport; footer remains static

## Component Selection

- **Components**: 
  - Button (shadcn) - Primary CTA with custom sizing for hero section
  - Card (shadcn) - Service offerings with custom hover states showing subtle elevation
  - Badge (shadcn) - For service tags or trust indicators
  - Separator (shadcn) - Between major sections for visual breathing room
  
- **Customizations**: 
  - Custom hero section with gradient background overlay
  - Custom service grid using Tailwind grid with responsive columns
  - Custom stats/metrics component with large numbers and descriptive labels
  - Geometric decorative elements (circles, lines) using pure CSS/Tailwind

- **States**: 
  - Buttons: Default state with solid background, hover with subtle scale (1.02) and shadow increase, active with scale (0.98)
  - Cards: Default with subtle shadow, hover with elevated shadow and slight upward transform (-2px)
  - Links: Default with underline-offset, hover with color shift to accent

- **Icon Selection**: 
  - Gear (settings) for Integration Services
  - TrendUp (chart) for Scaling/Growth Services  
  - Lightbulb for Strategy/Consulting
  - ArrowRight for CTAs and navigation hints
  - CheckCircle for benefits/value props

- **Spacing**: 
  - Section padding: py-20 (mobile: py-12)
  - Container max-width: max-w-7xl
  - Inter-element spacing: gap-8 for cards, gap-6 for text blocks
  - Consistent horizontal padding: px-6 (mobile: px-4)

- **Mobile**: 
  - Hero: Stack headline and CTA vertically, reduce font sizes
  - Services: Single column on mobile (grid-cols-1), 2 cols on tablet (md:grid-cols-2), 3 cols on desktop (lg:grid-cols-3)
  - Stats: Stack vertically on mobile with full width, horizontal on tablet+
  - Footer: Stack footer sections vertically on mobile
