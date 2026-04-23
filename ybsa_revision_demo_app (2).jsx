import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock3,
  Crown,
  Flag,
  Home,
  LayoutGrid,
  Menu,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";

const EXAM_DURATION_SECONDS = 40 * 60;

const QUESTIONS = [
  {
    id: 1,
    topic: "Client Care & Consultation",
    question: "A client's signature is required on a consultation record to:",
    options: [
      "Agree the purchase of products",
      "Comply with health and safety",
      "Gain approval and consent",
      "Receive promotional materials",
    ],
    answer: 2,
  },
  {
    id: 2,
    topic: "Professional Practice",
    question: "Identify the effective time management strategy:",
    options: [
      "Aim to work independently",
      "Always avoid multi-tasking",
      "Make time for others a priority",
      "Plan important duties daily",
    ],
    answer: 3,
  },
  {
    id: 3,
    topic: "Client Care & Consultation",
    question:
      "How should a busy nail technician proceed if a client arrives ten minutes late for a pedicure service?",
    options: [
      "Ask the client if they are happy with a reduced service time",
      "Inform the client that they cannot receive the service and rebook",
      "Reduce the next client’s appointment time by ten minutes",
      "Reschedule other client appointments to accommodate this",
    ],
    answer: 0,
  },
  {
    id: 4,
    topic: "Health, Safety & Hygiene",
    question:
      "It is important that a nail technician removes their own rings and bracelets prior to a manicure service to:",
    options: [
      "Eliminate the possibility of an electric shock",
      "Ensure that the jewellery is stored safely",
      "Prevent the transfer of micro-organisms",
      "Protect the jewellery from tarnishing or damage",
    ],
    answer: 2,
  },
  {
    id: 5,
    topic: "Professional Practice",
    question: "It is important that a nail technician completes regular CPD to:",
    options: [
      "Become more effective in the workplace",
      "Command higher service charges for the nail salon",
      "Decrease the cost of their professional insurance",
      "Guarantee an increased salary in the future",
    ],
    answer: 0,
  },
  {
    id: 6,
    topic: "Professional Practice",
    question: "How can a nail salon comply with the Equality Act?",
    options: [
      "Ensure products are of a satisfactory quality and are fit for purpose",
      "Ensure that the salon's advertising materials are not discriminative",
      "Train staff on correctly handling clients’ personal information",
      "Upskill all staff to offer current and competitive nail services",
    ],
    answer: 1,
  },
  {
    id: 7,
    topic: "Aftercare & Retail",
    question: "The longevity of nail enhancements can be increased at home by:",
    options: [
      "Applying a nail strengthener daily",
      "Avoiding the use of nails as tools",
      "Reducing nail length with scissors",
      "Using oil-based hand products",
    ],
    answer: 1,
  },
  {
    id: 8,
    topic: "Professional Practice",
    question: "Which of the following is a key principle of GDPR?",
    options: [
      "All data should be updated every five years",
      "Collected data can be used for alternative purposes",
      "Indefinite storage time of personal data is permitted",
      "Personal data is processed fairly with transparency",
    ],
    answer: 3,
  },
  {
    id: 9,
    topic: "Service Knowledge",
    question:
      "The use of thermal mitts during a manicure service is most beneficial for a client with:",
    options: ["Arthritic joints", "Nail furrows", "Oily skin", "Pitted nails"],
    answer: 0,
  },
  {
    id: 10,
    topic: "Professional Practice",
    question: "A well-maintained reception area is most important for:",
    options: [
      "Alerting the nail technician of the client's arrival",
      "Creating a positive impression of the nail salon",
      "Ensuring the correct service times are allocated",
      "Responding professionally to all client enquiries",
    ],
    answer: 1,
  },
  {
    id: 11,
    topic: "Client Care & Consultation",
    question: "Identify the advantage of verbal communication:",
    options: [
      "Can be used in case of legal action",
      "Creates a record of evidence",
      "Feedback from the client can be quick",
      "Gives the receiver time to think",
    ],
    answer: 2,
  },
  {
    id: 12,
    topic: "Client Care & Consultation",
    question: "What action should a nail technician take when providing a nail service to a minor?",
    options: [
      "Ensure that the parent/guardian is present throughout",
      "Proceed with the planned nail service as normal",
      "Refer the minor to another nail technician for the service",
      "Request that the parent/guardian wait in the reception area",
    ],
    answer: 0,
  },
  {
    id: 13,
    topic: "Service Knowledge",
    question: "At which angle should a nail file be held when filing the free edge?",
    options: ["25°", "45°", "65°", "85°"],
    answer: 1,
  },
  {
    id: 14,
    topic: "Health, Safety & Hygiene",
    question:
      "Select the hygiene method that destroys all micro-organisms and their resistant spores:",
    options: ["Cleansing", "Disinfecting", "Sanitising", "Sterilising"],
    answer: 3,
  },
  {
    id: 15,
    topic: "Health, Safety & Hygiene",
    question: "Manufacturer’s instructions should be followed when using a UV lamp to:",
    options: [
      "Avoid adverse reactions",
      "Increase salon profits",
      "Prevent contra-indications",
      "Reduce the service time",
    ],
    answer: 0,
  },
  {
    id: 16,
    topic: "Health, Safety & Hygiene",
    question:
      "Select the parasitic infestation that can be transferred through direct contact:",
    options: ["Impetigo", "Paronychia", "Ringworm", "Scabies"],
    answer: 3,
  },
  {
    id: 17,
    topic: "Professional Practice",
    question: "To demonstrate sustainable working practices a nail salon should:",
    options: [
      "Buy smaller quantities of stock more regularly",
      "Only purchase single use plastics",
      "Purchase refillable product packaging",
      "Use disposable items wherever possible",
    ],
    answer: 2,
  },
  {
    id: 18,
    topic: "Health, Safety & Hygiene",
    question:
      "It is important when setting up for a nail service to place equipment close by to:",
    options: [
      "Avoid the nail technician having to leave the room",
      "Comply with environmental protection guidelines",
      "Minimise the risk of accidental injury to the client",
      "Prevent the nail technician from over-reaching",
    ],
    answer: 3,
  },
  {
    id: 19,
    topic: "Health, Safety & Hygiene",
    question:
      "Portable appliance testing should be carried out on electrical salon equipment every:",
    options: ["3 months", "6 months", "12 months", "18 months"],
    answer: 2,
  },
  {
    id: 20,
    topic: "Client Care & Consultation",
    question: "The main benefit of using open questions within the consultation process is to:",
    options: [
      "Gain a short response from the client",
      "Gain a yes or no answer from the client",
      "Gain information from the client quickly",
      "Gain more information from the client",
    ],
    answer: 3,
  },
  {
    id: 21,
    topic: "Health, Safety & Hygiene",
    question: "Which of the following contra-actions may be caused by cuticle remover?",
    options: ["Dehydrated skin", "Nail discolouration", "Ridged nails", "Skin irritation"],
    answer: 3,
  },
  {
    id: 22,
    topic: "Anatomy & Physiology",
    question:
      "Select the muscle that is situated in the lower arm and assists in the movement of the wrist:",
    options: [
      "Abductor digiti minimi",
      "Abductor pollicis longus",
      "Extensor carpi ulnaris",
      "Flexor digitorum superficialis",
    ],
    answer: 2,
  },
  {
    id: 23,
    topic: "Anatomy & Physiology",
    question: "Which of the following vessels supply blood to the hand?",
    options: ["Cephalic vein", "Radial artery", "Tibial artery", "Ulnar vein"],
    answer: 1,
  },
  {
    id: 24,
    topic: "Service Knowledge",
    question: "A foot rasp is used during a pedicure service to:",
    options: ["Clean the feet", "Nourish the cuticle", "Remove hard skin", "Shorten the nail length"],
    answer: 2,
  },
  {
    id: 25,
    topic: "Service Knowledge",
    question: "When using a nail buffer, the nail technician should:",
    options: [
      "Buff from the base of the nail to the free edge",
      "Buff from the free edge of the nail to the cuticle",
      "Buff in both directions across the nail plate",
      "Buff the nail plate slowly from side to side",
    ],
    answer: 0,
  },
  {
    id: 26,
    topic: "Anatomy & Physiology",
    question: "How many bones make up the tarsals?",
    options: ["5", "7", "9", "11"],
    answer: 1,
  },
  {
    id: 27,
    topic: "Anatomy & Physiology",
    question: "The purpose of the nail matrix is to:",
    options: ["Create new cells", "Guide the nail plate", "Prevent bacterial growth", "Provide nourishment"],
    answer: 0,
  },
  {
    id: 28,
    topic: "Nail Conditions",
    question: "The use of a nail strengthener will help to improve:",
    options: ["Blue nails", "Brittle nails", "Bruised nails", "Pitted nails"],
    answer: 1,
  },
  {
    id: 29,
    topic: "Service Knowledge",
    question: "Which tool can be used to clean under the free edge?",
    options: ["Cuticle knife", "Emery board", "Orange stick", "Plastic spatula"],
    answer: 2,
  },
  {
    id: 30,
    topic: "Nail Conditions",
    question: "Select the nail condition that can be improved with the use of a nail buffer:",
    options: ["Bitten", "Dehydrated", "Misshapen", "Ridged"],
    answer: 3,
  },
  {
    id: 31,
    topic: "Service Knowledge",
    question: "Which of the following skin types would benefit most from a foot mask and thermal boots?",
    options: ["Dry", "Normal", "Oily", "Sensitive"],
    answer: 0,
  },
  {
    id: 32,
    topic: "Professional Practice",
    question: "A benefit of using an online booking system is:",
    options: [
      "It does not require an internet connection",
      "It offers a personalised client experience",
      "The system is accessible at all times",
      "The system is low cost to purchase",
    ],
    answer: 2,
  },
  {
    id: 33,
    topic: "Product Knowledge",
    question: "Which nail product provides a high-gloss shine and protects a gel polish application?",
    options: ["Activator", "Primer", "Solvent", "Topcoat"],
    answer: 3,
  },
  {
    id: 34,
    topic: "Product Knowledge",
    question: "Select the definition of the term capping:",
    options: [
      "Bevelling the free edge of the nail",
      "Hardening of the gel formulation",
      "Sealing the free edge with gel",
      "Smoothing out the surface of the nail",
    ],
    answer: 2,
  },
  {
    id: 35,
    topic: "Nail Art",
    question: "The nail art method achieved when two or more colours are swirled together is:",
    options: ["Dotting", "Marbling", "Stamping", "Stencilling"],
    answer: 1,
  },
  {
    id: 36,
    topic: "Nail Art",
    question: "Two products required for a foil nail art technique with embellishments are:",
    options: [
      "Acrylic paint and glitter",
      "Adhesive and flat stones",
      "Rhinestones and sponges",
      "Transfers and tape",
    ],
    answer: 1,
  },
  {
    id: 37,
    topic: "Product Knowledge",
    question:
      "What is the most suitable file to smooth the surface of artificial nails prior to the application of gel polish?",
    options: ["80 grit", "100 grit", "180 grit", "240 grit"],
    answer: 3,
  },
  {
    id: 38,
    topic: "Product Knowledge",
    question:
      "Which of the following forms the chemical composition of a liquid and powder nail enhancement system?",
    options: ["Acetate", "Dehydrator", "Oligomer", "Polymer"],
    answer: 3,
  },
  {
    id: 39,
    topic: "Product Knowledge",
    question:
      "Select how to adapt an acrylic nail enhancement service for a client with spoon shaped nails:",
    options: [
      "Cut out contact area of the tip and attach at a downward angle",
      "File the sides of tip to fit snugly to the sidewalls and attach to the nail",
      "Fill in the irregular shape with product to create a natural shape",
      "Leave contact area of the tip intact and attach at an upward angle",
    ],
    answer: 0,
  },
  {
    id: 40,
    topic: "Service Knowledge",
    question: "The most efficient way of repairing a split in a natural nail is to apply:",
    options: [
      "A nail strengthening treatment",
      "A silk wrap to the nail plate",
      "An artificial tip to the natural nail",
      "Several layers of thick base coat",
    ],
    answer: 1,
  },
];

