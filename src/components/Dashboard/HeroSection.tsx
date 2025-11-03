import { Globe, Route, TrendingUp } from "lucide-react";

interface HeroSectionProps {
  userName?: string;
}

export const HeroSection = ({ userName = "Chaithanya" }: HeroSectionProps) => {
  return (
    <div className="hero-gradient rounded-2xl p-8 text-white relative overflow-hidden mb-8">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-4 right-8 transform rotate-12">
          <Globe className="w-16 h-16" />
        </div>
        <div className="absolute top-12 right-24 transform -rotate-12">
          <Route className="w-12 h-12" />
        </div>
        <div className="absolute bottom-8 right-12 transform rotate-45">
          <TrendingUp className="w-14 h-14" />
        </div>
        {/* Dotted connection lines */}
        <div className="absolute top-8 right-16 w-32 h-px border-t-2 border-dotted border-white/30 transform rotate-45"></div>
        <div className="absolute top-16 right-20 w-24 h-px border-t-2 border-dotted border-white/30 transform -rotate-12"></div>
      </div>

      <div className="relative z-10">
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, {userName}
        </h1>
        <p className="text-white/80 text-lg">
          Smart way to manage Cost and Resources in Cloud/On-premise
        </p>
      </div>
    </div>
  );
};