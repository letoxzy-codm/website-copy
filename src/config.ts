// Site Configuration
// Replace placeholder values with your actual content

export interface SiteConfig {
  language: string;
  siteTitle: string;
  siteDescription: string;
}

export const siteConfig: SiteConfig = {
  language: "en",
  siteTitle: "AirLens | Fashion & Editorial Photography",
  siteDescription: "Premium photography portfolio showcasing fashion, editorial, and product work. Snagged by AirLens.",
};

// Hero Section
export interface HeroConfig {
  backgroundText: string;
  heroImage: string;
  heroImageAlt: string;
  overlayText: string;
  brandName: string;
  navLinks: { label: string; href: string }[];
}

export const heroConfig: HeroConfig = {
  backgroundText: "YOUR VISION",
  heroImage: "/hero-model.png",
  heroImageAlt: "Fashion model in dramatic studio lighting",
  overlayText: "Snagged by AirLens",
  brandName: "AirLens",
  navLinks: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
};

// Intro Grid Section
export interface PortfolioImage {
  src: string;
  alt: string;
}

export interface IntroGridConfig {
  titleLine1: string;
  titleLine2: string;
  description: string;
  portfolioImages: PortfolioImage[];
  accentText: string;
}

export const introGridConfig: IntroGridConfig = {
  titleLine1: "YOUR STORY",
  titleLine2: "Through My Lens",
  description: "Portraits that feel like film stills. Campaign imagery with edge. I shoot people, products, and places—then polish every frame until it hits.",
  portfolioImages: [
    { src: "/grid-01.jpg", alt: "Night street fashion photography" },
    { src: "/grid-02.jpg", alt: "Studio fashion portrait" },
    { src: "/grid-03.jpg", alt: "Product photography" },
    { src: "/grid-04.jpg", alt: "Behind the scenes fashion shoot" },
    { src: "/grid-05.jpg", alt: "Urban street portrait" },
  ],
  accentText: "Selected Works — 2024",
};

// Featured Projects Section
export interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  image: string;
  description: string;
}

export interface FeaturedProjectsConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  viewAllText: string;
  viewAllHref: string;
  viewProjectText: string;
  projects: Project[];
}

export const featuredProjectsConfig: FeaturedProjectsConfig = {
  subtitle: "Featured Work",
  titleRegular: "Selected",
  titleItalic: "Projects",
  viewAllText: "View all projects",
  viewAllHref: "#",
  viewProjectText: "View project",
  projects: [
    {
      id: 1,
      title: "Neon Noir",
      category: "Fashion editorial",
      year: "2024",
      image: "/project-01.jpg",
      description: "A cyberpunk-inspired editorial exploring the intersection of technology and haute couture in urban landscapes.",
    },
    {
      id: 2,
      title: "Concrete Flora",
      category: "Product campaign",
      year: "2024",
      image: "/project-02.jpg",
      description: "Luxury fragrance campaign shot on raw concrete, balancing industrial textures with delicate product design.",
    },
    {
      id: 3,
      title: "Midnight Commute",
      category: "Street portrait series",
      year: "2023",
      image: "/project-03.jpg",
      description: "Documentary-style portraits capturing the quiet moments of city dwellers during twilight hours.",
    },
    {
      id: 4,
      title: "Studio Notes",
      category: "Brand lookbook",
      year: "2023",
      image: "/project-04.jpg",
      description: "Minimalist lookbook for an emerging fashion label, emphasizing clean lines and architectural silhouettes.",
    },
  ],
};

// Services Section
export interface ServiceItem {
  iconName: string;
  title: string;
  description: string;
}

export interface ServicesConfig {
  subtitle: string;
  titleLine1: string;
  titleLine2Italic: string;
  description: string;
  services: ServiceItem[];
}

export const servicesConfig: ServicesConfig = {
  subtitle: "What I Offer",
  titleLine1: "Services",
  titleLine2Italic: "Built for Brands",
  description: "From concept to delivery—clean files, fast turnaround, and a consistent look you can reuse across campaigns.",
  services: [
    {
      iconName: "Camera",
      title: "Fashion & Editorial",
      description: "Casting, styling direction, location scouting, and a cohesive story that elevates your brand.",
    },
    {
      iconName: "Diamond",
      title: "Product & Lifestyle",
      description: "E-commerce packs, hero shots, and real-world context that makes products irresistible.",
    },
    {
      iconName: "Users",
      title: "Portrait & Headshots",
      description: "Studio or on-location with lighting that flatters and captures authentic personality.",
    },
    {
      iconName: "Sparkles",
      title: "Post & Color Grade",
      description: "Selection, retouching, and a signature grade that ties your visual identity together.",
    },
  ],
};

// Why Choose Me Section
export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface FeatureCard {
  image: string;
  imageAlt: string;
  title: string;
  description: string;
}

export interface WhyChooseMeConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  statsLabel: string;
  stats: StatItem[];
  featureCards: FeatureCard[];
  wideImage: string;
  wideImageAlt: string;
  wideTitle: string;
  wideDescription: string;
}

