// Strength training for weight-loss patients: the wording, the example week
// and the exercise drawings, shared by the guide page and the guide PDF so the
// two always match. Loaded after guide-model.js.

// Weight-loss guides with a food plan: a GLP-1 program, or a health plan
// whose goals include weight loss. Not peptide-only patients, some of whom
// are recovering from an injury.
function showsStrength(m) {
  return !!m.diet && (m.isGlp1 || (m.goals || []).some((g) => /weight loss/i.test(g)));
}

const STRENGTH_TITLE = "Keep your strength as you lose weight";
const STRENGTH_LEDE = "When you lose weight, some of it can come from muscle, not only fat. Strength training, also called resistance training, helps you keep that muscle.";
// Shares of fat are for the picture only; the note says so wherever it shows.
const STRENGTH_LOSS = [["Losing weight without strength training", 0.68], ["With strength training and enough protein", 0.87]];
const STRENGTH_LOSS_NOTE = "Illustration only. The amounts differ from person to person.";
const STRENGTH_REASONS = [["Protect your muscle", "Your muscles get the signal to stay strong while you lose fat."], ["Keep the weight off", "Muscle uses energy, even while you are resting."], ["Support your bones", "Working against a load helps keep your bones strong."], ["Feel stronger every day", "Stairs, shopping and getting out of a chair feel easier."]];
const STRENGTH_WEEK = [["Mon", "Strength", "on"], ["Tue", "Walk", "walk"], ["Wed", "Walk", "walk"], ["Thu", "Strength", "on"], ["Fri", "Walk", "walk"], ["Sat", "Optional", "opt"], ["Sun", "Rest", "rest"]];
const STRENGTH_SETS = [["8–12", "repetitions", "One smooth movement up and down is one repetition."], ["2", "sets", "Do all the repetitions, rest for 1 minute, then do them again."], ["2–3", "days a week", "Leave at least one day between strength days."]];
const STRENGTH_LEVEL = "**Choose the right level.** The last 2 or 3 repetitions should feel hard, but you should still move with control. Breathe out as you push or lift. When 12 feels easy for both sets, try the harder version.";
const STRENGTH_SAFETY = [
  "**Check with us first** if you have heart disease, uncontrolled blood pressure, a recent operation or injury, or a medical condition that makes exercise difficult.",
  "**On days with nausea or little food,** rest or take a gentle walk. Drink water before and after. If you use insulin or tablets that can lower your blood sugar, check it before you exercise.",
  "**Stop and get medical help** if you have chest pain, feel faint, or are unusually short of breath.",
];
const STRENGTH_MOVES_TITLE = "Six simple exercises at home";
const STRENGTH_MOVES_LEDE = "All you need is a sturdy chair, a wall and a water bottle. Warm up first by walking on the spot for 5 minutes.";

// Line icons on the app's 24-unit grid.
const STRENGTH_DUMBBELL = '<path d="M7 7v10M4 9.5v5M17 7v10M20 9.5v5M7 12h10"/>';
const STRENGTH_WALK = '<circle cx="13.2" cy="3.6" r="1.7" fill="x"/><path d="M9 20l2-5.5-2.2-2.3 1.4-4.4 3 .4 1.6 2.6 2.7.8"/><path d="M11 14.5l3 1.8 1 3.9"/><path d="M6.8 12.2l.8-3 2.6-1.4"/>';
const STRENGTH_REST = '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5z"/>';
const strengthDayIcon = (kind) => (kind === "walk" ? STRENGTH_WALK : kind === "rest" ? STRENGTH_REST : STRENGTH_DUMBBELL);

