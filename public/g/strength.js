// Strength training for weight-loss patients: the wording, the example week
// and the exercise pictures, shared by the guide page and the guide PDF so the
// two always match. Loaded after guide-model.js.

// Weight-loss guides with a food plan: a GLP-1 program, or a health plan
// whose goals include weight loss. Not peptide-only patients, some of whom
// are recovering from an injury.
function showsStrength(m) {
  return !!m.diet && (m.isGlp1 || (m.goals || []).some((g) => /weight loss/i.test(g)));
}

const STRENGTH_TITLE = "Keep your strength as you lose weight";
const STRENGTH_LEDE = "When you lose weight, some of it can come from muscle, not only fat. Strength training, also called resistance training, helps you keep that muscle.";
// Shares of muscle kept are for the picture only; the note says so.
const STRENGTH_KEEP_TITLE = "How much muscle you keep";
const STRENGTH_KEEP = [["Losing weight without strength training", 0.68], ["With strength training and enough protein", 0.92]];
const STRENGTH_KEEP_NOTE = "The full bar is the muscle you start with. Illustration only: the amounts differ from person to person.";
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

// Each picture (g/strength/<img>.png, 740 × 320 on the guide's card colour)
// shows the start on the left and the finish on the right; `mid` is where the
// arrow between them sits, as a share of the width.
const STRENGTH_MOVES = [
  { name: "Sit to stand", img: "sit-to-stand", mid: 0.49, works: "Thighs and hips", reps: "8–12 times",
    how: "Sit near the front of a sturdy chair, feet flat. Lean forward and stand up tall, then lower yourself slowly.",
    easier: "push up with your hands", harder: "pause just above the seat" },
  { name: "Wall push-up", img: "wall-push-up", mid: 0.5, works: "Chest, shoulders and arms", reps: "8–12 times",
    how: "Stand at arm's length from a wall, hands at chest height. Bend your elbows to bring your chest in, then push away.",
    easier: "stand closer to the wall", harder: "use a kitchen counter" },
  { name: "Glute bridge", img: "glute-bridge", mid: 0.5, works: "Hips, buttocks and lower back", reps: "8–12 times",
    how: "Lie on your back, knees bent, feet flat. Squeeze your buttocks and lift your hips, hold for 2 seconds, then lower.",
    easier: "lift only a little way", harder: "hold for 5 seconds" },
  { name: "Bottle row", img: "bottle-row", mid: 0.51, works: "Upper back and arms", reps: "8–12 each side",
    how: "Rest one hand on a chair and lean forward, back flat. Pull a full water bottle up to your waist, then lower slowly.",
    easier: "use a smaller bottle", harder: "use a heavier bottle" },
  { name: "Heel raise", img: "heel-raise", mid: 0.5, works: "Calves and balance", reps: "10–15 times",
    how: "Hold the back of a chair and stand tall. Rise up onto your toes, pause for 1 second, then lower slowly.",
    easier: "hold on with both hands", harder: "stand on one leg at a time" },
  { name: "Bird dog", img: "bird-dog", mid: 0.468, works: "Core, back and balance", reps: "6–10 each side",
    how: "On hands and knees, reach one arm forward and the opposite leg back. Hold for 3 seconds, then change sides.",
    easier: "move only the leg", harder: "hold for 10 seconds" },
];