export const whyChooseMeConfig: WhyChooseMeConfig = {
  subtitle: "Why AirLens",
  titleRegular: "Why Clients",
  titleItalic: "Choose AirLens",
  statsLabel: "By The Numbers",
  stats: [
    { value: 120, suffix: "+", label: "Shoots Delivered" },
    { value: 48, suffix: "h", label: "First Preview Turnaround" },
    { value: 98, suffix: "%", label: "Client Satisfaction" },
  ],
  featureCards: [
    {
      image: "/feature-01.jpg",
      imageAlt: "Professional photography equipment",
      title: "Direction",
      description: "Posing, pacing, and a clear shot list that keeps every session on track.",
    },
    {
      image: "/feature-02.jpg",
      imageAlt: "Photo editing workspace",
      title: "Consistency",
      description: "One signature grade across every frame for a cohesive brand look.",
    },
  ],
  wideImage: "/wide-image.jpg",
  wideImageAlt: "Tokyo night street scene",
  wideTitle: "On set — Tokyo night walk",
  wideDescription: "Capturing the pulse of the city after dark",
};

// Testimonials Section
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  quote: string;
}

export interface TestimonialsConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  testimonials: Testimonial[];
}

export const testimonialsConfig: TestimonialsConfig = {
  subtitle: "Client Stories",
  titleRegular: "What They're",
  titleItalic: "Saying",
  testimonials: [
    {
      id: 1,
      name: "Marcus Chen",
      role: "Creative Director, Nexus Agency",
      image: "/avatar-01.jpg",
      quote: "The turnaround was ridiculously fast—and the grade was consistent across 80 shots. AirLens understands what agencies need.",
    },
    {
      id: 2,
      name: "Sarah Williams",
      role: "Marketing Manager, Lumière Beauty",
      image: "/avatar-02.jpg",
      quote: "AirLens turned a last-minute product drop into a full campaign in 48 hours. The images exceeded every expectation.",
    },
    {
      id: 3,
      name: "Elena Vasquez",
      role: "Founder, Maison Noir",
      image: "/avatar-03.jpg",
      quote: "Finally, a photographer who keeps the set calm and the output sharp. Our brand has never looked better.",
    },
  ],
};

// FAQ Section
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  ctaText: string;
  ctaButtonText: string;
  ctaHref: string;
  faqs: FAQItem[];
}

export const faqConfig: FAQConfig = {
  subtitle: "Common Questions",
  titleRegular: "Answers",
  titleItalic: "You Need",
  ctaText: "Still have questions?",
  ctaButtonText: "Get in Touch",
  ctaHref: "#contact",
  faqs: [
    {
      id: "1",
      question: "What's your booking process?",
      answer: "Start by reaching out through the contact form with your project details. We'll schedule a call to discuss your vision, timeline, and budget. Once we align on scope, I'll send over a proposal and contract to secure your dates.",
    },
    {
      id: "2",
      question: "How fast is delivery?",
      answer: "First previews typically arrive within 48 hours of the shoot. Full galleries are delivered within 5-7 business days, depending on the scope. Rush delivery is available for time-sensitive campaigns.",
    },
    {
      id: "3",
      question: "Can you match our brand look?",
      answer: "Absolutely. I develop custom color grades for each client to ensure visual consistency. Share your brand guidelines or reference images, and I'll tailor the aesthetic to fit seamlessly with your existing content.",
    },
    {
      id: "4",
      question: "Do you provide retouching?",
      answer: "Yes, professional retouching is included in all packages. This covers skin smoothing, color correction, background cleanup, and any specific requests. Advanced compositing is available as an add-on.",
    },
    {
      id: "5",
      question: "What usage rights are included?",
      answer: "All packages include full commercial usage rights for web and social media. Print licensing and extended usage can be arranged for large-scale campaigns or billboards.",
    },
    {
      id: "6",
      question: "Do you travel for shoots?",
      answer: "Yes, I'm available for shoots worldwide. Travel fees apply for locations outside Los Angeles, but I've worked across the US, Europe, and Asia. Let's discuss your location needs.",
    },
  ],
};

// Footer Section
export interface SocialLink {
  iconName: string;
  href: string;
  label: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterConfig {
  logoText: string;
  contactLabel: string;
  email: string;
  locationText: string;
  navigationLabel: string;
  navLinks: FooterLink[];
  socialLabel: string;
  socialLinks: SocialLink[];
  tagline: string;
  copyright: string;
  bottomLinks: FooterLink[];
}

export const footerConfig: FooterConfig = {
  logoText: "AIRLENS",
  contactLabel: "Get in Touch",
  email: "hello@airlens.studio",
  locationText: "Available worldwide\nBased in Los Angeles",
  navigationLabel: "Navigation",
  navLinks: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  socialLabel: "Follow Along",
  socialLinks: [
    { iconName: "Instagram", href: "#", label: "Instagram" },
    { iconName: "Twitter", href: "#", label: "Twitter" },
    { iconName: "Linkedin", href: "#", label: "LinkedIn" },
  ],
  tagline: "Snagged by AirLens\nFashion · Editorial · Product",
  copyright: "© 2026 AirLens. All rights reserved.",
  bottomLinks: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
  ],
};