// ── the figures ──────────────────────────────────────────────────────
// Drawn from joints on a 120 × 100 grid, floor at y = 95. Knees and elbows
// not given are worked out from fixed limb lengths, so every pose keeps the
// same body. `up` lifts a floor exercise to the middle of its picture.
const STRENGTH_LEG = 21, STRENGTH_ARM = 15;
function strengthJoint(a, b, l, dir) {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy), 2 * l - 0.01) || 0.01;
  const h = Math.sqrt(l * l - (d * d) / 4), L = Math.hypot(dx, dy) || 0.01;
  return [(a[0] + b[0]) / 2 - (dy / L) * h * dir, (a[1] + b[1]) / 2 + (dx / L) * h * dir];
}
const strengthChair = (x) => [{ pts: [[x, 48], [x, 94]] }, { pts: [[x, 80], [x + 25, 80], [x + 25, 94]] }];
const strengthRail = (x) => [{ pts: [[x, 48], [x, 94]] }, { pts: [[x, 74], [x + 22, 74], [x + 22, 94]] }];
const strengthBottle = (h) => [{ pts: [[h[0] - 5.5, h[1] + 1], [h[0] + 5.5, h[1] + 1]], w: 6.4, c: "gold" }, { pts: [[h[0] + 8.6, h[1] + 1], [h[0] + 9.2, h[1] + 1]], w: 3, c: "gold" }];
const strengthLean = (ax, deg) => { const t = (deg * Math.PI) / 180, p = (n) => [ax + n * Math.sin(t), 92 - n * Math.cos(t)]; return { hip: p(41.98), sh: p(71.9), head: p(87.4) }; };
const STRENGTH_MOVES = [
  { name: "Sit to stand", works: "Thighs and hips", reps: "8–12 times",
    how: "Sit near the front of a sturdy chair, feet flat. Lean forward and stand up tall, then lower yourself slowly.",
    easier: "push up with your hands", harder: "pause just above the seat",
    a: { hip: [43, 72], sh: [50, 43], head: [55, 28], leg: { ankle: [64, 92] }, arm: { hand: [77, 48], dir: 1 }, props: strengthChair(27) },
    b: { hip: [64, 50.1], sh: [64, 20.5], head: [64.5, 5.5], leg: { ankle: [64, 92] }, arm: { hand: [91, 26], dir: 1 }, props: strengthChair(27) } },
  { name: "Wall push-up", works: "Chest, shoulders and arms", reps: "8–12 times",
    how: "Stand at arm's length from a wall, hands at chest height. Bend your elbows to bring your chest in, then push away.",
    easier: "stand closer to the wall", harder: "use a kitchen counter",
    a: { ...strengthLean(42, 11), leg: { ankle: [42, 92] }, arm: { hand: [84, 31], dir: 1 }, props: [{ pts: [[90, 4], [90, 94]], w: 5 }] },
    b: { ...strengthLean(42, 23), leg: { ankle: [42, 92] }, arm: { hand: [84, 36], dir: 1 }, props: [{ pts: [[90, 4], [90, 94]], w: 5 }] } },
  { name: "Glute bridge", works: "Hips, buttocks and lower back", reps: "8–12 times",
    how: "Lie on your back, knees bent, feet flat. Squeeze your buttocks and lift your hips, hold for 2 seconds, then lower.",
    easier: "lift only a little way", harder: "hold for 5 seconds", up: 20,
    a: { hip: [59, 86], sh: [30, 86], head: [14, 85], leg: { ankle: [82, 92], dir: -1 }, props: [{ pts: [[6, 96], [106, 96]], w: 3 }] },
    b: { hip: [57, 70], sh: [30, 85], head: [14, 85], leg: { ankle: [82, 92], dir: -1 }, props: [{ pts: [[6, 96], [106, 96]], w: 3 }] } },
  { name: "Bottle row", works: "Upper back and arms", reps: "8–12 each side",
    how: "Rest one hand on a chair and lean forward, back flat. Pull a full water bottle up to your waist, then lower slowly.",
    easier: "use a smaller bottle", harder: "use a heavier bottle",
    a: { hip: [36, 53], sh: [63, 39], head: [77, 31], leg: { ankle: [38, 92] }, farLeg: { ankle: [30, 92] }, farArm: { hand: [86, 55], dir: 1 }, arm: { hand: [62, 69], dir: 1 }, props: strengthRail(88), over: strengthBottle([62, 69]) },
    b: { hip: [36, 53], sh: [63, 39], head: [77, 31], leg: { ankle: [38, 92] }, farLeg: { ankle: [30, 92] }, farArm: { hand: [86, 55], dir: 1 }, arm: { hand: [54, 55], elbow: [49, 41] }, props: strengthRail(88), over: strengthBottle([54, 55]) } },
  { name: "Heel raise", works: "Calves and balance", reps: "10–15 times",
    how: "Hold the back of a chair and stand tall. Rise up onto your toes, pause for 1 second, then lower slowly.",
    easier: "hold on with both hands", harder: "stand on one leg at a time",
    a: { hip: [48, 50.1], sh: [48, 21], head: [49, 6], leg: { ankle: [48, 92] }, arm: { hand: [70, 45], dir: 1 }, props: strengthRail(73) },
    b: { hip: [50, 43.1], sh: [50, 14], head: [51, -1], leg: { ankle: [50, 85], toe: [56, 92.5] }, arm: { hand: [70, 45], elbow: [57, 33] }, props: strengthRail(73) } },
  { name: "Bird dog", works: "Core, back and balance", reps: "6–10 each side",
    how: "On hands and knees, reach one arm forward and the opposite leg back. Hold for 3 seconds, then change sides.",
    easier: "move only the leg", harder: "hold for 10 seconds", up: 14,
    a: { hip: [48, 69], sh: [77, 62], head: [91, 56], leg: { knee: [48, 90], ankle: [28, 92], toe: [22, 92] }, arm: { hand: [77, 91.5] }, props: [{ pts: [[8, 96], [112, 96]], w: 3 }] },
    b: { hip: [48, 67], sh: [77, 62], head: [91, 64], farLeg: { knee: [48, 89], ankle: [28, 92], toe: [22, 92] }, leg: { knee: [27.5, 63], ankle: [7, 60], toe: [6, 66] }, farArm: { elbow: [91, 54], hand: [105, 48] }, arm: { hand: [77, 91.5] }, props: [{ pts: [[8, 96], [112, 96]], w: 3 }] } },
];

