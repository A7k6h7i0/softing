import {
  BarChart3,
  Cloud,
  Code2,
  Headphones,
  Layers,
  Lock,
  Palette,
  Rocket,
  Settings,
  Shield,
  Smartphone,
  Zap,
} from "lucide-react";

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Screenshots", href: "#screenshots" },
  { label: "Pricing", href: "#pricing" },
  { label: "Team", href: "#team" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export const partners = [
  "TechFlow",
  "CloudBase",
  "DataSync",
  "AppForge",
  "DevStack",
  "PixelLab",
];

export const features = [
  {
    icon: Palette,
    title: "Easy Customization",
    description:
      "Customize colors, fonts, and layouts effortlessly with our intuitive theme options panel.",
  },
  {
    icon: Smartphone,
    title: "Fully Responsive",
    description:
      "Flawless experience across all devices — desktop, tablet, and mobile screens.",
  },
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Well-organized, semantic code structure that's easy to maintain and extend.",
  },
  {
    icon: Rocket,
    title: "Fast Performance",
    description:
      "Optimized for speed with lazy loading, minified assets, and efficient rendering.",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description:
      "Built with security best practices to keep your data and users protected.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description:
      "Dedicated support team ready to help you with any questions or issues.",
  },
];

export const aboutPoints = [
  "Powerful admin dashboard with real-time analytics",
  "Drag-and-drop page builder with 40+ components",
  "One-click demo import for instant setup",
  "SEO optimized structure for better rankings",
  "WooCommerce ready for e-commerce integration",
];

export const services = [
  {
    icon: Cloud,
    title: "Cloud Integration",
    description:
      "Seamlessly connect with popular cloud services and sync your data in real-time.",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description:
      "Track performance metrics, user behavior, and business insights at a glance.",
  },
  {
    icon: Lock,
    title: "Advanced Security",
    description:
      "Enterprise-grade encryption and authentication to protect your business data.",
  },
  {
    icon: Settings,
    title: "Easy Configuration",
    description:
      "Set up and configure your entire platform in minutes with guided wizards.",
  },
];

export const screenshotTabs = [
  "Dashboard",
  "Analytics",
  "Settings",
  "Reports",
];

export const pricingPlans = [
  {
    name: "Starter",
    price: 29,
    description: "Perfect for small teams getting started",
    features: [
      "5 Team Members",
      "10GB Storage",
      "Basic Analytics",
      "Email Support",
      "API Access",
    ],
    popular: false,
  },
  {
    name: "Business",
    price: 59,
    description: "Best for growing businesses",
    features: [
      "20 Team Members",
      "100GB Storage",
      "Advanced Analytics",
      "Priority Support",
      "Custom Integrations",
      "White Label",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: 99,
    description: "For large organizations",
    features: [
      "Unlimited Members",
      "Unlimited Storage",
      "Full Analytics Suite",
      "24/7 Dedicated Support",
      "Custom Development",
      "SLA Guarantee",
    ],
    popular: false,
  },
];

export const counters = [
  { value: 1250, suffix: "+", label: "Projects Done" },
  { value: 850, suffix: "+", label: "Happy Clients" },
  { value: 45, suffix: "", label: "Awards Won" },
  { value: 12000, suffix: "+", label: "Cups of Coffee" },
];

export const testimonials = [
  {
    name: "Michael Anderson",
    role: "CEO, TechFlow Inc.",
    quote:
      "Softing transformed our online presence completely. The design is stunning and the performance is outstanding. Our conversion rate increased by 40% after launch.",
    rating: 5,
  },
  {
    name: "Sarah Mitchell",
    role: "Product Manager, CloudBase",
    quote:
      "The best software landing page theme we've ever used. Clean code, beautiful animations, and the support team is incredibly responsive. Highly recommended!",
    rating: 5,
  },
  {
    name: "David Chen",
    role: "Founder, AppForge",
    quote:
      "We launched our SaaS product in record time thanks to Softing. The one-click demo import saved us weeks of development. Absolutely worth every penny.",
    rating: 5,
  },
];

export const team = [
  {
    name: "James Wilson",
    role: "CEO & Founder",
    social: { twitter: "#", linkedin: "#", github: "#" },
  },
  {
    name: "Emily Rodriguez",
    role: "Lead Designer",
    social: { twitter: "#", linkedin: "#", dribbble: "#" },
  },
  {
    name: "Robert Taylor",
    role: "Lead Developer",
    social: { twitter: "#", linkedin: "#", github: "#" },
  },
  {
    name: "Lisa Park",
    role: "Marketing Head",
    social: { twitter: "#", linkedin: "#", instagram: "#" },
  },
];

export const blogPosts = [
  {
    title: "10 Tips to Boost Your SaaS Conversion Rate",
    excerpt:
      "Learn proven strategies to turn more visitors into paying customers for your software product.",
    date: "Jun 8, 2026",
    category: "Marketing",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Building a Modern Software Landing Page",
    excerpt:
      "A complete guide to designing high-converting landing pages for software startups.",
    date: "May 28, 2026",
    category: "Design",
    image:
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Why Performance Matters for SaaS Products",
    excerpt:
      "Discover how page speed and optimization directly impact user retention and revenue.",
    date: "May 15, 2026",
    category: "Development",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
  },
];

export const footerLinks = {
  company: [
    { label: "About Us", href: "#about" },
    { label: "Our Team", href: "#team" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
  ],
  support: [
    { label: "Help Center", href: "#" },
    { label: "Documentation", href: "#" },
    { label: "Contact Us", href: "#contact" },
    { label: "FAQ", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
};

export const heroFeatures = [
  { icon: Zap, text: "Lightning Fast" },
  { icon: Layers, text: "40+ Components" },
  { icon: Shield, text: "Secure by Default" },
];
