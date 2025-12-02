"use client"
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation"
import {
  ArrowRight,
  CheckCircle2,
  Target,
  Users,
  TrendingUp,
  Award,
  Calendar,
  MessageSquare,
  Star,
  Menu,
  Linkedin,
  Twitter,
  Instagram,
  Mail,
} from "lucide-react";
import heroImage from "@/public/hero-coaching.jpg";
import Image from "next/image";

const Hero = () => {
  const router = useRouter();
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur-lg">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600" />
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                CoachPro
              </span>
            </div>

            <nav className="hidden md:flex items-center gap-8">
              <a
                href="#features"
                className="text-sm font-medium text-gray-900 dark:text-white hover:text-green-600 transition-colors"
              >
                Features
              </a>
              <a
                href="#about"
                className="text-sm font-medium text-gray-900 dark:text-white hover:text-green-600 transition-colors"
              >
                About
              </a>
              <a
                href="#testimonials"
                className="text-sm font-medium text-gray-900 dark:text-white hover:text-green-600 transition-colors"
              >
                Testimonials
              </a>
              <a
                href="#pricing"
                className="text-sm font-medium text-gray-900 dark:text-white hover:text-green-600 transition-colors"
              >
                Pricing
              </a>
            </nav>

            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                className="hidden md:inline-flex"
                onClick={() => router.push("/signin")}
              >
                Sign In
              </Button>
              <Button onClick={() => router.push("/signup")}>
                Get Started
              </Button>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-950">
          <div className="container mx-auto px-4 py-20 lg:py-32">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
              <div className="space-y-8 animate-fade-in">
                <div className="inline-block">
                  <span className="inline-flex items-center gap-2 rounded-full bg-green-100 dark:bg-green-900/20 px-4 py-2 text-sm font-medium text-green-700 dark:text-green-400">
                    <CheckCircle2 className="h-4 w-4" />
                    Trusted by 1000+ professionals
                  </span>
                </div>

                <h1 className="text-5xl font-bold tracking-tight text-gray-900 dark:text-white lg:text-6xl xl:text-7xl">
                  Transform Your Career{" "}
                  <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
                    With Expert Coaching
                  </span>
                </h1>

                <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                  Unlock your full potential with personalized coaching designed
                  to accelerate your growth, enhance your skills, and achieve
                  your professional goals.
                </p>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <Button variant="hero" size="lg" className="group">
                    Start Your Journey
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <Button variant="outline" size="lg">
                    Watch Demo
                  </Button>
                </div>

                <div className="flex items-center gap-8 pt-4">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {[
                        "https://randomuser.me/api/portraits/men/32.jpg",
                        "https://randomuser.me/api/portraits/women/44.jpg",
                        "https://randomuser.me/api/portraits/men/53.jpg",
                        "https://randomuser.me/api/portraits/women/68.jpg",
                      ].map((src, i) => (
                        <img
                          key={i}
                          src={src}
                          alt="User avatar"
                          className="h-10 w-10 rounded-full border-2 border-white object-cover bg-green-200"
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      2,000+ active users
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative animate-fade-in lg:animate-delay-200">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-green-500 to-emerald-600 opacity-20 blur-3xl" />
                <Image
                  src={heroImage}
                  alt="Professional coaching session"
                  className="relative rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-800 to-transparent" />
        </section>

        {/* Features Section */}
        <section className="py-20 lg:py-32 bg-white dark:bg-gray-950">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center mb-16 space-y-4">
              <h2 className="text-4xl font-bold tracking-tight lg:text-5xl text-gray-900 dark:text-white">
                Everything You Need to{" "}
                <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
                  Succeed
                </span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Comprehensive coaching solutions designed for your professional
                development
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: Target,
                  title: "Personalized Goals",
                  description:
                    "Set and track meaningful goals with your dedicated coach to achieve sustainable growth.",
                },
                {
                  icon: Users,
                  title: "Expert Coaches",
                  description:
                    "Work with certified professionals who understand your industry and challenges.",
                },
                {
                  icon: TrendingUp,
                  title: "Track Progress",
                  description:
                    "Measure your development with data-driven insights and actionable feedback.",
                },
                {
                  icon: Award,
                  title: "Proven Results",
                  description:
                    "Join thousands who have transformed their careers and achieved their aspirations.",
                },
                {
                  icon: Calendar,
                  title: "Flexible Scheduling",
                  description:
                    "Book sessions that fit your schedule with our easy-to-use platform.",
                },
                {
                  icon: MessageSquare,
                  title: "Ongoing Support",
                  description:
                    "Access continuous guidance and resources between coaching sessions.",
                },
              ].map((feature, index) => (
                <Card
                  key={index}
                  className="group p-8 hover:shadow-lg transition-all duration-300 border-gray-200 dark:border-gray-800 hover:border-green-500/50 bg-white dark:bg-gray-900 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white transition-transform group-hover:scale-110">
                    <feature.icon className="h-7 w-7" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 lg:py-32 bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-950">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl text-center mb-16 space-y-4">
              <h2 className="text-4xl font-bold tracking-tight lg:text-5xl text-gray-900 dark:text-white">
                Trusted by{" "}
                <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
                  Professionals
                </span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                See what our clients have to say about their transformation
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  name: "Sarah Johnson",
                  role: "Marketing Director",
                  company: "Tech Solutions Inc",
                  content:
                    "The coaching I received completely transformed how I approach leadership. My team's performance has improved dramatically.",
                  rating: 5,
                  avatar: "https://randomuser.me/api/portraits/women/44.jpg",
                },
                {
                  name: "Michael Chen",
                  role: "Software Engineer",
                  company: "Innovation Labs",
                  content:
                    "My coach helped me navigate a career transition seamlessly. The personalized guidance was invaluable.",
                  rating: 5,
                  avatar: "https://randomuser.me/api/portraits/men/53.jpg",
                },
                {
                  name: "Emily Rodriguez",
                  role: "Product Manager",
                  company: "Growth Ventures",
                  content:
                    "I've achieved goals I didn't think were possible. The accountability and support made all the difference.",
                  rating: 5,
                  avatar: "https://randomuser.me/api/portraits/women/68.jpg",
                },
              ].map((testimonial, index) => (
                <Card
                  key={index}
                  className="p-8 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="mb-4 flex gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-green-500 text-green-500"
                      />
                    ))}
                  </div>
                  <p className="mb-6 text-gray-900 dark:text-white leading-relaxed">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                  <div className="flex items-center gap-4">
                    {/* Avatar Image */}
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="h-12 w-12 rounded-full object-cover border-2 border-white bg-green-200"
                    />
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {testimonial.role} at {testimonial.company}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-32 bg-white dark:bg-gray-950">
          <div className="container mx-auto px-4">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-green-500 to-emerald-600 p-12 lg:p-20 shadow-lg">
              <div className="absolute inset-0 bg-grid-white/10" />

              <div className="relative mx-auto max-w-3xl text-center space-y-8">
                <h2 className="text-4xl font-bold tracking-tight lg:text-5xl text-white">
                  Ready to Transform Your Career?
                </h2>

                <p className="text-xl text-white/90 leading-relaxed">
                  Join thousands of professionals who are achieving their goals
                  with personalized coaching. Start your journey today with a
                  free consultation.
                </p>

                <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-white text-green-600 hover:bg-white/90 border-white hover:scale-105 transition-transform"
                  >
                    Get Started Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button
                    size="lg"
                    variant="ghost"
                    className="text-white hover:bg-white/10 border-2 border-white/20 hover:border-white/40"
                  >
                    Schedule a Call
                  </Button>
                </div>

                <p className="text-sm text-white/80">
                  No credit card required · Free 30-minute consultation
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
        <div className="container mx-auto px-4 py-12 lg:py-16">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600" />
                <span className="text-xl font-bold text-gray-900 dark:text-white">
                  CoachPro
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Empowering professionals to reach their full potential through
                expert coaching.
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
                >
                  <Twitter className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
                >
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="mb-4 font-semibold text-gray-900 dark:text-white">
                Product
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
                  >
                    Case Studies
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
                  >
                    Reviews
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-semibold text-gray-900 dark:text-white">
                Company
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-semibold text-gray-900 dark:text-white">
                Legal
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
                  >
                    Privacy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
                  >
                    Terms
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
                  >
                    Security
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
                  >
                    Cookies
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-gray-200 dark:border-gray-800 pt-8 text-center text-sm text-gray-600 dark:text-gray-400">
            <p>© 2024 CoachPro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Hero;
