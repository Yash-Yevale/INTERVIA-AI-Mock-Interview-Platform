"use client";

import { useEffect, useState } from "react";

type Evaluation = {
  score: number;
  clarity: number;
  correctness: number;
  confidence: number;
  relevance: number;
  structure: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  improvedAnswer: string;
};

type Result = {
  question: string;
  answer: string;
  evaluation: Evaluation;
};

const TOTAL_QUESTIONS = 5;

export default function InterviewPage() {
  const [role, setRole] = useState("");
  const [difficulty, setDifficulty] = useState("");

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const [questionNumber, setQuestionNumber] = useState(1);

  const [evaluation, setEvaluation] =
    useState<Evaluation | null>(null);

  const [results, setResults] = useState<Result[]>([]);

  const [loading, setLoading] = useState(true);
  const [evaluating, setEvaluating] = useState(false);

  const [error, setError] = useState("");
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const selectedRole = params.get("role");
    const selectedDifficulty = params.get("difficulty");

    if (!selectedRole || !selectedDifficulty) {
      setError(
        "Your interview configuration is missing. Please start again."
      );
      setLoading(false);
      return;
    }

    setRole(selectedRole);
    setDifficulty(selectedDifficulty);

    generateQuestion(
      selectedRole,
      selectedDifficulty
    );
  }, []);

  const generateQuestion = async (
    selectedRole: string,
    selectedDifficulty: string
  ) => {
    try {
      setLoading(true);
      setError("");
      setEvaluation(null);
      setAnswer("");

      const response = await fetch(
        "/api/interview/question",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            role: selectedRole,
            difficulty: selectedDifficulty,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Failed to generate interview question."
        );
      }

      setQuestion(data.question);
    } catch (error) {
      console.error(error);

      setError(
        "We couldn't generate the next question. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (!answer.trim()) {
      setError("Please enter an answer before submitting.");
      return;
    }

    try {
      setEvaluating(true);
      setError("");

      const response = await fetch(
        "/api/interview/evaluate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            role,
            difficulty,
            question,
            answer,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
            "Failed to evaluate your answer."
        );
      }

      setEvaluation(data);

      const newResult: Result = {
        question,
        answer,
        evaluation: data,
      };

      setResults((previousResults) => [
        ...previousResults,
        newResult,
      ]);
    } catch (error) {
      console.error(error);

      setError(
        "We couldn't evaluate your answer. Please try again."
      );
    } finally {
      setEvaluating(false);
    }
  };

  const nextQuestion = async () => {
    if (questionNumber >= TOTAL_QUESTIONS) {
      setFinished(true);
      return;
    }

    const nextNumber = questionNumber + 1;

    setQuestionNumber(nextNumber);

    await generateQuestion(
      role,
      difficulty
    );
  };

  const restartInterview = () => {
    window.location.href = "/";
  };

  /*
   * IMPORTANT:
   * Progress is based on ANSWERED questions,
   * not the current question number.
   *
   * Q1 before answering = 0%
   * Q1 answered = 20%
   * Q2 answered = 40%
   * Q3 answered = 60%
   * Q4 answered = 80%
   * Q5 answered = 100%
   */
  const progress =
    (results.length / TOTAL_QUESTIONS) * 100;

  /*
   * FINAL SUMMARY
   */

  if (finished) {
    const overallScore = calculateAverage(
      results,
      "score"
    );

    const strengths = getUniqueItems(
      results.flatMap(
        (result) => result.evaluation.strengths
      )
    );

    const weaknesses = getUniqueItems(
      results.flatMap(
        (result) => result.evaluation.weaknesses
      )
    );

    const suggestions = getUniqueItems(
      results.flatMap(
        (result) => result.evaluation.suggestions
      )
    );

    return (
      <main className="min-h-screen bg-[#050505] text-white px-5 py-8 md:px-8">

        <div className="max-w-5xl mx-auto">

          {/* Header */}

          <header className="flex items-center justify-between mb-12">

            <button
              onClick={restartInterview}
              className="flex items-center gap-3 group"
            >

              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">

                <span className="font-bold">
                  I
                </span>

              </div>

              <span className="font-bold tracking-tight">
                INTERVIA
              </span>

            </button>

            <div className="text-sm text-gray-500">
              Interview complete
            </div>

          </header>

          {/* Summary intro */}

          <div className="text-center mb-10">

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-green-900/60 bg-green-500/5 text-green-400 text-xs font-medium mb-5">

              <span className="w-1.5 h-1.5 rounded-full bg-green-400" />

              SESSION COMPLETE

            </div>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Your interview results
            </h1>

            <p className="text-gray-500 mt-4">
              {role} · {difficulty} difficulty ·{" "}
              {results.length} questions
            </p>

          </div>

          {/* Overall score */}

          <div className="relative overflow-hidden rounded-3xl border border-gray-800 bg-gray-900/70 p-8 md:p-12 text-center mb-6">

            <div className="absolute top-[-150px] left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-blue-600/10 blur-[100px]" />

            <div className="relative">

              <p className="text-sm text-gray-500 uppercase tracking-widest">
                Overall Performance
              </p>

              <div className="mt-5">

                <span className="text-7xl md:text-8xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  {overallScore}
                </span>

                <span className="text-2xl text-gray-600 ml-2">
                  /10
                </span>

              </div>

              <p className="text-gray-500 mt-3">
                Based on your complete interview session
              </p>

            </div>

          </div>

          {/* Performance breakdown */}

          <div className="rounded-2xl border border-gray-800 bg-gray-900/50 p-7 md:p-8 mb-6">

            <div className="mb-7">

              <p className="text-blue-400 text-xs font-semibold uppercase tracking-widest">
                Performance
              </p>

              <h2 className="text-2xl font-semibold mt-2">
                Your skill breakdown
              </h2>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">

              <SummaryScore
                title="Clarity"
                score={calculateAverage(
                  results,
                  "clarity"
                )}
              />

              <SummaryScore
                title="Correctness"
                score={calculateAverage(
                  results,
                  "correctness"
                )}
              />

              <SummaryScore
                title="Confidence"
                score={calculateAverage(
                  results,
                  "confidence"
                )}
              />

              <SummaryScore
                title="Relevance"
                score={calculateAverage(
                  results,
                  "relevance"
                )}
              />

              <SummaryScore
                title="Structure"
                score={calculateAverage(
                  results,
                  "structure"
                )}
              />

            </div>

          </div>

          {/* Strengths + Weaknesses */}

          <div className="grid md:grid-cols-2 gap-6 mb-6">

            <InsightCard
              label="WHAT WENT WELL"
              title="Your strengths"
              items={strengths}
              type="positive"
            />

            <InsightCard
              label="FOCUS AREAS"
              title="Opportunities to improve"
              items={weaknesses}
              type="neutral"
            />

          </div>

          {/* Recommendations */}

          <div className="rounded-2xl border border-gray-800 bg-gray-900/50 p-7 md:p-8 mb-8">

            <p className="text-purple-400 text-xs font-semibold uppercase tracking-widest">
              Next steps
            </p>

            <h2 className="text-2xl font-semibold mt-2 mb-6">
              Recommendations
            </h2>

            <div className="space-y-3">

              {suggestions.length > 0 ? (
                suggestions
                  .slice(0, 5)
                  .map((suggestion, index) => (

                    <div
                      key={index}
                      className="flex gap-4 p-4 rounded-xl bg-gray-950/70 border border-gray-800"
                    >

                      <span className="text-blue-400 font-semibold">
                        0{index + 1}
                      </span>

                      <p className="text-gray-300 leading-relaxed">
                        {suggestion}
                      </p>

                    </div>

                  ))
              ) : (
                <p className="text-gray-500">
                  Continue practicing to improve your
                  interview performance.
                </p>
              )}

            </div>

          </div>

          {/* CTA */}

          <div className="flex flex-col sm:flex-row gap-3">

            <button
              onClick={restartInterview}
              className="flex-1 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 font-semibold transition shadow-lg shadow-blue-600/10"
            >
              Practice Again →
            </button>

            <button
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                })
              }
              className="sm:w-48 py-4 rounded-xl border border-gray-800 hover:border-gray-700 hover:bg-gray-900 font-medium text-gray-300 transition"
            >
              Review Results
            </button>

          </div>

          <p className="text-center text-xs text-gray-700 mt-8">
            INTERVIA · AI-powered Mock Interviews
          </p>

        </div>

      </main>
    );
  }

  /*
   * INTERVIEW SCREEN
   */

  return (
    <main className="min-h-screen bg-[#050505] text-white">

      {/* Ambient background */}

      <div className="fixed inset-0 pointer-events-none overflow-hidden">

        <div className="absolute top-[-250px] left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-blue-600/5 blur-[130px]" />

        <div className="absolute bottom-[-250px] right-[-100px] w-[500px] h-[500px] bg-purple-600/5 blur-[130px]" />

      </div>

      {/* Top navigation */}

      <header className="relative z-10 border-b border-gray-900">

        <div className="max-w-6xl mx-auto px-5 md:px-8 py-5 flex items-center justify-between">

          <button
            onClick={restartInterview}
            className="flex items-center gap-3"
          >

            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">

              <span className="font-bold">
                I
              </span>

            </div>

            <span className="font-bold tracking-tight">
              INTERVIA
            </span>

          </button>

          <div className="flex items-center gap-4">

            <div className="hidden sm:block text-right">

              <p className="text-sm font-medium">
                {role}
              </p>

              <p className="text-xs text-gray-600 mt-0.5">
                {difficulty} difficulty
              </p>

            </div>

            <div className="w-px h-8 bg-gray-800 hidden sm:block" />

            <div className="text-right">

              <p className="text-xs text-gray-600">
                QUESTION
              </p>

              <p className="font-semibold">

                {String(questionNumber).padStart(
                  2,
                  "0"
                )}

                <span className="text-gray-600">
                  {" "}
                  / {String(TOTAL_QUESTIONS).padStart(
                    2,
                    "0"
                  )}
                </span>

              </p>

            </div>

          </div>

        </div>

      </header>

      {/* Progress */}

      <div className="relative z-10 border-b border-gray-900">

        <div className="max-w-6xl mx-auto px-5 md:px-8">

          <div className="h-1 bg-gray-900">

            <div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-700"
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

        </div>

      </div>

      {/* Main */}

      <div className="relative z-10 max-w-5xl mx-auto px-5 md:px-8 py-10 md:py-16">

        {/* Session status */}

        <div className="flex items-center justify-between mb-8">

          <div className="flex items-center gap-2">

            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs">
              ✦
            </span>

            <span className="text-sm font-medium text-gray-400">
              AI Interviewer
            </span>

          </div>

          <span className="text-xs text-gray-600">
            {Math.round(progress)}% complete
          </span>

        </div>

        {/* Premium Question Panel */}

        <section className="relative overflow-hidden rounded-2xl border border-gray-800 bg-[#0a0d14]">

          {/* Top gradient */}

          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-blue-500/0 via-blue-500/70 to-purple-500/0" />

          {/* Ambient glow */}

          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-blue-600/5 blur-[100px] pointer-events-none" />

          <div className="relative p-7 md:p-10 lg:p-12">

            {loading ? (

              <div className="animate-pulse">

                <div className="flex items-center gap-3 mb-8">

                  <div className="h-8 w-8 rounded-lg bg-gray-800" />

                  <div className="h-4 w-28 rounded bg-gray-800" />

                </div>

                <div className="h-7 rounded bg-gray-800 w-full mb-4" />

                <div className="h-7 rounded bg-gray-800 w-10/12 mb-4" />

                <div className="h-7 rounded bg-gray-800 w-7/12" />

              </div>

            ) : (

              <>

                {/* New Question Header */}

                <div className="flex items-center justify-between mb-9">

                  <div className="flex items-center gap-4">

                    <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500/15 to-purple-500/10 border border-blue-500/20">

                      <span className="text-blue-400 font-semibold text-sm">
                        {String(questionNumber).padStart(
                          2,
                          "0"
                        )}
                      </span>

                    </div>

                    <div>

                      <div className="flex items-center gap-2">

                        <span className="text-xs uppercase tracking-[0.22em] text-gray-400 font-semibold">
                          Interview Question
                        </span>

                        <span className="w-1 h-1 rounded-full bg-gray-700" />

                        <span className="text-xs text-gray-600">
                          {difficulty}
                        </span>

                      </div>

                      <p className="text-xs text-gray-700 mt-1">
                        Question {questionNumber} of{" "}
                        {TOTAL_QUESTIONS}
                      </p>

                    </div>

                  </div>

                  {/* Answer progress indicator */}

                  <div className="hidden sm:flex items-center gap-2">

                    <span className="text-xs text-gray-600">
                      Progress
                    </span>

                    <div className="w-20 h-1.5 rounded-full bg-gray-800 overflow-hidden">

                      <div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-700"
                        style={{
                          width: `${progress}%`,
                        }}
                      />

                    </div>

                  </div>

                </div>

                {/* Question */}

                <h1 className="text-2xl md:text-4xl lg:text-[2.65rem] font-semibold leading-[1.25] tracking-tight text-gray-100 max-w-5xl text-left break-words">

                  {question}

                </h1>

                {/* Divider */}

                <div className="mt-9 h-px bg-gradient-to-r from-gray-800 via-gray-800/60 to-transparent" />

                {/* Interview guidance */}

                <div className="mt-6 flex items-start gap-3">

                  <span className="flex-shrink-0 mt-0.5 w-6 h-6 rounded-md bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 text-xs">
                    ✦
                  </span>

                  <p className="text-sm text-gray-500 leading-relaxed">
                    Take a moment to structure your response.
                    Explain your reasoning clearly, just as you
                    would in a real interview.
                  </p>

                </div>

              </>

            )}

          </div>

        </section>

        {/* Error */}

        {error && (

          <div className="mt-5 p-4 rounded-xl border border-red-900/60 bg-red-950/20 text-red-300 text-sm">
            {error}
          </div>

        )}

        {/* Answer */}

        {!loading && !evaluation && (

          <section className="mt-5 rounded-3xl border border-gray-800 bg-gray-900/40 p-5 md:p-7">

            <div className="flex items-center justify-between mb-4">

              <div>

                <label
                  htmlFor="answer"
                  className="font-semibold"
                >
                  Your response
                </label>

                <p className="text-xs text-gray-600 mt-1">
                  Answer as if you were speaking to a real interviewer.
                </p>

              </div>

              <span className="text-xs text-gray-700">
                {answer.length} characters
              </span>

            </div>

            <textarea
              id="answer"
              value={answer}
              onChange={(e) => {
                setAnswer(e.target.value);
                setError("");
              }}
              placeholder="Start typing your answer..."
              rows={9}
              disabled={evaluating}
              className="w-full bg-[#070707] border border-gray-800 hover:border-gray-700 focus:border-blue-500/70 rounded-2xl p-5 text-gray-200 placeholder-gray-700 outline-none resize-none transition disabled:opacity-50 leading-relaxed"
            />

            <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">

              <p className="text-xs text-gray-700">
                There are no perfect answers. Focus on clarity and reasoning.
              </p>

              <button
                onClick={submitAnswer}
                disabled={evaluating}
                className="w-full sm:w-auto min-w-44 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed font-semibold transition shadow-lg shadow-blue-600/10"
              >
                {evaluating
                  ? "Evaluating..."
                  : "Submit Answer →"}
              </button>

            </div>

          </section>

        )}

        {/* Evaluation */}

        {evaluation && (

          <section className="mt-5 space-y-5">

            {/* Score */}

            <div className="rounded-3xl border border-gray-800 bg-gray-900/60 p-7 md:p-9">

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-7">

                <div>

                  <p className="text-xs uppercase tracking-widest text-gray-600">
                    Question performance
                  </p>

                  <div className="mt-3 flex items-baseline">

                    <span className="text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                      {evaluation.score}
                    </span>

                    <span className="text-xl text-gray-600 ml-2">
                      /10
                    </span>

                  </div>

                </div>

                <div className="md:text-right">

                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-green-900/50 bg-green-500/5 text-green-400 text-xs font-medium">

                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />

                    Answer evaluated

                  </div>

                  <p className="text-xs text-gray-600 mt-2">
                    AI-powered performance analysis
                  </p>

                </div>

              </div>

            </div>

            {/* Metrics */}

            <div className="rounded-3xl border border-gray-800 bg-gray-900/50 p-7">

              <p className="text-xs uppercase tracking-widest text-gray-600 mb-6">
                Performance breakdown
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">

                <Metric
                  title="Clarity"
                  score={evaluation.clarity}
                />

                <Metric
                  title="Correctness"
                  score={evaluation.correctness}
                />

                <Metric
                  title="Confidence"
                  score={evaluation.confidence}
                />

                <Metric
                  title="Relevance"
                  score={evaluation.relevance}
                />

                <Metric
                  title="Structure"
                  score={evaluation.structure}
                />

              </div>

            </div>

            {/* Insights */}

            <div className="grid md:grid-cols-2 gap-5">

              <FeedbackCard
                title="Strengths"
                label="WHAT WENT WELL"
                items={evaluation.strengths}
                positive
              />

              <FeedbackCard
                title="Areas to improve"
                label="FOCUS AREAS"
                items={evaluation.weaknesses}
              />

            </div>

            {/* Suggestions */}

            <div className="rounded-3xl border border-gray-800 bg-gray-900/50 p-7">

              <p className="text-xs uppercase tracking-widest text-purple-400 mb-2">
                Improvement
              </p>

              <h3 className="text-xl font-semibold mb-5">
                Suggestions
              </h3>

              <div className="space-y-3">

                {evaluation.suggestions.map(
                  (suggestion, index) => (

                    <div
                      key={index}
                      className="flex gap-3 p-4 rounded-xl bg-gray-950/70 border border-gray-800"
                    >

                      <span className="text-purple-400">
                        →
                      </span>

                      <p className="text-sm text-gray-300 leading-relaxed">
                        {suggestion}
                      </p>

                    </div>

                  )
                )}

              </div>

            </div>

            {/* Improved answer */}

            <div className="rounded-3xl border border-blue-900/30 bg-blue-950/5 p-7">

              <p className="text-xs uppercase tracking-widest text-blue-400 mb-2">
                Example
              </p>

              <h3 className="text-xl font-semibold mb-5">
                A stronger answer
              </h3>

              <p className="text-gray-400 leading-relaxed">
                {evaluation.improvedAnswer}
              </p>

            </div>

            {/* Next */}

            <button
              onClick={nextQuestion}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 font-semibold text-lg transition shadow-lg shadow-blue-600/10"
            >
              {questionNumber === TOTAL_QUESTIONS
                ? "View Final Results →"
                : "Next Question →"}
            </button>

          </section>

        )}

      </div>

    </main>
  );
}

