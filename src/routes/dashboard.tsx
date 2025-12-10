import { Headings } from "@/components/headings";
import { InterviewPin } from "@/components/pin";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Interview } from "@/types";
import { useAuth } from "@/context/auth-context";
import { interviewsApi } from "@/lib/api";
import { Plus, Sparkles, FolderOpen } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

export const Dashboard = () => {
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [loading, setLoading] = useState(false);
  const { userId } = useAuth();

  useEffect(() => {
    const fetchInterviews = async () => {
      if (!userId) return;

      setLoading(true);
      try {
        const data = await interviewsApi.getAll();
        setInterviews(data);
      } catch (error) {
        console.log("Error on fetching : ", error);
        toast.error("Error..", {
          description: "Something went wrong.. Try again later..",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchInterviews();
  }, [userId]);

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex w-full items-center justify-between">
        <Headings
          title="Dashboard"
          description="Create and start your AI Mock interview"
        />
        <Link to={"/generate/create"}>
          <Button className="bg-emerald-500 hover:bg-emerald-400 text-black font-medium">
            <Plus className="w-4 h-4 mr-1" /> New Interview
          </Button>
        </Link>
      </div>

      <Separator className="my-8 bg-white/10" />

      {/* Content Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading ? (
          Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-40 rounded-xl bg-white/5" />
          ))
        ) : interviews.length > 0 ? (
          interviews.map((interview) => (
            <InterviewPin key={interview.id} interview={interview} />
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-20">
            {/* Empty State */}
            <div className="w-20 h-20 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6">
              <FolderOpen className="w-10 h-10 text-emerald-400" />
            </div>

            <h2 className="text-xl font-semibold text-white mb-2">
              No Interviews Yet
            </h2>

            <p className="text-muted-foreground text-center max-w-sm mb-6">
              Create your first AI-powered mock interview and start practicing for your dream job.
            </p>

            <Link to={"/generate/create"}>
              <Button className="bg-emerald-500 hover:bg-emerald-400 text-black font-medium glow hover:glow-lg transition-all">
                <Sparkles className="w-4 h-4 mr-2" />
                Create Your First Interview
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