const LETTERS = ["A", "B", "C", "D"];

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = Math.max(totalSeconds % 60, 0)
    .toString()
    .padStart(2, "0");
  return `${mins}:${secs}`;
}

function topicBreakdown(answers) {
  const map = new Map();
  QUESTIONS.forEach((q, index) => {
    const record = map.get(q.topic) || { total: 0, correct: 0 };
    record.total += 1;
    if (answers[index] === q.answer) record.correct += 1;
    map.set(q.topic, record);
  });
  return Array.from(map.entries())
    .map(([topic, stats]) => ({ topic, ...stats }))
    .sort((a, b) => b.total - a.total);
}

function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#d7bf9a]/40 bg-[#131313] text-[#d9b98a] shadow-[0_8px_30px_rgba(0,0,0,0.25)]">
        <div className="font-serif text-lg tracking-tight leading-none text-center">
          <div>YB</div>
          <div>SA</div>
        </div>
      </div>
      <div>
        <div className="font-serif text-[18px] leading-[1.05] tracking-wide text-[#fff8ef]">
          Your Beauty
          <br />
          Salon Academy
        </div>
        <div className="mt-1 text-[10px] uppercase tracking-[0.35em] text-[#c9a46b]">
          Professional Revision App
        </div>
      </div>
    </div>
  );
}