/* ---------------- Components ---------------- */

function Metric({
  title,
  score,
}: {
  title: string;
  score: number;
}) {
  const percentage = Math.min(
    Math.max(score * 10, 0),
    100
  );

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-950/70 p-5">

      <div className="flex items-center justify-between">

        <span className="text-sm text-gray-500">
          {title}
        </span>

        <span className="font-semibold">
          {score}
          <span className="text-xs text-gray-700">
            /10
          </span>
        </span>

      </div>

      <div className="mt-4 h-1.5 rounded-full bg-gray-800 overflow-hidden">

        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-700"
          style={{
            width: `${percentage}%`,
          }}
        />

      </div>

    </div>
  );
}

function SummaryScore({
  title,
  score,
}: {
  title: string;
  score: number;
}) {
  const percentage = Math.min(
    Math.max(score * 10, 0),
    100
  );

  return (
    <div>

      <div className="flex justify-between items-center mb-2">

        <span className="text-sm text-gray-400">
          {title}
        </span>

        <span className="text-sm font-semibold">
          {score}
          <span className="text-gray-600">
            /10
          </span>
        </span>

      </div>

      <div className="h-2 rounded-full bg-gray-800 overflow-hidden">

        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
          style={{
            width: `${percentage}%`,
          }}
        />

      </div>

    </div>
  );
}

