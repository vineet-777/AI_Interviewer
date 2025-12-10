import { Sparkles, Target, TrendingUp, ChevronRight } from "lucide-react";
import Marquee from "react-fast-marquee";

import { Container } from "@/components/container";
import { Button } from "@/components/ui/button";
import { MarqueImg } from "@/components/marquee-img";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="flex-col w-full pb-24 bg-hero-pattern min-h-screen">
      {/* Hero Section */}
      <Container>
        <div className="pt-16 pb-12 md:pt-24 md:pb-20">
          {/* Badge */}
          <div className="flex justify-center md:justify-start mb-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm text-emerald-400">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Interview Practice</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-center md:text-left animate-slide-up">
            <span className="text-gradient-hero">Master Your</span>
            <br />
            <span className="text-white">Interview Skills</span>
            <br />
            <span className="text-muted-foreground">with AI Superpower</span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl text-center md:text-left animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Boost your interview skills and increase your success rate with
            AI-driven insights. Practice with intelligent feedback and land your dream job.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10 justify-center md:justify-start animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <Link to="/signin">
              <Button size="lg" className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-black font-semibold glow hover:glow-lg transition-all duration-300">
                Get Started Free
                <ChevronRight className="ml-1 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/generate">
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-emerald-500/50 hover:bg-emerald-500/10 hover:border-emerald-400">
                <Sparkles className="mr-2 w-5 h-5 text-emerald-400" />
                Try AI Interview
              </Button>
            </Link>
          </div>
        </div>



        {/* Hero Image / Card */}
        <div className="mt-8 rounded-2xl overflow-hidden glass-card p-1 animate-fade-in glow" style={{ animationDelay: '0.8s' }}>
          <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-emerald-500/20 to-teal-500/10 h-[300px] md:h-[420px]">
            <img
              src="/assets/img/hero.jpg"
              alt="AI Interview Practice"
              className="w-full h-full object-cover opacity-80"
            />

            {/* Overlay Content */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />

            {/* Floating Badge */}
            <div className="absolute top-4 left-4 px-4 py-2 rounded-lg glass text-sm font-medium text-emerald-400">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                Interview Copilot©
              </span>
            </div>

            {/* Feature Card */}
            <div className="hidden md:block absolute w-80 bottom-6 right-6 p-5 rounded-xl glass">
              <h3 className="text-white font-semibold text-lg">AI-Powered Feedback</h3>
              <p className="text-sm text-muted-foreground mt-2">
                Get instant, personalized feedback on your answers. Improve with every practice session.
              </p>
              <Link to="/generate">
                <Button className="mt-4 bg-emerald-500 hover:bg-emerald-400 text-black font-medium">
                  Start Practicing <Sparkles className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Container>

      {/* Marquee Section */}
      <div className="w-full my-16 opacity-60">
        <Marquee pauseOnHover gradient={false} speed={40}>
          <MarqueImg img="/assets/img/logo/firebase.png" />
          <MarqueImg img="/assets/img/logo/meet.png" />
          <MarqueImg img="/assets/img/logo/zoom.png" />
          <MarqueImg img="/assets/img/logo/firebase.png" />
          <MarqueImg img="/assets/img/logo/microsoft.png" />
          <MarqueImg img="/assets/img/logo/meet.png" />
          <MarqueImg img="/assets/img/logo/tailwindcss.png" />
          <MarqueImg img="/assets/img/logo/microsoft.png" />
        </Marquee>
      </div>

      {/* Feature Section */}
      <Container className="py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Unleash Your <span className="text-gradient">Potential</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Transform the way you prepare with personalized AI insights and targeted interview practice.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            icon={<Target className="w-8 h-8 text-emerald-400" />}
            title="Tailored Questions"
            description="AI generates questions specific to your role, experience level, and tech stack."
          />
          <FeatureCard
            icon={<Sparkles className="w-8 h-8 text-emerald-400" />}
            title="Instant Feedback"
            description="Get detailed analysis and improvement suggestions for every answer."
          />
          <FeatureCard
            icon={<TrendingUp className="w-8 h-8 text-emerald-400" />}
            title="Track Progress"
            description="Monitor your improvement over time with performance analytics."
          />
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <Link to="/generate">
            <Button size="lg" className="bg-emerald-500 hover:bg-emerald-400 text-black font-semibold glow hover:glow-lg transition-all duration-300">
              Start Your Free Practice
              <Sparkles className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
};



// Feature Card Component  
const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
  <div className="p-6 rounded-xl glass-card hover:glow-sm transition-all duration-300 group">
    <div className="mb-4 p-3 rounded-lg bg-emerald-500/10 w-fit group-hover:bg-emerald-500/20 transition-colors">
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
    <p className="text-muted-foreground text-sm">{description}</p>
  </div>
);

export default HomePage;
