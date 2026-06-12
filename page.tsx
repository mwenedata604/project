import { LoginForm } from "@/components/auth/login-form"
import { Badge } from "@/components/ui/badge"
import { 
  GraduationCap, 
  Users, 
  FileText, 
  Calendar,
  Brain,
  Shield,
  Clock,
  MessageSquare
} from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "AI-Powered Matching",
    description: "Intelligent supervisor allocation based on expertise and research interests"
  },
  {
    icon: FileText,
    title: "Topic Management",
    description: "Submit, review, and detect duplicate topics automatically"
  },
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description: "Automated defense scheduling with deadline predictions"
  },
  {
    icon: Shield,
    title: "Plagiarism Detection",
    description: "AI-driven plagiarism risk identification for all submissions"
  },
  {
    icon: Clock,
    title: "Progress Tracking",
    description: "Real-time milestone tracking with completion predictions"
  },
  {
    icon: MessageSquare,
    title: "AI Assistant",
    description: "24/7 Q&A chatbot for project guidance and support"
  }
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex size-10 items-center justify-center rounded-lg bg-primary">
              <GraduationCap className="size-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">ProjectHub</span>
          </div>
          <nav className="hidden items-center gap-6 md:flex">
            <a href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Features
            </a>
            <a href="#about" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              About
            </a>
            <a href="/auth/sign-up" className="text-sm font-medium text-primary hover:underline">
              Sign Up
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <section className="relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
            <div className="absolute left-1/2 top-0 -z-10 size-[600px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
          </div>

          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Left Content */}
              <div className="flex flex-col gap-6">
                <Badge variant="secondary" className="w-fit">
                  AI-Powered Academic Platform
                </Badge>
                <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  University Final Project{" "}
                  <span className="text-primary">Coordination System</span>
                </h1>
                <p className="max-w-xl text-pretty text-lg text-muted-foreground">
                  Streamline your academic journey with AI-powered supervisor matching, 
                  automated scheduling, plagiarism detection, and real-time progress tracking. 
                  Designed for students, supervisors, and coordinators.
                </p>
                
                {/* Stats */}
                <div className="mt-4 flex flex-wrap gap-8">
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold text-primary">8+</span>
                    <span className="text-sm text-muted-foreground">AI Features</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold text-primary">5</span>
                    <span className="text-sm text-muted-foreground">User Roles</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold text-primary">100%</span>
                    <span className="text-sm text-muted-foreground">Transparency</span>
                  </div>
                </div>

                {/* User Roles */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-sm text-muted-foreground">For:</span>
                  <Badge variant="outline">Students</Badge>
                  <Badge variant="outline">Supervisors</Badge>
                  <Badge variant="outline">Coordinators</Badge>
                  <Badge variant="outline">Examiners</Badge>
                  <Badge variant="outline">Department Heads</Badge>
                </div>
              </div>

              {/* Right Content - Login Form */}
              <div className="flex justify-center lg:justify-end">
                <LoginForm />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="border-t border-border/40 bg-muted/30 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <Badge variant="secondary" className="mb-4">Features</Badge>
              <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl">
                Powered by Artificial Intelligence
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                Our platform leverages cutting-edge AI to enhance efficiency, transparency, 
                accountability, and communication throughout the project coordination process.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="group rounded-xl border border-border/50 bg-card p-6 shadow-sm transition-all hover:border-primary/20 hover:shadow-md"
                >
                  <div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <feature.icon className="size-6" />
                  </div>
                  <h3 className="mb-2 font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <Badge variant="secondary" className="mb-4">About the System</Badge>
                <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl">
                  Transforming Academic Project Management
                </h2>
                <p className="mt-4 text-muted-foreground">
                  The University Final Project Coordination System is designed to improve 
                  the efficiency and transparency of the academic project process. From topic 
                  submission to final defense, our AI-powered platform supports all stakeholders.
                </p>
                <ul className="mt-6 flex flex-col gap-3">
                  <li className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="flex size-6 items-center justify-center rounded-full bg-accent text-accent-foreground">
                      <Users className="size-3" />
                    </div>
                    Complete workflow management for all user roles
                  </li>
                  <li className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="flex size-6 items-center justify-center rounded-full bg-accent text-accent-foreground">
                      <Shield className="size-3" />
                    </div>
                    Full audit trail for accountability and transparency
                  </li>
                  <li className="flex items-center gap-3 text-sm text-muted-foreground">
                    <div className="flex size-6 items-center justify-center rounded-full bg-accent text-accent-foreground">
                      <Brain className="size-3" />
                    </div>
                    AI-driven insights and recommendations
                  </li>
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-primary/10 p-6">
                  <GraduationCap className="mb-3 size-8 text-primary" />
                  <h4 className="font-semibold text-foreground">Students</h4>
                  <p className="mt-1 text-sm text-muted-foreground">Submit topics, track progress, receive AI feedback</p>
                </div>
                <div className="rounded-xl bg-accent/10 p-6">
                  <Users className="mb-3 size-8 text-accent" />
                  <h4 className="font-semibold text-foreground">Supervisors</h4>
                  <p className="mt-1 text-sm text-muted-foreground">Review proposals, guide students, evaluate progress</p>
                </div>
                <div className="rounded-xl bg-accent/10 p-6">
                  <Calendar className="mb-3 size-8 text-accent" />
                  <h4 className="font-semibold text-foreground">Coordinators</h4>
                  <p className="mt-1 text-sm text-muted-foreground">Schedule defenses, manage workflows, oversee system</p>
                </div>
                <div className="rounded-xl bg-primary/10 p-6">
                  <FileText className="mb-3 size-8 text-primary" />
                  <h4 className="font-semibold text-foreground">Examiners</h4>
                  <p className="mt-1 text-sm text-muted-foreground">Evaluate projects, provide grades and feedback</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-muted/30 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
                <GraduationCap className="size-4 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground">ProjectHub</span>
            </div>
            <p className="text-sm text-muted-foreground">
              University Final Project Coordination System
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
