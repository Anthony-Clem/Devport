import { Badge } from "@/components/ui/badge";
import Header from "./_components/header";
import AuthDialog from "./_components/auth-dialog";

export default function LandingPage() {
  return (
    <main>
      {/* Hero Section */}
      <div className="min-h-screen flex flex-col container mx-auto px-3">
        <Header />
        <div className="flex flex-col items-center justify-center gap-y-8 flex-1 text-center px-4 py-20">
          <Badge className="text-sm">Developer-First Portfolio Builder</Badge>
          <h1 className="text-5xl sm:text-6xl max-w-4xl font-bold leading-tight">
            Create a polished developer portfolio in minutes
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Devport equips you with modern templates, structured project
            sections, and instant deployment so you can showcase your work
            without the busywork.
          </p>
          <AuthDialog size="lg">Create Your Portfolio</AuthDialog>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 max-w-4xl">
            <div className="p-6 rounded-lg border bg-card">
              <h3 className="font-semibold text-lg mb-2">Instant Setup</h3>
              <p className="text-sm text-muted-foreground">
                Auto-generated pages and sections based on your inputs.
              </p>
            </div>
            <div className="p-6 rounded-lg border bg-card">
              <h3 className="font-semibold text-lg mb-2">Developer-Friendly</h3>
              <p className="text-sm text-muted-foreground">
                Built for code-first creators with project linking and tech
                stacks.
              </p>
            </div>
            <div className="p-6 rounded-lg border bg-card">
              <h3 className="font-semibold text-lg mb-2">
                One-Click Deployment
              </h3>
              <p className="text-sm text-muted-foreground">
                Your portfolio goes live instantly with no configuration.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-24 px-4 container mx-auto px-3">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Everything you need to stand out
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Built specifically for developers who want to spend time coding,
              not designing websites
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-2xl">
                🎨
              </div>
              <h3 className="text-2xl font-semibold">Beautiful Templates</h3>
              <p className="text-muted-foreground">
                Choose from professionally designed templates that look great on
                any device. Each template is optimized for showcasing technical
                projects and skills.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-2xl">
                🔗
              </div>
              <h3 className="text-2xl font-semibold">GitHub Integration</h3>
              <p className="text-muted-foreground">
                Connect your GitHub account to automatically import projects,
                READMEs, and repository stats. Keep your portfolio in sync with
                your latest work.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-2xl">
                ⚡
              </div>
              <h3 className="text-2xl font-semibold">Lightning Fast</h3>
              <p className="text-muted-foreground">
                Built with performance in mind. Your portfolio loads instantly
                with optimized images, code syntax highlighting, and smooth
                animations.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-2xl">
                📊
              </div>
              <h3 className="text-2xl font-semibold">Analytics Dashboard</h3>
              <p className="text-muted-foreground">
                Track who&apos;s viewing your portfolio with built-in analytics.
                See which projects get the most attention and optimize your
                presentation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 px-4 bg-muted/90">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Get started in 3 simple steps
            </h2>
            <p className="text-lg text-muted-foreground">
              From sign-up to live portfolio in under 5 minutes
            </p>
          </div>
          <div className="space-y-12">
            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl shrink-0">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  Sign up and choose a template
                </h3>
                <p className="text-muted-foreground">
                  Create your account and select from our collection of
                  developer-focused templates. Each template is fully
                  customizable to match your personal brand.
                </p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl shrink-0">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  Add your projects and experience
                </h3>
                <p className="text-muted-foreground">
                  Import projects from GitHub or add them manually. Include
                  descriptions, tech stacks, live demos, and code repositories.
                  Add your work experience, education, and skills.
                </p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl shrink-0">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Deploy and share</h3>
                <p className="text-muted-foreground">
                  Hit deploy and your portfolio goes live instantly. Get a
                  custom domain or use our subdomain. Share your portfolio link
                  with employers and clients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-24 px-4 container mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Trusted by developers worldwide
            </h2>
            <p className="text-lg text-muted-foreground">
              Join thousands of developers who landed their dream jobs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-lg border bg-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/20"></div>
                <div>
                  <div className="font-semibold">Sarah Chen</div>
                  <div className="text-sm text-muted-foreground">
                    Full-Stack Developer
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground">
                &quot;I got 3 interview requests within a week of launching my
                portfolio. The templates made me look way more professional than
                I could&apos;ve done myself.&quot;
              </p>
            </div>
            <div className="p-6 rounded-lg border bg-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/20"></div>
                <div>
                  <div className="font-semibold">Marcus Rodriguez</div>
                  <div className="text-sm text-muted-foreground">
                    Frontend Engineer
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground">
                &quot;As someone who hates design work, this was perfect. I
                spent 20 minutes setting it up and now I have a portfolio
                I&apos;m actually proud to share.&quot;
              </p>
            </div>
            <div className="p-6 rounded-lg border bg-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/20"></div>
                <div>
                  <div className="font-semibold">Priya Patel</div>
                  <div className="text-sm text-muted-foreground">
                    Software Engineer
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground">
                &quot;The GitHub integration is a game-changer. My portfolio
                stays updated automatically as I push new projects. Saves me so
                much time.&quot;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Ready to build your developer portfolio?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of developers who are showcasing their work
            professionally. Get started for free, no credit card required.
          </p>
          <AuthDialog size="lg">Get Started Free</AuthDialog>
          <p className="text-sm text-muted-foreground mt-4">
            Free forever • No credit card required • Deploy in minutes
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 px-4 container mx-auto">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground">
            © 2024 Devport. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