function MobileShell({ children }) {
  return (
    <div className="mx-auto w-[390px] max-w-full overflow-hidden rounded-[34px] border border-white/10 bg-[#0e0e0f] shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
      <div className="flex items-center justify-between px-6 pt-4 text-[12px] text-white/90">
        <span>9:41</span>
        <div className="flex items-center gap-1.5">
          <div className="h-2.5 w-4 rounded-sm border border-white/70" />
          <div className="h-2.5 w-2 rounded-full bg-white/80" />
          <div className="h-2.5 w-6 rounded-sm bg-white/85" />
        </div>
      </div>
      <div className="min-h-[780px] bg-[radial-gradient(circle_at_top_left,_rgba(217,185,138,0.18),_transparent_28%),linear-gradient(180deg,#161618_0%,#101011_40%,#0a0a0b_100%)]">
        {children}
      </div>
    </div>
  );
}

function SplashScreen({ onEnter }) {
  return (
    <MobileShell>
      <div className="relative flex min-h-[780px] flex-col justify-between px-7 pb-8 pt-8">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, rgba(233,210,176,0.45), transparent 20%), radial-gradient(circle at 80% 70%, rgba(204,160,90,0.28), transparent 24%)" }} />
        <div className="relative z-10 flex items-center justify-between">
          <BrandMark />
          <div className="rounded-full border border-[#c9a46b]/35 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-[#dec8a6]">
            Demo
          </div>
        </div>

        <div className="relative z-10 mt-10 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#c9a46b]/25 bg-[#1b1b1d]/80 px-3 py-1.5 text-[11px] uppercase tracking-[0.28em] text-[#d2b180]">
            <Sparkles className="h-3.5 w-3.5" />
            High-End Exam Revision
          </div>
          <div>
            <h1 className="font-serif text-[40px] leading-[0.95] text-[#fff8ef]">
              Nail Services
              <br />
              Technician
            </h1>
            <p className="mt-4 max-w-[300px] text-sm leading-6 text-white/70">
              Corporate-branded mobile revision for Your Beauty Salon Academy, designed to feel premium, focused, and exam-ready.
            </p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.06),rgba(201,164,107,0.08))] p-5 backdrop-blur-sm">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.26em] text-[#caa469]">
                  Revision Mode
                </div>
                <div className="mt-2 font-serif text-2xl text-[#fff8ef]">40 Questions</div>
              </div>
              <div className="rounded-2xl bg-[#c9a46b]/15 p-3 text-[#e8c99c]">
                <Trophy className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center">
              {[
                ["Timed", "40 min"],
                ["Answers", "At the end"],
                ["Style", "Luxury UI"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-white/5 p-3">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-white/45">{label}</div>
                  <div className="mt-1 text-sm font-medium text-white/90">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 space-y-4">
          <button
            onClick={onEnter}
            className="flex w-full items-center justify-between rounded-[22px] bg-[linear-gradient(135deg,#e6cc9f,#c79e62)] px-5 py-4 text-[#181410] shadow-[0_18px_60px_rgba(201,164,107,0.35)] transition hover:scale-[1.01]"
          >
            <span>
              <span className="block font-serif text-xl">Start Demo</span>
              <span className="block text-xs uppercase tracking-[0.2em] text-black/65">
                Open branded experience
              </span>
            </span>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black/10">
              <ArrowRight className="h-5 w-5" />
            </span>
          </button>
          <p className="text-center text-xs text-white/45">Designed as a premium phone-first revision concept.</p>
        </div>
      </div>
    </MobileShell>
  );
}

function HomeScreen({ onStart, bestScore }) {
  const completion = Math.round((34 / QUESTIONS.length) * 100);

  return (
    <MobileShell>
      <div className="px-6 pb-6 pt-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-xs text-white/55">Welcome back</div>
            <div className="mt-1 flex items-center gap-2 text-sm font-medium text-[#f5ebdd]">
              Future Nail Pro
              <Crown className="h-4 w-4 text-[#d2ad78]" />
            </div>
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 p-2 text-white/70">
            <Menu className="h-4 w-4" />
          </div>
        </div>

        <div className="mt-6 flex items-start justify-between gap-4">
          <div>
            <h2 className="font-serif text-[34px] leading-[0.95] text-[#fff8ef]">
              Nail Services
              <br />
              Technician
            </h2>
            <p className="mt-3 max-w-[200px] text-sm leading-6 text-white/60">
              A refined mock test experience for mobile revision with answers revealed only after submission.
            </p>
          </div>
          <div className="h-24 w-20 rounded-[22px] border border-[#e3c9a2]/20 bg-[linear-gradient(180deg,rgba(255,255,255,0.10),rgba(201,164,107,0.06))]" />
        </div>

        <div className="mt-6 rounded-[28px] border border-white/10 bg-[#f7f2ea] p-5 text-[#201912] shadow-[0_15px_60px_rgba(0,0,0,0.22)]">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-[#ead8bf] p-3 text-[#7e5931]">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <div className="font-semibold">Knowledge Exam</div>
                <div className="text-xs uppercase tracking-[0.18em] text-[#8f7453]">40 Questions • Revision Mode</div>
              </div>
            </div>
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-[6px] border-[#cfab77] text-sm font-semibold text-[#6b4d2d]">
              {completion}%
            </div>
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-[#745939]">Questions available</span>
                <span className="font-semibold">40 / 40</span>
              </div>
              <div className="h-2 rounded-full bg-[#e8dbc9]">
                <div className="h-2 rounded-full bg-[linear-gradient(90deg,#d9b98a,#bd8d4d)]" style={{ width: "100%" }} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-white p-4">
                <div className="text-xs uppercase tracking-[0.18em] text-[#8a6c45]">Estimated time</div>
                <div className="mt-2 flex items-center gap-2 font-medium">
                  <Clock3 className="h-4 w-4 text-[#b8884e]" /> 40 mins
                </div>
              </div>
              <div className="rounded-2xl bg-white p-4">
                <div className="text-xs uppercase tracking-[0.18em] text-[#8a6c45]">Best score</div>
                <div className="mt-2 flex items-center gap-2 font-medium">
                  <Award className="h-4 w-4 text-[#b8884e]" /> {bestScore ? `${bestScore}/40` : "Not set"}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          <button
            onClick={onStart}
            className="flex w-full items-center justify-between rounded-[22px] border border-[#d2aa73]/30 bg-[linear-gradient(135deg,#1d1d1f,#101011)] px-5 py-4 text-left shadow-[0_16px_60px_rgba(0,0,0,0.35)]"
          >
            <div>
              <div className="font-serif text-xl text-[#fff8ef]">Start Mock Test</div>
              <div className="mt-1 text-xs uppercase tracking-[0.2em] text-[#c9a46b]">Simulate the real exam experience</div>
            </div>
            <div className="rounded-full bg-[#c9a46b]/15 p-3 text-[#e0bf91]">
              <ArrowRight className="h-5 w-5" />
            </div>
          </button>

          <div className="rounded-[22px] border border-white/10 bg-white/5 px-5 py-4">
            <div className="font-medium text-[#f6eee4]">Study by Topic</div>
            <div className="mt-1 text-sm text-white/55">Client care, hygiene, anatomy, product knowledge, nail art and more.</div>
          </div>

          <div className="rounded-[22px] border border-white/10 bg-white/5 px-5 py-4">
            <div className="font-medium text-[#f6eee4]">Review Previous Results</div>
            <div className="mt-1 text-sm text-white/55">See where learners lose marks and build confidence over time.</div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-around rounded-[22px] border border-white/10 bg-black/20 px-4 py-3 text-white/70">
          <NavItem icon={Home} label="Home" active />
          <NavItem icon={BookOpen} label="Study" />
          <NavItem icon={LayoutGrid} label="Mock Test" />
          <NavItem icon={Award} label="Results" />
          <NavItem icon={Menu} label="More" />
        </div>
      </div>
    </MobileShell>
  );
}

function NavItem({ icon: Icon, label, active = false }) {
  return (
    <div className={`flex flex-col items-center gap-1 text-[10px] ${active ? "text-[#d8b480]" : "text-white/55"}`}>
      <Icon className="h-4 w-4" />
      <span>{label}</span>
    </div>
  );
}

function QuizScreen({
  currentIndex,
  answers,
  flagged,
  timeLeft,
  onSelect,
  onPrev,
  onNext,
  onToggleFlag,
  onFinish,
}) {
  const q = QUESTIONS[currentIndex];
  const isLast = currentIndex === QUESTIONS.length - 1;
  const progress = ((currentIndex + 1) / QUESTIONS.length) * 100;
  const selected = answers[currentIndex];

  return (
    <MobileShell>
      <div className="px-5 pb-5 pt-4">
        <div className="flex items-center justify-between text-white">
          <button className="rounded-full border border-white/10 bg-white/5 p-2">
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="text-sm text-white/85">Question {currentIndex + 1} of {QUESTIONS.length}</div>
          <button onClick={onToggleFlag} className={`rounded-full border p-2 ${flagged[currentIndex] ? "border-[#d7b27b] bg-[#d7b27b]/15 text-[#e7c99e]" : "border-white/10 bg-white/5 text-white/70"}`}>
            <Flag className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-[linear-gradient(90deg,#e3c79a,#bf8b48)]" style={{ width: `${progress}%` }} />
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="rounded-full border border-[#d0a872]/20 bg-[#d0a872]/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.24em] text-[#ddb984]">
            {q.topic}
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/80">
            <Clock3 className="h-4 w-4 text-[#d6b07a]" /> {formatTime(timeLeft)}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={q.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.18 }}
            className="mt-5 rounded-[30px] border border-white/10 bg-[#f8f3eb] p-5 text-[#1e1813] shadow-[0_20px_70px_rgba(0,0,0,0.24)]"
          >
            <div className="font-serif text-[26px] leading-[1.08]">{q.question}</div>

            <div className="mt-6 space-y-3">
              {q.options.map((option, idx) => {
                const chosen = selected === idx;
                return (
                  <button
                    key={option}
                    onClick={() => onSelect(currentIndex, idx)}
                    className={`flex w-full items-start gap-4 rounded-[22px] border p-4 text-left transition ${
                      chosen
                        ? "border-[#c79b61] bg-[#f2e3ce] shadow-[0_10px_25px_rgba(199,155,97,0.18)]"
                        : "border-[#e5d6c4] bg-white hover:border-[#d7b27b]/60"
                    }`}
                  >
                    <div className={`mt-0.5 flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${chosen ? "bg-[#b98748] text-white" : "bg-[#ecdcc9] text-[#815e37]"}`}>
                      {LETTERS[idx]}
                    </div>
                    <div className="text-[15px] leading-6">{option}</div>
                  </button>
                );
              })}
            </div>

            <button
              onClick={onToggleFlag}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-[18px] border border-[#dcc9b4] bg-[#fffaf4] px-4 py-3 text-sm text-[#7b6140]"
            >
              <Flag className="h-4 w-4" />
              {flagged[currentIndex] ? "Remove flag" : "Flag for review"}
            </button>
          </motion.div>
        </AnimatePresence>

        <div className="mt-4 flex items-center justify-between gap-3 text-sm">
          <button
            onClick={onPrev}
            disabled={currentIndex === 0}
            className="flex flex-1 items-center justify-center gap-2 rounded-[18px] border border-white/10 bg-white/5 px-4 py-3 text-white disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" /> Previous
          </button>
          {!isLast ? (
            <button
              onClick={onNext}
              className="flex flex-1 items-center justify-center gap-2 rounded-[18px] bg-[linear-gradient(135deg,#e6cc9f,#c79e62)] px-4 py-3 font-medium text-[#181410]"
            >
              Next <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={onFinish}
              className="flex flex-1 items-center justify-center gap-2 rounded-[18px] bg-[linear-gradient(135deg,#e6cc9f,#c79e62)] px-4 py-3 font-medium text-[#181410]"
            >
              Finish Test <Trophy className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </MobileShell>
  );
}

function ResultsScreen({ answers, flagged, timeSpent, onRestart, onHome, bestScore }) {
  const score = answers.reduce((sum, answer, i) => sum + (answer === QUESTIONS[i].answer ? 1 : 0), 0);
  const incorrect = answers.filter((answer, i) => answer !== null && answer !== QUESTIONS[i].answer).length;
  const unanswered = answers.filter((a) => a === null).length;
  const reviewed = topicBreakdown(answers);
  const percentage = Math.round((score / QUESTIONS.length) * 100);

  const verdict =
    percentage >= 85 ? "Excellent Work" : percentage >= 70 ? "Strong Progress" : percentage >= 50 ? "Keep Building" : "Needs Revision";

  return (
    <MobileShell>
      <div className="px-5 pb-5 pt-5">
        <div className="text-center text-sm uppercase tracking-[0.28em] text-[#cba76f]">Test Completed</div>

        <div className="mt-4 rounded-[30px] border border-[#d5b07a]/20 bg-[linear-gradient(135deg,#1c1b1c,#0e0d0e)] p-5 shadow-[0_25px_80px_rgba(0,0,0,0.42)]">
          <div className="flex items-center gap-4">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-[8px] border-[#d3ac73] bg-[#171516] text-[#e1c18f] shadow-[0_0_40px_rgba(201,164,107,0.18)]">
              <Trophy className="h-10 w-10" />
            </div>
            <div>
              <div className="text-sm uppercase tracking-[0.24em] text-white/45">Your score</div>
              <div className="mt-1 font-serif text-5xl leading-none text-[#fff5e8]">{score}<span className="text-2xl text-white/45">/{QUESTIONS.length}</span></div>
              <div className="mt-2 text-[#d3ad78]">{verdict}</div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-4 gap-3">
            <MetricCard icon={CheckCircle2} label="Correct" value={score} accent="text-emerald-400" />
            <MetricCard icon={XCircle} label="Incorrect" value={incorrect} accent="text-amber-300" />
            <MetricCard icon={Flag} label="Flagged" value={flagged.filter(Boolean).length} accent="text-[#deb77f]" />
            <MetricCard icon={Clock3} label="Time" value={formatTime(timeSpent)} accent="text-white" />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <button onClick={onRestart} className="flex items-center justify-center gap-2 rounded-[20px] bg-[linear-gradient(135deg,#e6cc9f,#c79e62)] px-4 py-4 font-medium text-[#181410]">
            <RotateCcw className="h-4 w-4" /> Retake
          </button>
          <button onClick={onHome} className="flex items-center justify-center gap-2 rounded-[20px] border border-white/10 bg-white/5 px-4 py-4 text-white">
            <Home className="h-4 w-4" /> Home
          </button>
        </div>

        <div className="mt-4 rounded-[26px] border border-white/10 bg-[#f8f3eb] p-4 text-[#1f1812] shadow-[0_15px_60px_rgba(0,0,0,0.18)]">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-serif text-2xl">Correct Answers Review</div>
              <div className="mt-1 text-sm text-[#7a6343]">Answers are revealed only at the end, just like you requested.</div>
            </div>
            <div className="rounded-full bg-[#ecdcc8] px-3 py-1 text-xs font-semibold text-[#7a5b34]">Best {bestScore || score}/40</div>
          </div>

          <div className="mt-4 max-h-[360px] space-y-3 overflow-auto pr-1">
            {QUESTIONS.map((q, index) => {
              const selected = answers[index];
              const isCorrect = selected === q.answer;
              return (
                <div key={q.id} className="rounded-[20px] border border-[#eadcc8] bg-white p-4">
                  <div className="flex gap-3">
                    <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${isCorrect ? "bg-emerald-100 text-emerald-700" : "bg-[#f0dfc9] text-[#835d35]"}`}>
                      {index + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] uppercase tracking-[0.18em] text-[#9a7a50]">{q.topic}</div>
                      <div className="mt-1 text-[15px] leading-6 text-[#1e1813]">{q.question}</div>
                      <div className="mt-3 space-y-2 text-sm leading-6">
                        <div>
                          <span className="font-semibold text-[#725533]">Correct answer:</span>{" "}
                          <span className="text-emerald-700">{LETTERS[q.answer]} — {q.options[q.answer]}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-[#725533]">Your answer:</span>{" "}
                          <span className={selected === null ? "text-[#8e7a61]" : isCorrect ? "text-emerald-700" : "text-rose-600"}>
                            {selected === null ? "Not answered" : `${LETTERS[selected]} — ${q.options[selected]}`}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-4 rounded-[26px] border border-white/10 bg-white/5 p-4 text-white">
          <div className="font-serif text-xl text-[#fff6ea]">Performance by Topic</div>
          <div className="mt-3 space-y-3">
            {reviewed.map((item) => {
              const width = `${Math.round((item.correct / item.total) * 100)}%`;
              return (
                <div key={item.topic}>
                  <div className="mb-1 flex items-center justify-between text-sm">
                    <span className="text-white/80">{item.topic}</span>
                    <span className="text-[#dfbf8d]">{item.correct}/{item.total}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10">
                    <div className="h-2 rounded-full bg-[linear-gradient(90deg,#e2c392,#bf8c48)]" style={{ width }} />
                  </div>
                </div>
              );
            })}
          </div>

          {unanswered > 0 && (
            <div className="mt-4 rounded-2xl border border-[#d0ad79]/25 bg-[#d0ad79]/10 p-3 text-sm text-[#f0dfc9]">
              {unanswered} question{unanswered === 1 ? "" : "s"} left unanswered in this attempt.
            </div>
          )}
        </div>
      </div>
    </MobileShell>
  );
}

function MetricCard({ icon: Icon, label, value, accent }) {
  return (
    <div className="rounded-[20px] border border-white/10 bg-white/5 p-3 text-center">
      <div className="flex justify-center">
        <Icon className={`h-4 w-4 ${accent}`} />
      </div>
      <div className="mt-2 text-[10px] uppercase tracking-[0.18em] text-white/45">{label}</div>
      <div className="mt-1 text-sm font-semibold text-white">{value}</div>
    </div>
  );
}

export default function YBSARevisionDemo() {
  const [screen, setScreen] = useState("splash");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState(Array(QUESTIONS.length).fill(null));
  const [flagged, setFlagged] = useState(Array(QUESTIONS.length).fill(false));
  const [timeLeft, setTimeLeft] = useState(EXAM_DURATION_SECONDS);
  const [bestScore, setBestScore] = useState(null);

  const score = useMemo(
    () => answers.reduce((sum, answer, i) => sum + (answer === QUESTIONS[i].answer ? 1 : 0), 0),
    [answers]
  );

  useEffect(() => {
    const stored = window.localStorage.getItem("ybsa-best-score");
    if (stored) setBestScore(Number(stored));
  }, []);

  useEffect(() => {
    if (screen !== "quiz") return;
    if (timeLeft <= 0) {
      setScreen("results");
      return;
    }
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [screen, timeLeft]);

  useEffect(() => {
    if (screen === "results") {
      const previous = Number(window.localStorage.getItem("ybsa-best-score") || 0);
      if (score > previous) {
        window.localStorage.setItem("ybsa-best-score", String(score));
        setBestScore(score);
      }
    }
  }, [screen, score]);

  const startExam = () => {
    setCurrentIndex(0);
    setAnswers(Array(QUESTIONS.length).fill(null));
    setFlagged(Array(QUESTIONS.length).fill(false));
    setTimeLeft(EXAM_DURATION_SECONDS);
    setScreen("quiz");
  };

  const timeSpent = EXAM_DURATION_SECONDS - timeLeft;

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(217,185,138,0.16),transparent_18%),radial-gradient(circle_at_bottom_right,rgba(195,142,82,0.10),transparent_18%),linear-gradient(180deg,#eae1d6_0%,#d9c8b5_30%,#151515_30.5%,#0e0e0f_100%)] px-4 py-10 text-white md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#cda970]/30 bg-black/20 px-3 py-1.5 text-[11px] uppercase tracking-[0.3em] text-[#d4b07a] backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" /> Demo App Preview
            </div>
            <h1 className="mt-4 font-serif text-4xl leading-none text-[#fff7ee] md:text-6xl">
              Your Beauty Salon Academy
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70 md:text-base">
              A high-end branded mobile revision concept with a live mock test flow, timed questions, and answer review at the end.
            </p>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm">
            <div className="text-xs uppercase tracking-[0.24em] text-[#cfa96f]">Demo Features</div>
            <div className="mt-2 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-white/80">
              <div>• Premium splash screen</div>
              <div>• 40-question mock test</div>
              <div>• Answers hidden until end</div>
              <div>• Topic score breakdown</div>
            </div>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[420px,1fr] lg:items-start">
          <div>
            <AnimatePresence mode="wait">
              {screen === "splash" && <motion.div key="splash" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}><SplashScreen onEnter={() => setScreen("home")} /></motion.div>}
              {screen === "home" && <motion.div key="home" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}><HomeScreen onStart={startExam} bestScore={bestScore} /></motion.div>}
              {screen === "quiz" && <motion.div key="quiz" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}><QuizScreen currentIndex={currentIndex} answers={answers} flagged={flagged} timeLeft={timeLeft} onSelect={(qIndex, optionIndex) => setAnswers((prev) => prev.map((v, i) => (i === qIndex ? optionIndex : v)))} onPrev={() => setCurrentIndex((prev) => Math.max(0, prev - 1))} onNext={() => setCurrentIndex((prev) => Math.min(QUESTIONS.length - 1, prev + 1))} onToggleFlag={() => setFlagged((prev) => prev.map((v, i) => (i === currentIndex ? !v : v)))} onFinish={() => setScreen("results")} /></motion.div>}
              {screen === "results" && <motion.div key="results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}><ResultsScreen answers={answers} flagged={flagged} timeSpent={timeSpent} bestScore={bestScore} onRestart={startExam} onHome={() => setScreen("home")} /></motion.div>}
            </AnimatePresence>
          </div>

          <div className="space-y-6">
            <div className="rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-6 backdrop-blur-sm">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="text-xs uppercase tracking-[0.26em] text-[#d1ab72]">Creative Direction</div>
                  <div className="mt-2 font-serif text-3xl text-[#fff7ec]">Luxury corporate mobile-first</div>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">
                    This demo uses a premium black, nude, and champagne-gold palette with elegant serif branding and clean exam UI for a high-end academy feel.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {[
                    ["Brand", "YBSA"],
                    ["Mode", screen === "quiz" ? "Live Quiz" : screen === "results" ? "Review" : "Showcase"],
                    ["Timer", formatTime(timeLeft)],
                    ["Best", bestScore ? `${bestScore}/40` : "—"],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                      <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">{label}</div>
                      <div className="mt-1 font-medium text-white/90">{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {[
                {
                  title: "Exam Focused",
                  body: "Built around the full 40-question knowledge paper.",
                  icon: Trophy,
                },
                {
                  title: "Answer Reveal",
                  body: "Correct answers appear only after the mock test ends.",
                  icon: CheckCircle2,
                },
                {
                  title: "Brand Heavy",
                  body: "Designed to feel premium and academy-led, not generic.",
                  icon: Crown,
                },
                {
                  title: "Phone Ready",
                  body: "Sized like a polished mobile app demo for learners.",
                  icon: LayoutGrid,
                },
              ].map((item) => (
                <div key={item.title} className="rounded-[28px] border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#cfa96f]/15 text-[#dfbe8f]">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div className="mt-4 font-serif text-2xl text-[#fff5e8]">{item.title}</div>
                  <p className="mt-2 text-sm leading-6 text-white/65">{item.body}</p>
                </div>
              ))}
            </div>

            <div className="rounded-[32px] border border-white/10 bg-black/20 p-6">
              <div className="font-serif text-3xl text-[#fff7ec]">How to use this demo</div>
              <div className="mt-4 grid gap-3 text-sm text-white/75 md:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">1. Tap <span className="text-[#ddb885]">Start Demo</span> on the splash screen.</div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">2. Open <span className="text-[#ddb885]">Start Mock Test</span> and answer the questions.</div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">3. Finish the test to see score, correct answers, and topic breakdown.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
