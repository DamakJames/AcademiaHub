import { useState, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { useTest, useSubmitTest } from "@/hooks/use-tests";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Clock, AlertCircle, CheckCircle2 } from "lucide-react";

export default function TestTaker() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { data, isLoading } = useTest(Number(id));
  const submitTest = useSubmitTest(Number(id));
  
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [scoreData, setScoreData] = useState<{score: number, total: number} | null>(null);

  // Simple timer logic could go here
  
  if (isLoading) return <div className="h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" /></div>;

  const test = data?.test;
  const questions = data?.questions;

  const handleStart = () => setStarted(true);

  const handleSubmit = async () => {
    try {
      const result = await submitTest.mutateAsync(answers);
      setScoreData(result);
      setSubmitted(true);
    } catch (e) {
      console.error(e);
    }
  };

  if (!test) return <div>Test not found</div>;

  return (
    <div className="min-h-screen bg-muted/20">
      {/* Intro Modal */}
      <Dialog open={!started} onOpenChange={() => setLocation('/tests')}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{test.title}</DialogTitle>
            <DialogDescription>
              This practice test consists of {questions?.length} questions.
              You have {test.durationMinutes} minutes to complete it.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" /> Duration: {test.durationMinutes} mins
            </div>
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4" /> Once started, you cannot pause the timer.
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setLocation('/tests')}>Cancel</Button>
            <Button onClick={handleStart}>Start Test</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Results Modal */}
      <Dialog open={submitted} onOpenChange={() => setLocation('/tests')}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-2xl">Test Complete!</DialogTitle>
          </DialogHeader>
          <div className="py-8 flex flex-col items-center justify-center text-center">
            <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
            <p className="text-muted-foreground mb-2">You scored</p>
            <div className="text-5xl font-bold text-foreground">
              {Math.round(((scoreData?.score || 0) / (scoreData?.total || 1)) * 100)}%
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              {scoreData?.score} out of {scoreData?.total} questions correct
            </p>
          </div>
          <DialogFooter className="sm:justify-center">
            <Button onClick={() => setLocation('/tests')} className="w-full sm:w-auto">
              Return to Tests
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Test Interface */}
      {started && !submitted && (
        <div className="max-w-3xl mx-auto p-4 sm:p-8">
          <div className="bg-card border border-border rounded-xl shadow-lg p-6 sm:p-8">
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-border">
              <h1 className="text-xl font-bold">{test.title}</h1>
              <div className="flex items-center gap-2 text-red-500 font-mono font-medium bg-red-50 px-3 py-1 rounded-md">
                <Clock className="w-4 h-4" />
                <span>{test.durationMinutes}:00</span> 
                {/* Mock timer - in real app would decrement */}
              </div>
            </div>

            <div className="space-y-12">
              {questions?.map((q, idx) => (
                <div key={q.id} className="space-y-4">
                  <div className="flex gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-sm">
                      {idx + 1}
                    </span>
                    <p className="text-lg font-medium pt-1">{q.questionText}</p>
                  </div>
                  
                  <div className="pl-12">
                    <RadioGroup 
                      onValueChange={(val) => setAnswers(prev => ({...prev, [q.id]: parseInt(val)}))}
                      value={answers[q.id]?.toString()}
                    >
                      {q.options.map((option: string, optIdx: number) => (
                        <div key={optIdx} className="flex items-center space-x-3 mb-3">
                          <RadioGroupItem value={optIdx.toString()} id={`q${q.id}-opt${optIdx}`} />
                          <Label htmlFor={`q${q.id}-opt${optIdx}`} className="font-normal cursor-pointer text-base">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-border flex justify-end">
              <Button 
                size="lg" 
                onClick={handleSubmit} 
                disabled={submitTest.isPending}
                className="w-full sm:w-auto"
              >
                {submitTest.isPending ? "Submitting..." : "Submit Test"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
