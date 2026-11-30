"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [role, setRole] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [showSetup, setShowSetup] = useState(false);

  const router = useRouter();

  const roles = [
    {
      name: "Software Engineer",
      description: "Technical & coding",
      icon: "⌘",
    },
    {
      name: "HR",
      description: "Behavioral & people",
      icon: "◉",
    },
    {
      name: "Data Analyst",
      description: "Analytics & insights",
      icon: "⌁",
    },
  ];

  const difficulties = [
    {
      name: "Easy",
      description: "Build confidence",
    },
    {
      name: "Medium",
      description: "Realistic practice",
    },
    {
      name: "Hard",
      description: "Challenge yourself",
    },
  ];

  const startInterview = () => {
    if (!role || !difficulty) {
      alert("Please select a role and difficulty.");
      return;
    }

    router.push(
      `/interview?role=${encodeURIComponent(
        role
      )}&difficulty=${encodeURIComponent(difficulty)}`
    );
  };

  return (
    <main className="min-h-screen bg-[#050505] text-white overflow-hidden">

      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-300px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[140px]" />

        <div className="absolute bottom-[-400px] right-[-200px] w-[700px] h-[700px] bg-purple-600/10 rounded-full blur-[140px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-white font-bold text-lg">
              I
            </span>
          </div>

          <span className="text-xl font-bold tracking-tight">
            INTERVIA
          </span>

        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
          <a
            href="#features"
            className="hover:text-white transition"
          >
            Features
          </a>

          <a
            href="#how-it-works"
            className="hover:text-white transition"
          >
            How it works
          </a>

          <button
            onClick={() => setShowSetup(true)}
            className="text-white hover:text-blue-400 transition"
          >
            Start Interview
          </button>
        </div>

      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-28">

        <div className="max-w-4xl mx-auto text-center">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-800 bg-gray-900/60 backdrop-blur-sm text-sm text-gray-400 mb-8">

            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />

            AI-powered interview preparation

          </div>

          {/* Heading */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05]">

            Practice smarter.

            <br />

            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
              Perform better.
            </span>

          </h1>

          {/* Description */}
          <p className="mt-7 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Prepare for real interviews with AI-generated questions,
            intelligent evaluation, and personalized feedback that
            helps you improve every answer.
          </p>

          {/* CTA */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">

            <button
              onClick={() => setShowSetup(true)}
              className="group w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 font-semibold text-lg transition-all duration-300 shadow-xl shadow-blue-600/20 hover:shadow-blue-600/30 hover:-translate-y-0.5"
            >
              Start Mock Interview

              <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">
                →
              </span>
            </button>

            <a
              href="#how-it-works"
              className="w-full sm:w-auto px-8 py-4 rounded-xl border border-gray-800 bg-gray-900/40 hover:bg-gray-900 hover:border-gray-700 text-gray-300 transition text-center"
            >
              See how it works
            </a>

          </div>

          {/* Trust line */}
          <p className="mt-6 text-sm text-gray-600">
            No complicated setup · Practice at your own pace
          </p>

        </div>

        {/* Product Preview */}
        <div className="relative mt-20 max-w-5xl mx-auto">

          <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-blue-500/10 blur-3xl" />

          <div className="relative rounded-2xl border border-gray-800 bg-gray-900/80 backdrop-blur-xl shadow-2xl overflow-hidden">

            {/* Window Header */}
            <div className="h-12 border-b border-gray-800 flex items-center px-5 gap-2">

              <div className="w-3 h-3 rounded-full bg-gray-700" />
              <div className="w-3 h-3 rounded-full bg-gray-700" />
              <div className="w-3 h-3 rounded-full bg-gray-700" />

              <div className="mx-auto text-xs text-gray-600">
                INTERVIA · Mock Interview
              </div>

            </div>

            {/* Preview */}
            <div className="p-6 md:p-10 grid md:grid-cols-[1fr_260px] gap-8">

              <div>

                <div className="flex items-center justify-between mb-8">

                  <div>
                    <p className="text-xs uppercase tracking-wider text-blue-400 font-semibold">
                      AI Interviewer
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      Software Engineer · Medium
                    </p>
                  </div>

                  <span className="text-sm text-gray-500">
                    02 / 05
                  </span>

                </div>

                <h3 className="text-xl md:text-2xl font-semibold leading-relaxed max-w-2xl">
                  Explain the difference between
                  processes and threads.
                </h3>

                <div className="mt-8 h-28 rounded-xl border border-gray-800 bg-gray-950/80 p-4">
                  <p className="text-sm text-gray-600">
                    Type your answer here...
                  </p>
                </div>

                <div className="mt-4 flex justify-end">

                  <div className="px-5 py-2.5 rounded-lg bg-blue-600 text-sm font-medium">
                    Submit Answer →
                  </div>

                </div>

              </div>

              {/* Preview Sidebar */}
              <div className="border border-gray-800 rounded-xl bg-gray-950/70 p-5">

                <p className="text-xs uppercase tracking-wider text-gray-500 mb-5">
                  Performance
                </p>

                <div className="text-4xl font-bold">
                  8.6
                  <span className="text-lg text-gray-600">
                    /10
                  </span>
                </div>

                <p className="text-xs text-green-400 mt-2">
                  Strong performance
                </p>

                <div className="mt-7 space-y-4">

                  <MiniScore
                    label="Clarity"
                    score="8.8"
                    width="88%"
                  />

                  <MiniScore
                    label="Correctness"
                    score="9.1"
                    width="91%"
                  />

                  <MiniScore
                    label="Confidence"
                    score="8.0"
                    width="80%"
                  />

                  <MiniScore
                    label="Structure"
                    score="8.5"
                    width="85%"
                  />

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Features */}
      <section
        id="features"
        className="relative z-10 border-y border-gray-900 bg-gray-950/40"
      >

        <div className="max-w-6xl mx-auto px-6 py-20">

          <div className="text-center max-w-2xl mx-auto mb-14">

            <p className="text-blue-400 text-sm font-semibold uppercase tracking-wider">
              Everything you need
            </p>

            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Interview preparation, reimagined.
            </h2>

            <p className="text-gray-500 mt-4">
              Practice with an AI interviewer that evaluates
              your responses and shows you exactly where to improve.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-5">

            <FeatureCard
              icon="✦"
              title="AI-generated questions"
              description="Get realistic interview questions tailored to your role and selected difficulty."
            />

            <FeatureCard
              icon="◎"
              title="Instant evaluation"
              description="Receive structured feedback on clarity, correctness, relevance, confidence, and structure."
            />

            <FeatureCard
              icon="↗"
              title="Actionable insights"
              description="Understand your strengths, identify weaknesses, and receive suggestions for improvement."
            />

          </div>

        </div>

      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="relative z-10 max-w-6xl mx-auto px-6 py-24"
      >

        <div className="text-center mb-14">

          <p className="text-purple-400 text-sm font-semibold uppercase tracking-wider">
            Simple process
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            From practice to progress.
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          <Step
            number="01"
            title="Choose your interview"
            description="Select the role and difficulty that match your preparation goals."
          />

          <Step
            number="02"
            title="Answer naturally"
            description="Respond to realistic AI-generated questions just like you would in a real interview."
          />

          <Step
            number="03"
            title="Learn from feedback"
            description="Review your performance and use personalized feedback to improve."
          />

        </div>

      </section>

      {/* Bottom CTA */}
      <section className="relative z-10 px-6 pb-24">

        <div className="max-w-5xl mx-auto rounded-3xl border border-gray-800 bg-gradient-to-br from-gray-900 to-gray-950 p-10 md:p-16 text-center overflow-hidden relative">

          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-blue-600/10 blur-3xl" />

          <div className="relative">

            <h2 className="text-3xl md:text-4xl font-bold">
              Ready for your next interview?
            </h2>

            <p className="text-gray-400 mt-4 max-w-xl mx-auto">
              Put your skills to the test with an AI-powered
              Mock Interview and discover where you can improve.
            </p>

            <button
              onClick={() => setShowSetup(true)}
              className="mt-8 px-8 py-4 rounded-xl bg-white text-black hover:bg-gray-200 font-semibold transition"
            >
              Start Mock Interview →
            </button>

          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gray-900">

        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">

          <div className="flex items-center gap-2">

            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <span className="text-xs font-bold">
                I
              </span>
            </div>

            <span className="font-semibold">
              INTERVIA
            </span>

          </div>

          <p className="text-sm text-gray-600">
            AI Mock Interviews · Practice smarter. Perform better.
          </p>

        </div>

      </footer>

      {/* Setup Modal */}
      {showSetup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-5">

          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            onClick={() => setShowSetup(false)}
          />

          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-gray-800 bg-[#0b0b0b] shadow-2xl">

            {/* Modal Header */}
            <div className="p-7 md:p-8 border-b border-gray-800 flex items-start justify-between">

              <div>

                <p className="text-blue-400 text-sm font-semibold mb-2">
                  INTERVIA
                </p>

                <h2 className="text-2xl md:text-3xl font-bold">
                  Configure your Mock Interview
                </h2>

                <p className="text-gray-500 mt-2">
                  Choose your role and difficulty to begin.
                </p>

              </div>

              <button
                onClick={() => setShowSetup(false)}
                className="w-9 h-9 rounded-lg border border-gray-800 text-gray-500 hover:text-white hover:bg-gray-900 transition"
              >
                ×
              </button>

            </div>

            <div className="p-7 md:p-8">

              {/* Role */}
              <div>

                <div className="mb-4">

                  <h3 className="font-semibold text-lg">
                    Select your role
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    What position are you preparing for?
                  </p>

                </div>

                <div className="grid md:grid-cols-3 gap-3">

                  {roles.map((item) => (
                    <button
                      key={item.name}
                      onClick={() => setRole(item.name)}
                      className={`text-left p-4 rounded-xl border transition-all ${
                        role === item.name
                          ? "border-blue-500 bg-blue-500/10"
                          : "border-gray-800 bg-gray-950 hover:border-gray-700"
                      }`}
                    >

                      <div className="flex items-center gap-3">

                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                            role === item.name
                              ? "bg-blue-500/20 text-blue-400"
                              : "bg-gray-900 text-gray-500"
                          }`}
                        >
                          {item.icon}
                        </div>

                        <div>

                          <p className="font-medium text-sm">
                            {item.name}
                          </p>

                          <p className="text-xs text-gray-600 mt-1">
                            {item.description}
                          </p>

                        </div>

                      </div>

                    </button>
                  ))}

                </div>

              </div>

              {/* Difficulty */}
              <div className="mt-8">

                <div className="mb-4">

                  <h3 className="font-semibold text-lg">
                    Select difficulty
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    How challenging should your interview be?
                  </p>

                </div>

                <div className="grid grid-cols-3 gap-3">

                  {difficulties.map((item) => (
                    <button
                      key={item.name}
                      onClick={() => setDifficulty(item.name)}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        difficulty === item.name
                          ? "border-purple-500 bg-purple-500/10"
                          : "border-gray-800 bg-gray-950 hover:border-gray-700"
                      }`}
                    >

                      <p className="font-medium">
                        {item.name}
                      </p>

                      <p className="text-xs text-gray-600 mt-1">
                        {item.description}
                      </p>

                    </button>
                  ))}

                </div>

              </div>

              {/* Selection */}
              <div className="mt-8 p-5 rounded-xl border border-gray-800 bg-gray-950">

                <p className="text-xs uppercase tracking-wider text-gray-600 mb-4">
                  Your selection
                </p>

                <div className="grid grid-cols-2 gap-4">

                  <div>

                    <p className="text-xs text-gray-600">
                      Role
                    </p>

                    <p className="font-medium mt-1">
                      {role || "Not selected"}
                    </p>

                  </div>

                  <div>

                    <p className="text-xs text-gray-600">
                      Difficulty
                    </p>

                    <p className="font-medium mt-1">
                      {difficulty || "Not selected"}
                    </p>

                  </div>

                </div>

              </div>

              {/* Start */}
              <button
                onClick={startInterview}
                className="w-full mt-6 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 font-semibold transition-all shadow-lg shadow-blue-600/20"
              >
                Begin Mock Interview →
              </button>

            </div>

          </div>

        </div>
      )}

    </main>
  );
}

