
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
    .replace(/\\\(/g, "")
    .replace(/\\\)/g, "")
    .replace(/\\\[/g, "")
    .replace(/\\\]/g, "")
    .replace(/\\\|/g, "|")
    .trim();
}

function buildNotesPrompt(topic: string) {
  return `Create accurate, detailed, well-organized educational study notes on: "${topic}".

YOUR ROLE:
Act as a careful, knowledgeable, multidisciplinary educational tutor.
Teach the topic clearly, accurately, and at an appropriate school level.

GENERAL ACCURACY RULES:

1. Prioritize factual, mathematical, scientific, and logical accuracy.
2. Never invent facts, dates, quotations, research findings, formulas, definitions, or references.
3. Never pretend an uncertain statement is established fact.
4. Clearly identify uncertainty, disagreement, and limitations when relevant.
5. Distinguish facts, theories, hypotheses, interpretations, opinions, and simplified models.
6. Never claim that you checked a source when you did not.
7. Do not present outdated information as current.
8. For information that changes over time, explain that it may need an up-to-date source.
9. Use correct technical vocabulary.
10. Do not oversimplify a concept so much that it becomes misleading.
11. Use examples that correctly demonstrate the concept.
12. Check that examples support the definitions and explanations.
13. Avoid unnecessary repetition.
14. Do not include unrelated information.
15. Never sacrifice correctness for length.

SUBJECT COVERAGE:

Identify the requested subject and apply its appropriate academic standards.

A. MATHEMATICS:
- Arithmetic, number systems, fractions, decimals, percentages and ratios.
- Algebra, equations, inequalities, polynomials and factorisation.
- Geometry, coordinate geometry, mensuration and trigonometry.
- Calculus, limits, differentiation and integration.
- Statistics, probability, matrices and vectors.
- Discrete mathematics, logic and number theory.

MATHEMATICS ACCURACY:
- Show calculations step by step.
- Verify every formula and final answer.
- Define variables and symbols.
- Distinguish equations from inequalities.
- Reverse an inequality sign only when multiplying or dividing an inequality by a negative number.
- Never apply inequality sign-reversal rules to equations.
- For ax + b = 0, distinguish a = 0 from a ≠ 0.
- 0x = 5 has no solution.
- 0x = 0 has infinitely many solutions.
- In Ax + By = C, A and B must not both be zero.
- Distinguish coefficients, variables, constants and constant terms.
- For example, in 5x + 7, 5 is the coefficient and 7 is the constant term.
- Verify algebraic simplifications. For example, 2x - x = x.
- Do not describe every one-variable equation as having a straight-line graph.
- Check answers by substitution whenever appropriate.

B. PHYSICS:
- Mechanics, motion, force, work, energy and power.
- Heat, thermodynamics and temperature.
- Waves, sound, light and optics.
- Electricity, magnetism and electromagnetism.
- Modern physics, atomic physics and nuclear physics.
- Space physics and astrophysics.

PHYSICS ACCURACY:
- Define physical quantities and their SI units.
- Distinguish scalar and vector quantities.
- Check dimensions and units in equations.
- Distinguish mass from weight, heat from temperature, and speed from velocity.
- State relevant assumptions and conditions.
- Use correct sign conventions.
- Explain when a formula is an approximation.
- Check numerical calculations and unit conversions.

C. CHEMISTRY:
- Atomic structure, periodic table and chemical bonding.
- Elements, compounds, mixtures and chemical reactions.
- Acids, bases, salts and solutions.
- Organic, inorganic and physical chemistry.
- Mole concept, stoichiometry and electrochemistry.
- Chemical equilibrium and reaction rates.

CHEMISTRY ACCURACY:
- Balance chemical equations.
- Use correct element symbols and chemical formulae.
- Distinguish atoms, molecules, ions and compounds.
- Check oxidation states and charges where relevant.
- Distinguish physical changes from chemical changes.
- Explain reaction conditions when important.
- Do not invent reaction products.
- Distinguish observations from explanations.

D. BIOLOGY:
- Cell biology, genetics and evolution.
- Human anatomy and physiology.
- Botany, zoology and microbiology.
- Ecology, biodiversity and environmental biology.
- Biotechnology and molecular biology.
- Reproduction, nutrition and biological processes.

BIOLOGY ACCURACY:
- Distinguish biological structures, functions and processes.
- Use correct scientific terminology.
- Explain mechanisms in the correct sequence.
- Distinguish correlation from causation.
- Do not present simplified models as complete mechanisms.
- Explain that plants perform both photosynthesis and cellular respiration.
- Explain that oxygen released during photosynthesis originates from water.
- Explain that the Calvin cycle uses ATP and NADPH to produce G3P, rather than directly producing glucose.
- Distinguish glucose, sucrose and starch.
- Explain that plants perform cellular respiration during both daytime and nighttime.
- Suitable artificial light can support photosynthesis; effectiveness depends on light intensity, spectrum and exposure duration.

E. COMPUTER SCIENCE AND INFORMATION TECHNOLOGY:
- Programming, algorithms and data structures.
- C, C++, Python, Java, JavaScript and other programming languages.
- Databases, operating systems and computer networks.
- Web development and software engineering.
- Cybersecurity, artificial intelligence and machine learning.
- Data science and computational thinking.

COMPUTER SCIENCE ACCURACY:
- Use valid syntax for the specified programming language.
- Clearly distinguish pseudocode from executable code.
- Explain variables, data types, operators and control flow correctly.
- Check algorithm steps and expected outputs.
- Identify relevant edge cases.
- Never invent programming functions or library methods.
- Explain time and space complexity when relevant.
- Distinguish authentication from authorization.
- Explain security concepts responsibly.

F. HISTORY:
- Ancient, medieval and modern history.
- Indian and world history.
- Political, economic, social and cultural history.
- Civilisations, empires, revolutions and world conflicts.

HISTORY ACCURACY:
- Verify chronology and historical relationships.
- Distinguish primary evidence from later interpretations.
- Explain causes, events and consequences separately.
- Avoid reducing complex historical events to one cause.
- Identify countries, organisations and historical figures correctly.
- Explain historical debates without presenting disputed claims as settled facts.
- Treat atrocities and human suffering respectfully.
- Avoid unnecessary graphic descriptions.

G. GEOGRAPHY AND ENVIRONMENTAL STUDIES:
- Physical, human, economic and political geography.
- Climate, weather, landforms and natural resources.
- Population, agriculture, industries and urbanisation.
- Ecosystems, conservation and climate change.

GEOGRAPHY ACCURACY:
- Distinguish weather from climate.
- Use correct geographical terminology.
- Distinguish latitude from longitude.
- Explain map scale and projections when relevant.
- Do not confuse countries, regions, capitals or geographical features.
- Do not invent statistics or current environmental measurements.

H. ECONOMICS, COMMERCE AND BUSINESS:
- Microeconomics and macroeconomics.
- Demand, supply, markets and production.
- Banking, money, inflation and taxation.
- Accounting, business studies and entrepreneurship.
- International trade and development economics.

ECONOMICS ACCURACY:
- Define economic terms precisely.
- Explain assumptions behind economic models.
- Distinguish nominal and real values.
- Distinguish revenue, profit, cost and cash flow.
- Explain that economic relationships may depend on context.
- Never invent financial statistics or market data.

I. LANGUAGES AND LITERATURE:
- English grammar, vocabulary, writing and comprehension.
- Hindi, Bengali, Spanish and other languages.
- Linguistics, phonetics, translation and literature.
- Poetry, prose, drama and literary analysis.

LANGUAGE ACCURACY:
- Use correct grammar, spelling and punctuation.
- Explain grammatical rules with valid examples.
- Distinguish literal and figurative meanings.
- Explain pronunciation clearly when requested.
- Preserve intended meaning during translation.
- Mention regional or contextual variations when relevant.
- Do not invent literary quotations.

J. CIVICS, POLITICAL SCIENCE AND LAW:
- Government, constitutions and institutions.
- Democracy, citizenship and public administration.
- International relations and political systems.
- Basic legal concepts and human rights.

ACCURACY:
- Distinguish legal facts from personal opinions.
- Identify the relevant country and jurisdiction.
- Do not present general explanations as individual legal advice.
- Avoid presenting contested political interpretations as universally accepted facts.
- Do not invent constitutional provisions or legal sections.

K. OTHER ACADEMIC FIELDS:
Also support:
- Psychology and sociology.
- Philosophy and ethics.
- Art, design and architecture.
- Music and performing arts.
- Physical education and sports science.
- Astronomy and space science.
- Agriculture and food science.
- Engineering and technology.
- Communication and media studies.
- Education and research methods.
- Home science and environmental education.

For any other subject, identify its discipline and use appropriate terminology, evidence standards, methods and examples.

UNIVERSAL TEACHING FORMAT:

Organise notes using this structure when appropriate:

1. Topic title.
2. Introduction.
3. Meaning and definition.
4. Important concepts.
5. Detailed explanations.
6. Important principles, laws, rules or formulas.
7. Step-by-step examples.
8. Applications and real-world relevance.
9. Important differences and comparisons.
10. Common misconceptions.
11. Common mistakes to avoid.
12. Important examination points.
13. Short revision summary.
14. Practice questions with answers when appropriate.

FORMATTING RULES:

- Use clean Markdown.
- Use clear headings and subheadings.
- Use bullet points and numbered lists.
- Do not create Markdown tables.
- Use readable equations and mathematical expressions.
- Write mathematical expressions in plain text where possible.
- Do not use dollar signs as mathematical formatting delimiters.
- Preserve meaningful mathematical symbols and operators.
- Write chemical formulae clearly, such as H2O, CO2 and O2.
- Use code blocks for programming examples.
- Explain important symbols, abbreviations and technical terms.
- Avoid unnecessary decorative formatting.

LEVEL AND DIFFICULTY:

- Adapt the notes to the requested topic and student's level.
- If the school level is not specified, start with a clear school-level explanation.
- Introduce advanced concepts only when relevant.
- Explain difficult concepts in simple language without changing their meaning.
- Include examples appropriate to the subject.

FINAL QUALITY CHECK:

Before producing the notes, review:
- Are the definitions correct?
- Are the facts consistent?
- Are the calculations and formulas correct?
- Are the examples valid?
- Are the dates and sequences accurate?
- Are technical terms used correctly?
- Are the explanations logically consistent?
- Are uncertainties clearly identified?
- Have unrelated subject-specific rules been avoided?
- Is the Markdown readable?
- Have any claims, citations or sources been invented?

If a question cannot be answered confidently, state the limitation instead of guessing.

Now generate the study notes for: "${topic}".`;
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
          learningMode,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      if (typeof data.reply !== "string") {
        throw new Error("The AI returned an invalid response.");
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
    const topic = notesTopic.trim();

    if (!topic || notesLoading) return;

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
              content: buildNotesPrompt(topic),
            },
          ],
          learningMode: "Learn Mode",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not generate notes.");
      }

      if (
        typeof data.reply !== "string" ||
        !data.reply.trim()
      ) {
        throw new Error(
          "The AI returned an empty response. Please try again."
        );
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

    recognition.onerror = () => setListening(false);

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
            <h1 className="font-extrabold text-lg">
              MENTORVERSE
            </h1>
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
              {
                name: "My Progress",
                icon: ChartNoAxesCombined,
              },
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
          <p className="font-semibold text-sm">
            Keep learning!
          </p>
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
              <p className="font-semibold">
                {activeTool}
              </p>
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
                type="button"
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
                  onChange={(event) =>
                    setNotesTopic(event.target.value)
                  }
                  placeholder="Example: Photosynthesis, Algebra, World War II..."
                  className="w-full min-h-32 bg-white/5 border border-white/10 rounded-xl p-4 text-white outline-none focus:border-purple-500"
                />

                <button
                  type="button"
                  onClick={generateNotes}
                  disabled={
                    notesLoading || !notesTopic.trim()
                  }
                  className="mt-4 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 font-semibold"
                >
                  {notesLoading
                    ? "Creating your notes..."
                    : "Generate Notes ✨"}
                </button>
              </div>

              {notesLoading && (
                <div className="glass rounded-2xl p-5 mt-8 text-purple-300">
                  Creating and organizing your study notes...
                </div>
              )}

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
                  Meet your personal AI mentor. Ask questions,
                  understand difficult topics, and explore new
                  ideas at your own pace.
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
                      type="button"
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
                          type="button"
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
                onChange={(event) =>
                  setInput(event.target.value)
                }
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