// A pose as shapes, back to front: { pts, w, c } is a rounded line `w` wide,
// { at, r, c } a filled circle. `c` is near, arm, far, prop, gold or halo.
function strengthShapes(pose) {
  const out = (pose.props || []).map((p) => ({ pts: p.pts, w: p.w || 3.4, c: p.c || "prop" }));
  const leg = (l, c) => out.push(
    { pts: [pose.hip, l.knee || strengthJoint(pose.hip, l.ankle, STRENGTH_LEG, l.dir || -1), l.ankle], w: 8, c },
    { pts: [l.ankle, l.toe || [l.ankle[0] + 7, l.ankle[1] + 0.6]], w: 4.6, c });
  const arm = (a) => [pose.sh, a.elbow || strengthJoint(pose.sh, a.hand, STRENGTH_ARM, a.dir || 1), a.hand];
  if (pose.farLeg) leg(pose.farLeg, "far");
  if (pose.farArm) out.push({ pts: arm(pose.farArm), w: 5.6, c: "far" });
  out.push({ pts: [pose.sh, pose.hip], w: 11.5, c: "near" }, { at: pose.head, r: 6.8, c: "near" });
  leg(pose.leg, "near");
  // The halo keeps the near arm readable where it crosses the body.
  if (pose.arm) out.push({ pts: arm(pose.arm), w: 8, c: "halo" }, { pts: arm(pose.arm), w: 5.6, c: "arm" });
  return out.concat((pose.over || []).map((p) => ({ pts: p.pts, w: p.w || 3.4, c: p.c || "prop" })));
}