/* Feature Card */

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="group p-7 rounded-2xl border border-gray-800 bg-gray-900/40 hover:bg-gray-900/70 hover:border-gray-700 transition-all duration-300">

      <div className="w-11 h-11 rounded-xl bg-gray-800 group-hover:bg-blue-500/10 flex items-center justify-center text-xl text-blue-400 transition">
        {icon}
      </div>

      <h3 className="text-lg font-semibold mt-6">
        {title}
      </h3>

      <p className="text-gray-500 mt-3 leading-relaxed text-sm">
        {description}
      </p>

    </div>
  );
}

/* Step */

function Step({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="relative">

      <div className="text-5xl font-bold text-gray-800">
        {number}
      </div>

      <h3 className="text-xl font-semibold mt-4">
        {title}
      </h3>

      <p className="text-gray-500 mt-3 leading-relaxed">
        {description}
      </p>

    </div>
  );
}

/* Mini Score */

function MiniScore({
  label,
  score,
  width,
}: {
  label: string;
  score: string;
  width: string;
}) {
  return (
    <div>

      <div className="flex justify-between text-xs mb-2">

        <span className="text-gray-500">
          {label}
        </span>

        <span className="text-gray-300">
          {score}
        </span>

      </div>

      <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">

        <div
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
          style={{ width }}
        />

      </div>

    </div>
  );
}