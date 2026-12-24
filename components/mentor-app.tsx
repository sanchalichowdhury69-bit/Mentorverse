
"use client";

import ReactMarkdown from "react-markdown";
import { useState } from "react";

import {
  Send,
  Sparkles,
  BookOpen,
  Image as ImageIcon,
  Mic,
  Volume2,
  Plus,
  Menu,
  X,
  Bot,
  User,
  StopCircle,
  NotebookPen,
  FileText,
  Code2,
  Brain,
  CalendarDays,
  ChartNoAxesCombined,
  History,
} from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

function formatStudyNotes(text: string) {
  return text
    .replace(/\$/g, "")
    .replace(/\\\(/g, "")
    .replace(/\\\)/g, "")
    .replace(/\\\[/g, "")
    .replace(/\\\]/g, "")
    .replace(/\\\|/g, "|");
}

export default function MentorApp() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [learningMode, setLearningMode] = useState("Learn Mode");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTool, setActiveTool] = useState("AI Study Mentor");

  const [notesTopic, setNotesTopic] = useState("");
  const [generatedNotes, setGeneratedNotes] = useState("");
  const [notesLoading, setNotesLoading] = useState(false);

  async function sendMessage(text = input) {
    const question = text.trim();

    if (!question || loading) return;

    const updatedMessages: Message[] = [
      ...messages,
      { role: "user", content: question },
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages,
          learningMode: learningMode,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessages([
        ...updatedMessages,
        { role: "assistant", content: data.reply },
      ]);
    } catch (error) {
      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content:
            error instanceof Error
              ? error.message
              : "Sorry, something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function generateNotes() {
    if (!notesTopic.trim() || notesLoading) return;

    setNotesLoading(true);
    setGeneratedNotes("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [
            {
              role: "user",
              content: `Create accurate, detailed, well-organized study notes on: ${notesTopic}.

GENERAL RULES — APPLY TO EVERY SUBJECT:

1. Use scientifically, mathematically, and factually correct information.
2. Explain concepts at the appropriate school level.
3. Never invent facts, formulas, calculations, or misleading analogies.
4. Explain complex terms in simple language.
5. Include accurate definitions, examples, and important points.
6. Use correct equations and explain every symbol when relevant.
7. Clearly distinguish established facts from simplified explanations.
8. Use headings, bullet points, and a short summary.
9. Include a section called "Common Mistakes to Avoid".
10. If a detail is uncertain, say so rather than guessing.
11. Do not create tables under any circumstances. Present comparisons as bullet points with clear labels.
12. Include a "Common Misconceptions" section when relevant.
13. Never present a simplified explanation as a complete scientific mechanism.
14. NEVER use dollar signs ($) as mathematical formatting delimiters. Do not wrap mathematical expressions in $ or $$ under any circumstances. Write all equations directly in plain text, for example: ax + b = 0. For currency, write the currency name or use INR instead of the dollar symbol.
15. Write chemical formulas in plain text when appropriate, such as CO2, H2O, O2, and C6H12O6.
16. Keep mathematical expressions, equations, programming syntax, and formulas readable and accurate.
17. Do not remove meaningful mathematical symbols, operators, brackets, braces, or underscores.
18. Before responding, check that the formatting is clean and that no information has been accidentally omitted.
19. Adapt examples, terminology, explanations, and difficulty to the requested subject.
20. Do not include unrelated subject-specific information.

MATHEMATICAL ACCURACY RULES — APPLY WHEN THE TOPIC INVOLVES MATHEMATICS:

21. Verify every mathematical definition, formula, calculation, and worked example before presenting it.
22. Show calculations step by step and ensure the final answer is correct.
23. Clearly distinguish equations from inequalities.
24. When multiplying or dividing an inequality by a negative number, reverse the inequality sign. Do not apply this rule to equations.
25. For linear equations in one variable, use an appropriate form such as ax + b = 0.
26. For linear equations in two variables, explain forms such as Ax + By = C.
27. Explain zero-coefficient cases correctly: 0x = 5 has no solution, while 0x = 0 has infinitely many solutions.
28. Never include contradictory explanations or incorrect examples.
29. Adapt mathematical explanations to the student's school level.
30. Verify the final answers of all worked examples.
31. Clearly distinguish linear equations in one variable from linear equations in two variables. Do not describe the solution of every one-variable linear equation as a straight line.

32. When explaining equations, never apply inequality sign-reversal rules to equations.

33. For no-solution cases, use a false statement such as 5 = 8, never a true statement such as 5 = 5.

34. Verify that every mathematical explanation is logically consistent with its example.

SUBJECT-SPECIFIC RULES:

The following additional rules apply ONLY when the requested topic is photosynthesis or a closely related plant biology topic.

Do not apply these biology-specific rules to unrelated subjects such as mathematics, physics, chemistry, history, or computer science.

PHOTOSYNTHESIS AND PLANT BIOLOGY RULES:

35. Explain that light can come from sunlight or a suitable artificial source; it does not have to be direct sunlight.
36. Explain that the Calvin cycle uses ATP and NADPH to produce G3P, which can be used to make glucose and other carbohydrates. Do not claim it directly produces glucose.
37. Explain that the oxygen released during photosynthesis comes from water, not carbon dioxide.
38. Explain that plants perform both photosynthesis and cellular respiration.
39. Distinguish between glucose used in cellular processes and starch used for storage.
40. Label the overall photosynthesis equation as a simplified summary.
41. Explain that chlorophyll absorbs red and blue light most strongly. It reflects and transmits much of the green light.
42. Describe glucose as a carbohydrate used in cellular respiration and as a building block. Explain that sucrose is a major sugar used for transport, while starch is used for storage.
43. When explaining the Calvin cycle, state that two net G3P molecules, each containing three carbon atoms, provide the six carbon atoms needed to synthesize one glucose molecule through subsequent metabolic steps. Do not imply that the two G3P molecules combine directly.
44. Explain that plants perform cellular respiration during both daytime and nighttime. Photosynthesis generally requires light.
45. Explain that suitable artificial light can support photosynthesis. Its effectiveness depends on light intensity, light spectrum, and exposure duration.

FINAL FORMATTING AND ACCURACY CHECK:

- Follow all general rules for every subject.
- Follow mathematical accuracy rules whenever the topic involves mathematics.
- Follow photosynthesis-specific rules only for photosynthesis and closely related plant biology.
- Use clean Markdown.
- Use clear headings and properly organized bullet points.
- Do not create Markdown tables.
- Keep explanations accurate, readable, and appropriate for the student's level.
- Check every example and calculation before producing the final notes.`,
            },
          ],
          learningMode: "Learn Mode",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not generate notes.");
      }

      setGeneratedNotes(data.reply);
    } catch (error) {
      setGeneratedNotes(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setNotesLoading(false);
    }
  }

  function startVoiceInput() {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice input is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };

    recognition.start();
  }

  function speak(text: string) {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";

    window.speechSynthesis.speak(utterance);
  }

  return (
    <main className="min-h-screen flex bg-[#080a11] text-white">

      {/* SIDEBAR */}
      <aside
        className={`${
          sidebarOpen ? "flex" : "hidden"
        } md:flex fixed md:static inset-y-0 left-0 z-50 w-72 md:w-64 flex-col border-r border-white/10 p-5 bg-[#080a11]`}
      >
        <div className="flex justify-end md:hidden mb-3">
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="text-gray-400 hover:text-white"
            aria-label="Close navigation menu"
          >
            <X size={23} />
          </button>
        </div>

        <div className="flex items-center gap-3 mb-10">
          <img
            src="/Mentorverse_%20Learn,%20Grow,%20Achieve.png"
            alt="MENTORVERSE Logo"
            className="w-10 h-10 rounded-xl object-contain"
          />

          <div>
            <h1 className="font-extrabold text-lg">MENTORVERSE</h1>
            <p className="text-xs text-gray-400">
              Learn. Grow. Achieve.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setMessages([]);
            setInput("");
            setActiveTool("AI Study Mentor");
            setLearningMode("Learn Mode");
            setSidebarOpen(false);
            setNotesTopic("");
            setGeneratedNotes("");
          }}
          className="glass p-3 flex items-center gap-2 text-sm hover:bg-white/10"
        >
          <Plus size={17} />
          New conversation
        </button>

        <div className="mt-9">
          <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">
            Learning tools
          </p>

          <div className="space-y-2 text-sm text-gray-300">
            {[
              { name: "AI Study Mentor", icon: BookOpen },
              { name: "AI Notes Studio", icon: NotebookPen },
              { name: "Image Questions", icon: ImageIcon },
              { name: "PDF Assistant", icon: FileText },
              { name: "Voice Learning", icon: Mic },
              { name: "Coding Mentor", icon: Code2 },
              { name: "Practice & Exams", icon: Brain },
              { name: "Study Planner", icon: CalendarDays },
              { name: "My Progress", icon: ChartNoAxesCombined },
              { name: "Chat History", icon: History },
            ].map((tool) => {
              const Icon = tool.icon;

              return (
                <button
                  key={tool.name}
                  type="button"
                  onClick={() => {
                    setActiveTool(tool.name);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition ${
                    activeTool === tool.name
                      ? "bg-purple-600/20 text-purple-300 border border-purple-500/30"
                      : "hover:bg-white/10 text-gray-300"
                  }`}
                >
                  <Icon size={17} />
                  {tool.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-auto glass p-4">
          <Sparkles className="text-purple-300 mb-2" />
          <p className="font-semibold text-sm">Keep learning!</p>
          <p className="text-xs text-gray-400 mt-1">
            Every question is a step forward.
          </p>
        </div>
      </aside>

      {/* MOBILE SIDEBAR OVERLAY */}
      {sidebarOpen && (
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          aria-label="Close navigation menu"
        />
      )}

      <section className="flex-1 flex flex-col min-w-0">

        {/* HEADER */}
        <header className="min-h-16 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 px-5 py-3 md:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="md:hidden text-gray-400"
              aria-label="Open navigation menu"
            >
              <Menu size={23} />
            </button>

            <div>
              <p className="font-semibold">{activeTool}</p>
              <p className="text-xs text-purple-300">
                Learn. Grow. Achieve.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              "Learn Mode",
              "Practice Mode",
              "Exam Mode",
              "Revision Mode",
            ].map((mode) => (
              <button
                key={mode}
                onClick={() => setLearningMode(mode)}
                className={`px-3 py-2 rounded-lg text-xs transition ${
                  learningMode === mode
                    ? "bg-purple-600 text-white"
                    : "bg-white/5 text-gray-400 hover:bg-white/10"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <div className="text-xs text-gray-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400" />
            MENTORVERSE AI
          </div>
        </header>

        {/* MAIN CONTENT */}
        <div className="flex-1 overflow-y-auto p-5 md:p-10">

          {activeTool === "AI Notes Studio" ? (

            /* AI NOTES STUDIO */
            <div className="max-w-4xl mx-auto py-10">

              <div className="mb-8">
                <p className="text-purple-300 font-semibold text-sm mb-3">
                  MENTORVERSE NOTES STUDIO
                </p>

                <h2 className="text-4xl font-extrabold">
                  Create beautiful notes.
                </h2>

                <p className="text-gray-400 mt-3">
                  Turn any topic into organized, easy-to-understand study notes.
                </p>
              </div>

              <div className="glass rounded-2xl p-5">
                <label className="block text-sm text-gray-300 mb-3">
                  What topic do you want notes on?
                </label>

                <textarea
                  value={notesTopic}
                  onChange={(event) => setNotesTopic(event.target.value)}
                  placeholder="Example: Photosynthesis, Algebra, World War II..."
                  className="w-full min-h-32 bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none focus:border-purple-500"
                />

                <button
                  onClick={generateNotes}
                  disabled={notesLoading || !notesTopic.trim()}
                  className="mt-4 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 font-semibold"
                >
                  {notesLoading
                    ? "Creating your notes..."
                    : "Generate Notes ✨"}
                </button>
              </div>

              {generatedNotes && (
                <div className="glass rounded-2xl p-6 mt-8">
                  <h3 className="text-xl font-bold mb-5 text-purple-300">
                    Your Study Notes
                  </h3>

                  <div className="prose prose-invert max-w-none">
                    <ReactMarkdown>
                      {formatStudyNotes(generatedNotes)}
                    </ReactMarkdown>
                  </div>
                </div>
              )}
            </div>

          ) : (

            /* AI STUDY MENTOR */
            messages.length === 0 ? (

              <div className="max-w-3xl mx-auto pt-12 md:pt-20">
                <div className="w-20 h-20 mb-7">
                  <img
                    src="/Mentorverse_%20Learn,%20Grow,%20Achieve.png"
                    alt="MENTORVERSE"
                    className="w-full h-full object-contain"
                  />
                </div>

                <p className="text-purple-300 font-semibold mb-3">
                  WELCOME TO YOUR LEARNING UNIVERSE
                </p>

                <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
                  Learn smarter.
                  <br />
                  <span className="gradient-text">
                    Dream bigger.
                  </span>
                </h2>

                <p className="text-gray-400 mt-5 max-w-xl leading-7">
                  Meet your personal AI mentor. Ask questions, understand
                  difficult topics, and explore new ideas at your own pace.
                </p>

                <div className="grid sm:grid-cols-2 gap-3 mt-10">
                  {[
                    "Explain photosynthesis simply",
                    "Help me understand algebra",
                    "Create a study timetable",
                    "Teach me something interesting",
                  ].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => sendMessage(suggestion)}
                      className="glass p-4 text-left text-sm text-gray-300 hover:border-purple-400/50 transition"
                    >
                      <Sparkles
                        size={16}
                        className="text-purple-300 mb-3"
                      />
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>

            ) : (

              <div className="max-w-3xl mx-auto space-y-7">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex gap-3 ${
                      message.role === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="w-9 h-9 shrink-0 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-300">
                        <Bot size={19} />
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] rounded-2xl p-4 text-sm leading-7 ${
                        message.role === "user"
                          ? "bg-purple-600 text-white"
                          : "glass text-gray-200"
                      }`}
                    >
                      {message.role === "assistant" ? (
                        <ReactMarkdown>
                          {message.content}
                        </ReactMarkdown>
                      ) : (
                        message.content
                      )}

                      {message.role === "assistant" && (
                        <button
                          onClick={() => speak(message.content)}
                          className="block mt-3 text-purple-300 hover:text-white"
                          aria-label="Read response aloud"
                        >
                          <Volume2 size={17} />
                        </button>
                      )}
                    </div>

                    {message.role === "user" && (
                      <div className="w-9 h-9 shrink-0 rounded-xl bg-white/10 flex items-center justify-center">
                        <User size={18} />
                      </div>
                    )}
                  </div>
                ))}

                {loading && (
                  <div className="glass rounded-xl p-4 text-sm text-purple-300">
                    Your AI mentor is thinking...
                  </div>
                )}
              </div>
            )
          )}

        </div>

        {/* CHAT INPUT - HIDDEN IN NOTES STUDIO */}
        {activeTool !== "AI Notes Studio" && (
          <div className="p-4 md:p-7 border-t border-white/10">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
              className="max-w-3xl mx-auto glass p-2 flex items-center gap-2"
            >
              <button
                type="button"
                onClick={startVoiceInput}
                className={`p-3 rounded-xl ${
                  listening
                    ? "bg-red-500/20 text-red-300"
                    : "text-gray-400"
                }`}
                aria-label="Start voice input"
              >
                {listening ? (
                  <StopCircle size={20} />
                ) : (
                  <Mic size={20} />
                )}
              </button>

              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask your AI mentor anything..."
                className="flex-1 min-w-0 bg-transparent outline-none text-sm text-white"
              />

              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="p-3 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 transition"
                aria-label="Send message"
              >
                <Send size={19} />
              </button>
            </form>

            <p className="text-center text-xs text-gray-600 mt-3">
              MENTORVERSE AI can make mistakes. Check important information.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
