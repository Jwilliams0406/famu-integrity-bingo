const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { setGlobalOptions } = require("firebase-functions/v2");
const { initializeApp } = require("firebase-admin/app");
const { getDatabase } = require("firebase-admin/database");
const { randomInt } = require("node:crypto");

initializeApp({ databaseURL: "https://erm-bingo-default-rtdb.firebaseio.com" });
setGlobalOptions({ region: "us-central1", maxInstances: 10 });
const db = getDatabase();
const QUESTIONS = [
  {
    "topic": "HONESTY",
    "q": "A student notices a classmate submitting work that is not their own. Which ethical value is most relevant?",
    "opts": [
      "Competition",
      "Honesty",
      "Convenience",
      "Popularity"
    ],
    "a": 1,
    "why": "Honesty means representing your own work and actions truthfully."
  },
  {
    "topic": "CONFLICT OF INTEREST",
    "q": "A university employee helps select a vendor owned by a close family member. What should the employee do?",
    "opts": [
      "Approve the vendor immediately",
      "Keep the relationship private",
      "Disclose the relationship and follow applicable procedures",
      "Ask the vendor for a discount"
    ],
    "a": 2,
    "why": "Disclosing a potential conflict allows the appropriate office to assess and manage it."
  },
  {
    "topic": "CONFIDENTIALITY",
    "q": "An employee has access to confidential student records. What is appropriate?",
    "opts": [
      "Share them with friends",
      "Access or disclose them only when authorized for a legitimate purpose",
      "Post them online",
      "Save them on a public computer"
    ],
    "a": 1,
    "why": "Confidential information should be accessed and shared only as authorized and needed for legitimate work."
  },
  {
    "topic": "PHISHING",
    "q": "You receive an email asking for your FAMU password through an unfamiliar link. What should you do?",
    "opts": [
      "Click the link",
      "Reply with your password",
      "Ignore security concerns",
      "Avoid the link and report the suspicious message through approved channels"
    ],
    "a": 3,
    "why": "Do not provide credentials through suspicious links. Use approved IT/security reporting channels."
  },
  {
    "topic": "REPORTING",
    "q": "You witness possible misconduct involving university resources. What is the responsible action?",
    "opts": [
      "Ignore it",
      "Share rumors with classmates",
      "Use an appropriate university reporting channel",
      "Post accusations on social media"
    ],
    "a": 2,
    "why": "Use an established reporting channel and provide factual information rather than spreading rumors."
  },
  {
    "topic": "GIFTS",
    "q": "A vendor offers an employee an expensive gift while seeking a university contract. What should the employee do?",
    "opts": [
      "Accept it without telling anyone",
      "Review applicable gift rules and seek guidance before accepting",
      "Accept it if no one sees",
      "Give the vendor preferential treatment"
    ],
    "a": 1,
    "why": "Gift restrictions can depend on the circumstances and applicable rules. Seek guidance before accepting."
  },
  {
    "topic": "PRIVACY",
    "q": "Which action best protects someone's personal information?",
    "opts": [
      "Share it in a group chat",
      "Leave it visible on a shared computer",
      "Limit access to authorized individuals",
      "Post it publicly"
    ],
    "a": 2,
    "why": "Limiting access reduces unnecessary exposure of personal information."
  },
  {
    "topic": "RECORDS",
    "q": "An employee maintains university records. What is the best practice?",
    "opts": [
      "Change records to make reports look better",
      "Maintain accurate records according to applicable retention and recordkeeping requirements",
      "Delete records whenever convenient",
      "Share records with unauthorized individuals"
    ],
    "a": 1,
    "why": "Records should remain accurate and be handled under applicable recordkeeping and retention requirements."
  },
  {
    "topic": "RETALIATION",
    "q": "In a compliance context, what does retaliation generally mean?",
    "opts": [
      "Recognizing an employee",
      "Taking adverse action against someone for engaging in protected reporting or other protected activity",
      "Providing training",
      "Reviewing university policies"
    ],
    "a": 1,
    "why": "Retaliation generally involves adverse action because someone engaged in protected activity. Specific protections depend on applicable rules."
  },
  {
    "topic": "PASSWORDS",
    "q": "Which is the strongest password practice?",
    "opts": [
      "Use the same password everywhere",
      "Share your password with coworkers",
      "Use a unique, strong password and approved multifactor authentication",
      "Write your password on a public noticeboard"
    ],
    "a": 2,
    "why": "Unique passwords and multifactor authentication help protect accounts."
  },
  {
    "topic": "ACCURACY",
    "q": "You discover an error in a university report. What should you do?",
    "opts": [
      "Ignore the error",
      "Correct or report it through the appropriate process",
      "Hide the report",
      "Blame someone else"
    ],
    "a": 1,
    "why": "Promptly correcting or reporting errors supports reliable records and decisions."
  },
  {
    "topic": "VENDOR ETHICS",
    "q": "A vendor asks an employee to share confidential information about competing bids. What should the employee do?",
    "opts": [
      "Share the information",
      "Provide only part of the information",
      "Decline and follow applicable procurement and confidentiality procedures",
      "Send the information from a personal email"
    ],
    "a": 2,
    "why": "Confidential procurement information should not be disclosed improperly."
  },
  {
    "topic": "PUBLIC RESOURCES",
    "q": "University equipment is intended for university business. What is the responsible approach?",
    "opts": [
      "Use it for any personal business",
      "Let friends borrow it without authorization",
      "Use it consistently with university policies and authorized purposes",
      "Take it home permanently"
    ],
    "a": 2,
    "why": "University resources should be used only for authorized purposes and consistent with policy."
  },
  {
    "topic": "POLICIES",
    "q": "Why should students and employees understand applicable university policies?",
    "opts": [
      "To avoid accountability",
      "To understand expectations and make informed decisions",
      "To replace professional judgment entirely",
      "To avoid asking questions"
    ],
    "a": 1,
    "why": "Policies explain expectations and help guide responsible decisions."
  },
  {
    "topic": "SAFETY",
    "q": "You notice a spill creating a potential safety hazard in a university building. What should you do?",
    "opts": [
      "Walk away without telling anyone",
      "Post it online",
      "Report the hazard through the appropriate facilities or safety channel",
      "Wait for someone else to notice"
    ],
    "a": 2,
    "why": "Reporting hazards helps the appropriate team respond and reduce risk."
  },
  {
    "topic": "COMPLIANCE",
    "q": "What does compliance mean?",
    "opts": [
      "Following applicable laws, regulations, policies, and procedures",
      "Doing whatever is easiest",
      "Ignoring university rules",
      "Avoiding responsibility"
    ],
    "a": 0,
    "why": "Compliance means meeting the requirements that apply to the situation."
  },
  {
    "topic": "TRANSPARENCY",
    "q": "Which action demonstrates transparency?",
    "opts": [
      "Hide relevant information",
      "Provide accurate and appropriate information to authorized stakeholders",
      "Change facts to avoid criticism",
      "Keep all decisions secret"
    ],
    "a": 1,
    "why": "Transparency involves communicating honestly and appropriately with those entitled to the information."
  },
  {
    "topic": "SOCIAL MEDIA",
    "q": "An employee sees confidential university information in a draft social media post. What should happen?",
    "opts": [
      "Publish it immediately",
      "Share it with personal followers",
      "Ensure the information is authorized for public release before posting",
      "Tag everyone in the department"
    ],
    "a": 2,
    "why": "Information should not be published unless disclosure is authorized."
  },
  {
    "topic": "DATA PROTECTION",
    "q": "What is one way to reduce the risk of exposing sensitive information?",
    "opts": [
      "Collect and share as much information as possible",
      "Use approved secure systems and limit information to what is necessary",
      "Store files on public computers",
      "Disable security protections"
    ],
    "a": 1,
    "why": "Use approved systems and limit data collection, access, and sharing to legitimate needs."
  },
  {
    "topic": "ACCOUNTABILITY",
    "q": "What does accountability mean?",
    "opts": [
      "Take responsibility for your decisions and actions",
      "Blame others",
      "Avoid consequences",
      "Ignore mistakes"
    ],
    "a": 0,
    "why": "Accountability means owning your actions and addressing mistakes appropriately."
  },
  {
    "topic": "TRAINING",
    "q": "Why is regular ethics and compliance training important?",
    "opts": [
      "It eliminates the need for policies",
      "It helps people understand expectations, recognize risks, and make informed decisions",
      "It guarantees no violations will ever occur",
      "It is only useful for new employees"
    ],
    "a": 1,
    "why": "Training builds awareness and supports informed, responsible decisions."
  },
  {
    "topic": "AUDITS",
    "q": "What is one purpose of an audit?",
    "opts": [
      "Hide financial mistakes",
      "Evaluate records, processes, or controls and identify areas for improvement",
      "Punish everyone",
      "Eliminate all university procedures"
    ],
    "a": 1,
    "why": "Audits can assess whether records and controls are reliable and identify improvement opportunities."
  },
  {
    "topic": "FAIRNESS",
    "q": "A committee evaluates applications for a university opportunity. What should guide its decisions?",
    "opts": [
      "Personal favoritism",
      "Family relationships",
      "Consistent, fair, and relevant criteria",
      "Social popularity"
    ],
    "a": 2,
    "why": "Consistent, relevant criteria support fair and impartial decisions."
  },
  {
    "topic": "SPEAK UP",
    "q": "You are unsure whether an action violates university policy. What is the best next step?",
    "opts": [
      "Assume it is acceptable",
      "Ask an appropriate supervisor or university compliance resource for guidance",
      "Ignore the concern",
      "Ask social media followers"
    ],
    "a": 1,
    "why": "Seeking guidance before acting can prevent mistakes and support compliance."
  }
];
const LINES = [
  ...Array.from({ length: 5 }, (_, r) => Array.from({ length: 5 }, (_, c) => r * 5 + c)),
  ...Array.from({ length: 5 }, (_, c) => Array.from({ length: 5 }, (_, r) => r * 5 + c)),
  [0, 6, 12, 18, 24], [4, 8, 12, 16, 20]
];
function verifiedFamu(request) {
  const token = request.auth && request.auth.token;
  return !!token && token.email_verified === true && typeof token.email === "string" && token.email.toLowerCase().endsWith("@famu.edu");
}
function requireFamu(request) {
  if (!verifiedFamu(request)) throw new HttpsError("permission-denied", "Sign in with a verified @famu.edu email address.");
  return request.auth.uid;
}
function shuffled24() {
  const values = Array.from({ length: 24 }, (_, i) => i);
  for (let i = values.length - 1; i > 0; i--) {
    const j = randomInt(i + 1); [values[i], values[j]] = [values[j], values[i]];
  }
  return values;
}
function hasBingo(marks) {
  const set = new Set(marks);
  return LINES.some(line => line.every(cell => set.has(cell)));
}

