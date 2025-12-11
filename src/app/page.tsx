import { Button } from "@/components/ui/button";
import { BookOpen, Target, TrendingUp, Award } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      <div className="container mx-auto px-4 pt-24 pb-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <BookOpen className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary">
              Your Quran Journey Starts Here
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
            Build Your Daily <span className="text-primary">Quran Reading</span>{" "}
            Habit
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-3xl mx-auto">
            Start your journey to connect with the Quran every day. Track your
            progress, set goals, and strengthen your relationship with Allah's
            words.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="h-14 px-8 text-base bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all"
            >
              <Link href="/auth/register">Get Started Free</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 text-base border-2 border-border hover:bg-muted/50 transition-all"
              asChild
            >
              <Link href="/auth/login">Sign In</Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything You Need to Stay Consistent
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to help you build and maintain your daily
            Quran reading habit
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="group relative overflow-hidden border-border bg-card hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-out rounded-xl p-6 border">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4 border border-primary/20 group-hover:scale-110 transition-transform">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">
                Daily Goals
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Set personalized daily reading goals and track your progress
                over time
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden border-border bg-card hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-out rounded-xl p-6 border">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4 border border-primary/20 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">
                Progress Tracking
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Monitor your reading streak and visualize your journey with
                beautiful insights
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden border-border bg-card hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-out rounded-xl p-6 border">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4 border border-primary/20 group-hover:scale-110 transition-transform">
                <BookOpen className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">
                Reading Plans
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Create custom reading plans to complete the Quran at your own
                pace
              </p>
            </div>
          </div>

          <div className="group relative overflow-hidden border-border bg-card hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-out rounded-xl p-6 border">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4 border border-primary/20 group-hover:scale-110 transition-transform">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">
                Achievements
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Earn achievements and celebrate milestones on your spiritual
                journey
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-primary/80 rounded-3xl p-12 md:p-16 text-center shadow-2xl border border-primary/20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-foreground/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-foreground/5 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Start Your Journey Today
            </h2>
            <p className="text-primary-foreground/90 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Join thousands of Muslims who have transformed their relationship
              with the Quran through consistent daily reading.
            </p>
            <Button
              asChild
              size="lg"
              className="h-14 px-10 text-base bg-background text-primary hover:bg-background/90 shadow-xl hover:shadow-2xl transition-all"
            >
              <Link href="/auth/register">Create Free Account</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