function FeedbackCard({
  title,
  label,
  items,
  positive = false,
}: {
  title: string;
  label: string;
  items: string[];
  positive?: boolean;
}) {
  return (
    <div className="rounded-3xl border border-gray-800 bg-gray-900/50 p-7">

      <p
        className={`text-xs font-semibold tracking-widest mb-2 ${
          positive
            ? "text-green-400"
            : "text-orange-400"
        }`}
      >
        {label}
      </p>

      <h3 className="text-xl font-semibold mb-5">
        {title}
      </h3>

      <div className="space-y-3">

        {items.length > 0 ? (
          items.map((item, index) => (

            <div
              key={index}
              className="flex gap-3"
            >

              <span
                className={
                  positive
                    ? "text-green-400"
                    : "text-orange-400"
                }
              >
                {positive ? "✓" : "•"}
              </span>

              <p className="text-sm text-gray-400 leading-relaxed">
                {item}
              </p>

            </div>

          ))
        ) : (
          <p className="text-sm text-gray-600">
            No items recorded.
          </p>
        )}

      </div>

    </div>
  );
}

function InsightCard({
  label,
  title,
  items,
  type,
}: {
  label: string;
  title: string;
  items: string[];
  type: "positive" | "neutral";
}) {
  const positive = type === "positive";

  return (
    <div className="rounded-3xl border border-gray-800 bg-gray-900/50 p-7">

      <p
        className={`text-xs font-semibold tracking-widest ${
          positive
            ? "text-green-400"
            : "text-orange-400"
        }`}
      >
        {label}
      </p>

      <h2 className="text-xl font-semibold mt-2 mb-5">
        {title}
      </h2>

      <div className="space-y-3">

        {items.length > 0 ? (
          items.slice(0, 5).map(
            (item, index) => (

              <div
                key={index}
                className="flex gap-3"
              >

                <span
                  className={
                    positive
                      ? "text-green-400"
                      : "text-orange-400"
                  }
                >
                  {positive ? "✓" : "→"}
                </span>

                <p className="text-sm text-gray-400 leading-relaxed">
                  {item}
                </p>

              </div>

            )
          )
        ) : (
          <p className="text-sm text-gray-600">
            No information available.
          </p>
        )}

      </div>

    </div>
  );
}

/* ---------------- Helpers ---------------- */

function calculateAverage(
  results: Result[],
  property: keyof Evaluation
) {
  if (results.length === 0) {
    return 0;
  }

  const total = results.reduce(
    (sum, result) =>
      sum +
      Number(result.evaluation[property]),
    0
  );

  return Number(
    (total / results.length).toFixed(1)
  );
}

function getUniqueItems(items: string[]) {
  return [...new Set(items)].slice(0, 5);
}