exports.startGame = onCall(async (request) => {
  const uid = requireFamu(request);
  const displayName = String(request.data?.displayName || "").trim().replace(/\s+/g, " ");
  if (displayName.length < 2 || displayName.length > 30) throw new HttpsError("invalid-argument", "Enter a display name between 2 and 30 characters.");
  const order = shuffled24();
  const startedAt = Date.now();
  const game = {
    displayName, order, marks: [12], answered: [], startedAt,
    status: "playing", bingo: false
  };
  await db.ref(`games/${uid}`).set(game);
  return { order, marks: [12], startedAt, displayName };
});

exports.submitAnswer = onCall(async (request) => {
  const uid = requireFamu(request);
  const questionIndex = Number(request.data?.questionIndex);
  const choiceIndex = Number(request.data?.choiceIndex);
  if (!Number.isInteger(questionIndex) || questionIndex < 0 || questionIndex >= QUESTIONS.length || !Number.isInteger(choiceIndex) || choiceIndex < 0 || choiceIndex > 3) {
    throw new HttpsError("invalid-argument", "Invalid question or answer selection.");
  }
  const gameRef = db.ref(`games/${uid}`);
  const now = Date.now();
  let outcome = { correct: false, alreadyAnswered: false, finished: false };
  const tx = await gameRef.transaction(current => {
    if (!current || current.status !== "playing") return;
    const answered = Array.isArray(current.answered) ? current.answered : [];
    if (answered.includes(questionIndex)) {
      outcome = { correct: false, alreadyAnswered: true, finished: !!current.bingo };
      return current;
    }
    if (choiceIndex !== QUESTIONS[questionIndex].a) {
      outcome = { correct: false, alreadyAnswered: false, finished: false };
      return; // no database write for an incorrect answer
    }
    const order = current.order || [];
    const position = order.indexOf(questionIndex);
    const cell = position < 12 ? position : position + 1;
    const marks = new Set(current.marks || [12]);
    if (position >= 0) marks.add(cell);
    current.marks = Array.from(marks);
    current.answered = [...answered, questionIndex];
    current.bingo = hasBingo(current.marks);
    if (current.bingo) {
      current.status = "completed";
      current.completedAt = now;
      current.elapsedMs = Math.max(0, now - Number(current.startedAt || now));
    }
    outcome = { correct: true, alreadyAnswered: false, finished: !!current.bingo, marks: current.marks, answered: current.answered, elapsedMs: current.elapsedMs || null };
    return current;
  });
  if (!tx.committed && !outcome.alreadyAnswered) {
    const snap = await gameRef.get();
    if (!snap.exists()) throw new HttpsError("failed-precondition", "Start a new game before answering.");
    const current = snap.val();
    if (current.status !== "playing") throw new HttpsError("failed-precondition", "This game is already complete. Start a new game to play again.");
    if (choiceIndex !== QUESTIONS[questionIndex].a) {
      return { correct: false, explanation: QUESTIONS[questionIndex].why, marks: current.marks || [12], answered: current.answered || [], finished: false };
    }
  }
  if (outcome.alreadyAnswered) return { ...outcome, explanation: "You already answered this question correctly." };
  if (!outcome.correct) return { correct: false, explanation: QUESTIONS[questionIndex].why, finished: false };

  if (outcome.finished) {
    const gameSnap = await gameRef.get();
    const completed = gameSnap.val();
    const leaderboardRef = db.ref(`leaderboard/${uid}`);
    await leaderboardRef.transaction(existing => {
      if (!existing || completed.elapsedMs < Number(existing.elapsedMs || Number.MAX_SAFE_INTEGER)) {
        return {
          displayName: completed.displayName,
          elapsedMs: completed.elapsedMs,
          completedAt: completed.completedAt,
          updatedAt: Date.now()
        };
      }
      return existing;
    });
  }
  return {
    correct: true,
    explanation: QUESTIONS[questionIndex].why,
    marks: outcome.marks,
    answered: outcome.answered,
    finished: outcome.finished,
    elapsedMs: outcome.elapsedMs
  };
});
