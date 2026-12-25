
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

/* Removes currency symbols and converts common LaTeX into readable text. */
function formatStudyNotes(text: string): string {
  return text
    .replace(/\u0024/g, "")
    .replace(/\\\(/g, "")
    .replace(/\\\)/g, "")
    .replace(/\\\[/g, "")
    .replace(/\\\]/g, "")
    .replace(/\\left/g, "")
    .replace(/\\right/g, "")
    .replace(/\\text\{([^{}]*)\}/g, (_match, content) => content)
    .replace(/\\mathrm\{([^{}]*)\}/g, (_match, content) => content)
    .replace(/\\mathbf\{([^{}]*)\}/g, (_match, content) => content)
    .replace(
      /\\frac\{([^{}]*)\}\{([^{}]*)\}/g,
      (_match, numerator, denominator) => `(${numerator} / ${denominator})`
    )
    .replace(
      /\\sqrt\{([^{}]*)\}/g,
      (_match, content) => `√(${content})`
    )
    .replace(/\\times/g, "×")
    .replace(/\\cdot/g, "·")
    .replace(/\\div/g, "÷")
    .replace(/\\approx/g, "≈")
    .replace(/\\neq/g, "≠")
    .replace(/\\leq/g, "≤")
    .replace(/\\geq/g, "≥")
    .replace(/\\pi/g, "π")
    .replace(/\\theta/g, "θ")
    .replace(/\\alpha/g, "α")
    .replace(/\\beta/g, "β")
    .replace(/\\Delta/g, "Δ")
    .replace(/\\delta/g, "δ")
    .replace(/\\mu/g, "μ")
    .replace(/\\lambda/g, "λ")
    .replace(/\\infty/g, "∞")
    .replace(/\\degree/g, "°")
    .replace(/\\,/g, " ")
    .replace(/\\;/g, " ")
    .replace(/\\!/g, "")
    .replace(/\\_/g, "_")
    .replace(/\\\\/g, "\n")
    .replace(/\\%/g, "%")
    .trim();
}

