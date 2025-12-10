import { Interview } from "@/types";
import { useNavigate } from "react-router-dom";
import { Badge } from "./ui/badge";
import { cn } from "@/lib/utils";
import { TooltipButton } from "./tooltip-button";
import { Eye, Newspaper, Sparkles, Calendar, Briefcase } from "lucide-react";

interface InterviewPinProps {
  interview: Interview;
  onMockPage?: boolean;
}

export const InterviewPin = ({
  interview,
  onMockPage = false,
}: InterviewPinProps) => {
  const navigate = useNavigate();

  // Format date safely
  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("en-US", { dateStyle: "medium" });
    } catch {
      return "Date unavailable";
    }
  };

  return (
    <div className="glass-card p-5 hover:glow-sm transition-all duration-300 group cursor-pointer">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center group-hover:bg-emerald-500/30 transition-colors">
            <Briefcase className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h3 className="font-semibold text-white group-hover:text-emerald-400 transition-colors">
              {interview?.position}
            </h3>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {formatDate(interview?.createdAt)}
            </p>
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
        {interview?.description}
      </p>

      {/* Tech Stack */}
      <div className="flex items-center gap-2 flex-wrap mb-4">
        {interview?.techStack?.split(",").slice(0, 4).map((word, index) => (
          <Badge
            key={index}
            variant={"outline"}
            className="text-xs border-white/20 text-muted-foreground bg-white/5 hover:border-emerald-400/50 hover:text-emerald-400"
          >
            {word.trim()}
          </Badge>
        ))}
        {interview?.techStack?.split(",").length > 4 && (
          <span className="text-xs text-muted-foreground">
            +{interview.techStack.split(",").length - 4} more
          </span>
        )}
      </div>

      {/* Actions */}
      {!onMockPage && (
        <div className="flex items-center justify-end gap-1 pt-3 border-t border-white/10">
          <TooltipButton
            content="View Details"
            buttonVariant={"ghost"}
            onClick={() => {
              navigate(`/generate/${interview?.id}`, { replace: true });
            }}
            disbaled={false}
            buttonClassName="hover:text-emerald-400 hover:bg-emerald-500/10"
            icon={<Eye className="w-4 h-4" />}
            loading={false}
          />

          <TooltipButton
            content="View Feedback"
            buttonVariant={"ghost"}
            onClick={() => {
              navigate(`/generate/feedback/${interview?.id}`, {
                replace: true,
              });
            }}
            disbaled={false}
            buttonClassName="hover:text-yellow-400 hover:bg-yellow-500/10"
            icon={<Newspaper className="w-4 h-4" />}
            loading={false}
          />

          <TooltipButton
            content="Start Interview"
            buttonVariant={"ghost"}
            onClick={() => {
              navigate(`/generate/interview/${interview?.id}`, {
                replace: true,
              });
            }}
            disbaled={false}
            buttonClassName="hover:text-emerald-400 hover:bg-emerald-500/10"
            icon={<Sparkles className="w-4 h-4" />}
            loading={false}
          />
        </div>
      )}
    </div>
  );
};
