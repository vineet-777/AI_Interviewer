/* eslint-disable @typescript-eslint/no-unused-vars */
import { useAuth } from "@/context/auth-context";
import {
  CircleStop,
  Keyboard,
  Loader,
  Mic,
  RefreshCw,
  Save,
  Send,
  Video,
  VideoOff,
  WebcamIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import useSpeechToText, { ResultType } from "react-hook-speech-to-text";
import { useParams } from "react-router-dom";
import WebCam from "react-webcam";
import { TooltipButton } from "./tooltip-button";
import { toast } from "sonner";
import { SaveModal } from "./save-modal";
import { answersApi } from "@/lib/api";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";

interface RecordAnswerProps {
  question: { question: string; answer: string };
  isWebCam: boolean;
  setIsWebCam: (value: boolean) => void;
}

interface AIResponse {
  ratings: number;
  feedback: string;
}

export const RecordAnswer = ({
  question,
  isWebCam,
  setIsWebCam,
}: RecordAnswerProps) => {
  const {
    interimResult,
    isRecording,
    results,
    startSpeechToText,
    stopSpeechToText,
  } = useSpeechToText({
    continuous: true,
    useLegacyResults: false,
  });

  const [userAnswer, setUserAnswer] = useState("");
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [aiResult, setAiResult] = useState<AIResponse | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [inputMode, setInputMode] = useState<"voice" | "text">("voice");
  const [textInput, setTextInput] = useState("");

  const { userId } = useAuth();
  const { interviewId } = useParams();

  const recordUserAnswer = async () => {
    if (isRecording) {
      stopSpeechToText();

      if (userAnswer?.length < 30) {
        toast.error("Error", {
          description: "Your answer should be more than 30 characters",
        });

        return;
      }

      //   ai result
      const aiResult = await generateResult(
        question.question,
        question.answer,
        userAnswer
      );

      setAiResult(aiResult);
    } else {
      startSpeechToText();
    }
  };

  const submitTextAnswer = async () => {
    if (textInput.length < 30) {
      toast.error("Error", {
        description: "Your answer should be more than 30 characters",
      });
      return;
    }

    setUserAnswer(textInput);

    // Generate AI result for typed answer
    const aiResult = await generateResult(
      question.question,
      question.answer,
      textInput
    );

    setAiResult(aiResult);
  };

  const generateResult = async (
    qst: string,
    qstAns: string,
    userAns: string
  ): Promise<AIResponse> => {
    setIsAiGenerating(true);

    try {
      const result = await answersApi.evaluate(qst, qstAns, userAns);
      return result;
    } catch (error) {
      console.log(error);
      toast("Error", {
        description: "An error occurred while generating feedback.",
      });
      return { ratings: 0, feedback: "Unable to generate feedback" };
    } finally {
      setIsAiGenerating(false);
    }
  };

  const recordNewAnswer = () => {
    setUserAnswer("");
    setTextInput("");
    setAiResult(null);
    if (inputMode === "voice") {
      stopSpeechToText();
      startSpeechToText();
    }
  };

  const saveUserAnswer = async () => {
    setLoading(true);

    if (!aiResult) {
      return;
    }

    const answerToSave = inputMode === "text" ? textInput : userAnswer;

    try {
      await answersApi.save({
        mockIdRef: interviewId!,
        question: question.question,
        correct_ans: question.answer,
        user_ans: answerToSave,
        feedback: aiResult.feedback,
        rating: aiResult.ratings,
      });

      toast("Saved", { description: "Your answer has been saved.." });
      setUserAnswer("");
      setTextInput("");
      setAiResult(null);
      stopSpeechToText();
    } catch (error: any) {
      if (error.message === "You have already answered this question") {
        toast.info("Already Answered", {
          description: "You have already answered this question",
        });
      } else {
        toast("Error", {
          description: "An error occurred while saving.",
        });
        console.log(error);
      }
    } finally {
      setLoading(false);
      setOpen(!open);
    }
  };

  useEffect(() => {
    const combineTranscripts = results
      .filter((result): result is ResultType => typeof result !== "string")
      .map((result) => result.transcript)
      .join(" ");

    setUserAnswer(combineTranscripts);
  }, [results]);

  // Reset when switching modes
  useEffect(() => {
    setUserAnswer("");
    setTextInput("");
    setAiResult(null);
    if (isRecording) {
      stopSpeechToText();
    }
  }, [inputMode]);

  return (
    <div className="w-full flex flex-col items-center gap-6 mt-4">
      {/* save modal */}
      <SaveModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onConfirm={saveUserAnswer}
        loading={loading}
      />

      {/* Input Mode Toggle */}
      <div className="flex gap-2 p-1 rounded-lg glass-card">
        <button
          onClick={() => setInputMode("voice")}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${inputMode === "voice"
              ? "bg-emerald-500 text-black"
              : "text-muted-foreground hover:text-white"
            }`}
        >
          <Mic className="w-4 h-4" />
          Voice
        </button>
        <button
          onClick={() => setInputMode("text")}
          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${inputMode === "text"
              ? "bg-emerald-500 text-black"
              : "text-muted-foreground hover:text-white"
            }`}
        >
          <Keyboard className="w-4 h-4" />
          Type
        </button>
      </div>

      {/* Webcam Section */}
      <div className="w-full h-[300px] md:w-80 flex flex-col items-center justify-center glass-card p-4">
        {isWebCam ? (
          <WebCam
            onUserMedia={() => setIsWebCam(true)}
            onUserMediaError={() => setIsWebCam(false)}
            className="w-full h-full object-cover rounded-lg"
          />
        ) : (
          <WebcamIcon className="w-20 h-20 text-muted-foreground" />
        )}
      </div>

      {/* Voice Mode Controls */}
      {inputMode === "voice" && (
        <div className="flex items-center justify-center gap-3">
          <TooltipButton
            content={isWebCam ? "Turn Off Camera" : "Turn On Camera"}
            icon={
              isWebCam ? (
                <VideoOff className="w-5 h-5" />
              ) : (
                <Video className="w-5 h-5" />
              )
            }
            onClick={() => setIsWebCam(!isWebCam)}
            buttonClassName="hover:text-emerald-400 hover:bg-emerald-500/10"
          />

          <TooltipButton
            content={isRecording ? "Stop Recording" : "Start Recording"}
            icon={
              isRecording ? (
                <CircleStop className="w-5 h-5 text-red-400" />
              ) : (
                <Mic className="w-5 h-5" />
              )
            }
            onClick={recordUserAnswer}
            buttonClassName={isRecording ? "bg-red-500/20 hover:bg-red-500/30" : "hover:text-emerald-400 hover:bg-emerald-500/10"}
          />

          <TooltipButton
            content="Record Again"
            icon={<RefreshCw className="w-5 h-5" />}
            onClick={recordNewAnswer}
            buttonClassName="hover:text-emerald-400 hover:bg-emerald-500/10"
          />

          <TooltipButton
            content="Save Result"
            icon={
              isAiGenerating ? (
                <Loader className="w-5 h-5 animate-spin" />
              ) : (
                <Save className="w-5 h-5" />
              )
            }
            onClick={() => setOpen(!open)}
            disbaled={!aiResult}
            buttonClassName="hover:text-emerald-400 hover:bg-emerald-500/10"
          />
        </div>
      )}

      {/* Text Mode Input */}
      {inputMode === "text" && (
        <div className="w-full space-y-4">
          <div className="flex gap-2">
            <TooltipButton
              content={isWebCam ? "Turn Off Camera" : "Turn On Camera"}
              icon={
                isWebCam ? (
                  <VideoOff className="w-5 h-5" />
                ) : (
                  <Video className="w-5 h-5" />
                )
              }
              onClick={() => setIsWebCam(!isWebCam)}
              buttonClassName="hover:text-emerald-400 hover:bg-emerald-500/10"
            />
          </div>

          <Textarea
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder="Type your answer here... (minimum 30 characters)"
            className="min-h-[150px] bg-white/5 border-white/10 focus:border-emerald-500 text-white placeholder:text-muted-foreground"
          />

          <div className="flex gap-3 justify-end">
            <Button
              variant="outline"
              onClick={recordNewAnswer}
              className="border-white/20 hover:bg-white/10"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Clear
            </Button>

            <Button
              onClick={submitTextAnswer}
              disabled={isAiGenerating || textInput.length < 30}
              className="bg-emerald-500 hover:bg-emerald-400 text-black font-medium"
            >
              {isAiGenerating ? (
                <Loader className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Send className="w-4 h-4 mr-2" />
              )}
              Submit Answer
            </Button>

            {aiResult && (
              <Button
                onClick={() => setOpen(!open)}
                className="bg-emerald-500 hover:bg-emerald-400 text-black font-medium"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Result
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Answer Display */}
      <div className="w-full p-4 glass-card">
        <h2 className="text-lg font-semibold text-white mb-2">Your Answer:</h2>

        <p className="text-sm text-muted-foreground whitespace-normal min-h-[60px]">
          {inputMode === "text"
            ? (textInput || "Start typing your answer above...")
            : (userAnswer || "Start recording to see your answer here")
          }
        </p>

        {inputMode === "voice" && interimResult && (
          <p className="text-sm text-emerald-400/70 mt-2">
            <strong>Speaking: </strong>
            {interimResult}
          </p>
        )}

        {/* AI Feedback Display */}
        {aiResult && (
          <div className="mt-4 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-sm font-medium text-white">AI Rating:</span>
              <span className={`text-lg font-bold ${aiResult.ratings >= 7 ? 'text-emerald-400' :
                  aiResult.ratings >= 4 ? 'text-yellow-400' : 'text-red-400'
                }`}>
                {aiResult.ratings}/10
              </span>
            </div>
            <p className="text-sm text-muted-foreground">{aiResult.feedback}</p>
          </div>
        )}
      </div>
    </div>
  );
};
