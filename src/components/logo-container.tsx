import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

export const LogoContainer = () => {
  return (
    <Link to="/" className="flex items-center gap-2">
      <div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center">
        <Sparkles className="w-5 h-5 text-emerald-400" />
      </div>
      <span className="text-lg font-bold text-gradient hidden sm:block">InterviewAI</span>
    </Link>
  );
};