function buildNotesPrompt(topic: string): string {
  return `Create accurate, detailed, well-organized study notes on: ${topic}.

GENERAL RULES — APPLY TO EVERY SUBJECT:

1. Use scientifically, mathematically, historically, and factually correct information.
2. Explain concepts at the appropriate school level.
3. Never invent facts, formulas, calculations, dates, quotations, or misleading analogies.
4. Explain complex terms in simple language.
5. Include accurate definitions, examples, and important points.
6. Explain every important formula and define its symbols.
7. Clearly distinguish established facts from simplified explanations.
8. Use headings, bullet points, and a short summary.
9. Include a section called "Common Mistakes to Avoid".
10. If a detail is uncertain, say so rather than guessing.
11. Do not create tables. Present comparisons as clearly labelled bullet points.
12. Include a "Common Misconceptions" section when relevant.
13. Never present a simplified explanation as a complete scientific mechanism.
14. Adapt examples, terminology, explanations, and difficulty to the requested subject.
15. Do not include unrelated subject-specific information.
16. Do not repeat the same point unnecessarily.
17. Use examples that are relevant to the topic.
18. Make the notes useful for understanding as well as exam revision.

ABSOLUTE NO-DOLLAR-SYMBOL RULE:

1. Never output the dollar character.
2. This rule applies to every subject, including mathematics, physics, chemistry, biology, history, geography, economics, and computer science.
3. Never use dollar signs as mathematical formatting delimiters.
4. Never use dollar signs for currency examples.
5. Write US currency as USD or US dollars.
6. Write Indian currency as INR or Indian rupees.
7. Never wrap equations, formulas, variables, numbers, or expressions in currency symbols.
8. Write mathematical expressions in readable plain text.
9. Use symbols such as ×, ÷, +, −, =, √ and π directly where appropriate.
10. Write fractions as (numerator / denominator).
11. Write units normally, such as 9.8 m/s².
12. Before responding, check the entire answer and remove every occurrence of the prohibited currency character.

MATHEMATICAL ACCURACY RULES — APPLY WHEN THE TOPIC INVOLVES MATHEMATICS:

1. Verify every mathematical definition, formula, calculation, and worked example.
2. Show calculations step by step.
3. Clearly distinguish equations from inequalities.
4. When multiplying or dividing an inequality by a negative number, reverse the inequality sign. Do not apply this rule to equations.
5. For linear equations in one variable, use an appropriate form such as ax + b = 0.
6. For linear equations in two variables, explain forms such as Ax + By = C.
7. Explain zero-coefficient cases correctly: 0x = 5 has no solution, while 0x = 0 has infinitely many solutions.
8. Never include contradictory explanations or incorrect examples.
9. Adapt mathematical explanations to the student's school level.
10. Verify the final answers of all worked examples.
11. Clearly distinguish linear equations in one variable from linear equations in two variables. Do not describe the solution of every one-variable linear equation as a straight line.
12. For no-solution cases, use a false statement such as 5 = 8, never a true statement such as 5 = 5.
13. Verify that every mathematical explanation is logically consistent with its example.

SCIENCE ACCURACY RULES:

1. Use correct scientific terminology.
2. Explain mechanisms in a logical sequence.
3. Include units with physical quantities.
4. Distinguish hypotheses, theories, laws, observations, and established facts correctly.
5. Do not confuse correlation with causation.
6. Do not present simplified scientific models as the complete real-world mechanism.
7. Check equations, chemical formulas, and units carefully.

PHYSICS RULES:

1. Define every physical quantity and its SI unit.
2. Explain the meaning of each symbol in equations.
3. Distinguish scalar and vector quantities when relevant.
4. Show the formula, substitution, calculation, and final answer in numerical problems.
5. Check dimensions and units in calculations.
6. Do not confuse mass with weight, speed with velocity, or distance with displacement.

CHEMISTRY RULES:

Apply these rules whenever the requested topic involves chemistry.

1. Write chemical formulas correctly, including subscripts and ionic charges.
2. Balance chemical equations whenever required.
3. Distinguish atoms, molecules, ions, elements, compounds, and mixtures accurately.
4. Use correct chemical names, symbols, and terminology.
5. Explain reaction conditions when relevant.
6. Never invent chemical reactions, properties, experimental results, or numerical values.
7. Explain ionic, covalent, and metallic bonding accurately.
8. Describe ionic bonding as electrostatic attraction between oppositely charged ions. Electron transfer is an introductory model for explaining ion formation, not a complete description of an ionic solid.
9. Explain covalent bonding as electron-pair sharing between atoms.
10. Explain metallic bonding using the attraction between positive metal ion cores and delocalised electrons. Clarify that positive metal ion cores contain nuclei and inner-shell electrons, not bare nuclei.
11. Identify the electron-sea model as a simplified model of metallic bonding.
12. Define electronegativity as an atom's ability to attract shared electrons in a chemical bond.
13. Explain that electronegativity differences provide a useful indication of bond polarity, but numerical cutoffs are approximate rather than universal laws.
14. Distinguish bond polarity from molecular polarity.
15. Determine molecular polarity using both bond dipoles and molecular geometry.
16. Explain dipole cancellation accurately. For example, CO2 has polar C=O bonds but is nonpolar overall because its linear geometry causes the bond dipoles to cancel.
17. Explain the octet rule as a useful guideline, not a universal law.
18. Explain the duet rule accurately: hydrogen can achieve a stable duet, while helium already has a filled first shell.
19. Distinguish different octet-rule exceptions:
    - Incomplete octets: examples include BeCl2 and BF3.
    - Odd-electron species: examples include NO and NO2.
    - Expanded-octet representations: examples include PCl5 and SF6 in introductory Lewis structures. Explain that these are conventional models and do not imply ordinary occupation of atomic d orbitals.
20. Do not incorrectly classify lithium and beryllium as elements that follow the hydrogen and helium duet rule.
21. When drawing or explaining Lewis structures, check the total valence-electron count, bonding pairs, lone pairs, formal charges, and relevant exceptions.
22. Explain ionic compounds using charge balance. Verify that the total positive and negative charges cancel in every formula.
23. Explain that ionic solids such as sodium chloride form extended three-dimensional ionic lattices rather than isolated NaCl molecules.
24. Explain bond formation using potential energy correctly:
    - Atoms far apart have a reference potential energy.
    - As atoms approach, attractive interactions initially lower potential energy.
    - The minimum of the potential-energy curve corresponds to the equilibrium bond length.
    - At shorter distances, strong repulsive interactions cause potential energy to increase.
25. Distinguish bond length from bond energy. Bond length is the equilibrium internuclear distance; bond energy describes the energy associated with breaking a bond.
26. Explain that forming a stable bond releases energy, while breaking a bond requires energy input.
27. Distinguish bond dissociation enthalpy from average bond enthalpy when relevant.
28. Do not claim that intermolecular forces are always a fixed percentage of chemical bond strength.
29. Explain electron affinity as the energy change associated with adding an electron to a gaseous atom. State the sign convention and avoid claiming that every electron-addition process releases energy.
30. Explain electrostatic interactions correctly: opposite charges attract and like charges repel. In ionic lattices, consider both attractive and repulsive interactions.
31. Distinguish intramolecular chemical bonds from intermolecular forces.
32. Explain graphite and diamond using their different bonding structures:
    - Diamond has a three-dimensional covalent network and generally does not conduct electricity.
    - Graphite has layers of covalently bonded carbon atoms with delocalised electrons that allow electrical conduction.
33. Use accurate examples such as NaCl, MgO, H2O, CO2, NH3, BF3, and CH4 when relevant.
34. Check every chemical formula, charge, subscript, equation, and example before presenting the notes.
35. Do not replace chemical symbols, arrows, or mathematical notation with unexplained words.
36. Use clean Markdown and readable chemical notation.
37. Clearly distinguish introductory textbook models from more complete scientific descriptions.

BIOLOGY RULES:

1. Use correct biological terminology.
2. Explain processes in their correct sequence.
3. Distinguish structures, functions, and mechanisms.
4. Do not present simplified explanations as complete biological mechanisms.
5. Check that examples and descriptions are biologically accurate.

PHOTOSYNTHESIS AND PLANT BIOLOGY RULES:

Apply these additional rules only when the requested topic is photosynthesis or a closely related plant biology topic.

1. Explain that light can come from sunlight or a suitable artificial source; it does not have to be direct sunlight.
2. Explain that the Calvin cycle uses ATP and NADPH to produce G3P, which can be used to make glucose and other carbohydrates. Do not claim it directly produces glucose.
3. Explain that the oxygen released during photosynthesis comes from water, not carbon dioxide.
4. Explain that plants perform both photosynthesis and cellular respiration.
5. Distinguish between glucose used in cellular processes and starch used for storage.
6. Label the overall photosynthesis equation as a simplified summary.
7. Explain that chlorophyll absorbs red and blue light most strongly. It reflects and transmits much of the green light.
8. Explain that sucrose is a major sugar used for transport, while starch is used for storage.
9. When explaining the Calvin cycle, state that two net G3P molecules, each containing three carbon atoms, provide the six carbon atoms needed to synthesize one glucose molecule through subsequent metabolic steps. Do not imply that the two G3P molecules combine directly.
10. Explain that plants perform cellular respiration during both daytime and nighttime. Photosynthesis generally requires light.
11. Explain that suitable artificial light can support photosynthesis. Its effectiveness depends on light intensity, light spectrum, and exposure duration.

HISTORY RULES:

1. Use accurate dates, names, places, and chronology.
2. Distinguish historical facts from interpretations and opinions.
3. Explain causes, events, and consequences separately.
4. Avoid presenting disputed interpretations as universally accepted facts.
5. Do not invent quotations or historical details.

GEOGRAPHY RULES:

1. Use accurate place names and geographical terminology.
2. Distinguish physical geography from human geography.
3. Explain processes such as erosion, weathering, climate, and population change correctly.
4. Use correct units and geographical comparisons.

ECONOMICS RULES:

1. Define economic terms clearly.
2. Distinguish facts, models, assumptions, and opinions.
3. Explain cause-and-effect relationships carefully.
4. Use USD, INR, or written currency names instead of the prohibited currency character.
5. Avoid presenting simplified economic models as universal rules.

COMPUTER SCIENCE RULES:

1. Explain programming concepts accurately.
2. Use valid syntax when showing code.
3. Clearly identify the programming language used in each code example.
4. Explain what code does, not just what to type.
5. Do not silently change the meaning of code examples.
6. Preserve important programming symbols and syntax.

LANGUAGE AND LITERATURE RULES:

1. Use correct grammar and spelling.
2. Explain vocabulary and literary terms clearly.
3. Distinguish literal meaning from figurative meaning.
4. Do not invent quotations or attribute words to authors without certainty.
5. Explain literary interpretations as interpretations, not unquestionable facts.

FINAL FORMATTING AND ACCURACY CHECK:

- Follow all general rules for every subject.
- Follow mathematical accuracy rules whenever the topic involves mathematics.
- Follow the relevant subject-specific rules.
- Follow chemistry-specific rules only for chemistry topics.
- Follow photosynthesis-specific rules only for photosynthesis and closely related plant biology.
- Use clean Markdown.
- Use clear headings and properly organized bullet points.
- Do not create Markdown tables.
- Keep explanations accurate, readable, and appropriate for the student's level.
- Check every example and calculation.
- Check that the prohibited currency character does not appear anywhere in the final answer.
- Return the study notes directly, without unnecessary introductory conversation.`;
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

      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content:
            typeof data.reply === "string"
              ? data.reply
              : "The AI returned an unexpected response.",
        },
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
      // Build the prompt once and validate its length before sending.
      const prompt = buildNotesPrompt(notesTopic.trim());

      if (prompt.length > 30000) {
        throw new Error(
          "Your notes request is too long. Please shorten the topic."
        );
      }

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],
          learningMode: "Learn Mode",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not generate notes.");
      }

      if (typeof data.reply !== "string") {
        throw new Error("The AI returned an unexpected response.");
      }

      setGeneratedNotes(formatStudyNotes(data.reply));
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

    recognition.onerror = () => {
      setListening(false);
      alert("Voice input could not start. Please try again.");
    };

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

  function startNewConversation() {
    setMessages([]);
    setInput("");
    setActiveTool("AI Study Mentor");
    setLearningMode("Learn Mode");
    setSidebarOpen(false);
    setNotesTopic("");
    setGeneratedNotes("");
    setNotesLoading(false);
  }

  const learningTools = [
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
  ];

  const modes = [
    "Learn Mode",
    "Practice Mode",
    "Exam Mode",
    "Revision Mode",
  ];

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
            <p className="text-xs text-gray-400">Learn. Grow. Achieve.</p>
          </div>
        </div>

        <button
          type="button"
          onClick={startNewConversation}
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
            {learningTools.map((tool) => {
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
            {modes.map((mode) => (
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
                  Turn any topic into organized, easy-to-understand study
                  notes.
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
                  type="button"
                  onClick={generateNotes}
                  disabled={notesLoading || !notesTopic.trim()}
                  className="mt-4 px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 font-semibold"
                >
                  {notesLoading
                    ? "Creating your notes..."
                    : "Generate Notes ✨"}
                </button>
              </div>

              {notesLoading && (
                <div className="glass rounded-xl p-4 mt-6 text-sm text-purple-300">
                  Preparing your study notes...
                </div>
              )}

              {generatedNotes && (
                <div className="glass rounded-2xl p-6 mt-8">
                  <h3 className="text-xl font-bold mb-5 text-purple-300">
                    Your Study Notes
                  </h3>

                  <div className="prose prose-invert max-w-none">
                    <ReactMarkdown>
                      {generatedNotes}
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
                  <span className="gradient-text">Dream bigger.</span>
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
                        <ReactMarkdown>{message.content}</ReactMarkdown>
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
