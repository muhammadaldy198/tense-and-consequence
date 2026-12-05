// Tense & Consequence — 18 authored sentences in 3 chapters.
// Each slot: label, starting chip index, answer chip index, chips as [text, timeline]
// where timeline is "past" | "now" | "soon" | "never".
// Each goal: [goal text, [[slotIndex, chipIndex], ...]] — every listed chip must match.
// Decoys are grammatical English; only the goal text decides which one the harbour needs.
// Chip positions vary by level, so the correct word is not always the first chip.
window.CHAPTERS = [
  { name: "Chapter I — Tense & Aspect", sub: "When did it happen? The harbour obeys the clock in your verbs." },
  { name: "Chapter II — Modals & Negation", sub: "Must, may, cannot: small words that lock doors and open them." },
  { name: "Chapter III — Conditionals & Passive", sub: "If… then the sea itself rearranges. Who acts, and who is acted upon?" }
];

window.LEVELS = [
  // ---------------- Chapter I: tense & aspect ----------------
  {
    chapter: 0, title: "Already Lit",
    story: "The mail ship is at the rocks. Mara, the keeper, had one job before it got there.",
    sentence: "By the time the ship {0} the rocks, Mara {1} the lamp.",
    slots: [
      { label: "Ship event", start: 0, answer: 1, options: [["reaches", "now"], ["reached", "past"], ["will reach", "soon"]] },
      { label: "Lamp event", start: 0, answer: 2, options: [["lights", "now"], ["will light", "soon"], ["had lit", "past"]] }
    ],
    goals: [
      ["The ship's arrival is finished, in the past.", [[0, 1]]],
      ["The lamp was lit even earlier — before that past moment.", [[1, 2]]]
    ],
    okText: "The beam was already sweeping when the ship arrived. It slides past the rocks, safe.",
    badText: "The sentence puts the light in the wrong hour. The ship finds the rocks first.",
    ok: { lamp: "lit", ship: "safe", fog: 0, bell: false, bridge: true },
    bad: { lamp: "dark", ship: "wreck", fog: 1, bell: false, bridge: true }
  },
  {
    chapter: 0, title: "Right Now, Look",
    story: "Dawn watch. Something is happening in front of your eyes — say it as it happens.",
    sentence: "Look — the ferry {0} the harbour now, and the bell {1}.",
    slots: [
      { label: "Ferry", start: 0, answer: 2, options: [["entered", "past"], ["will enter", "soon"], ["is entering", "now"]] },
      { label: "Bell", start: 1, answer: 0, options: [["is ringing", "now"], ["rang", "past"], ["will ring", "soon"]] }
    ],
    goals: [
      ["The ferry's entry is in progress at this moment.", [[0, 2]]],
      ["The bell's ringing is also in progress at this moment.", [[1, 0]]]
    ],
    okText: "Present, continuous, alive: ferry gliding in, bell mid-swing. The harbour wakes.",
    badText: "You described another hour. The ferry and the bell refuse to perform on cue.",
    ok: { lamp: "lit", ship: "safe", fog: 0, bell: true, bridge: true },
    bad: { lamp: "dim", ship: "approach", fog: 1, bell: false, bridge: true }
  },
  {
    chapter: 0, title: "Every Dawn, Except This One",
    story: "Mara has a routine older than the pier. This morning, though, is not routine.",
    sentence: "Every dawn Mara {0} the lens, but this morning she {1} it in silence.",
    slots: [
      { label: "Routine", start: 1, answer: 0, options: [["cleans", "now"], ["is cleaning", "now"], ["cleaned", "past"]] },
      { label: "This morning", start: 0, answer: 1, options: [["polishes", "now"], ["is polishing", "now"], ["will polish", "soon"]] }
    ],
    goals: [
      ["Cleaning the lens is her repeated habit (every dawn).", [[0, 0]]],
      ["Polishing is happening this one morning, in progress.", [[1, 1]]]
    ],
    okText: "Habit in one hand, this morning in the other. The lens shines twice as bright.",
    badText: "Habit and moment blur together, and the lens stays smeared with yesterday.",
    ok: { lamp: "lit", ship: "safe", fog: 0, bell: false, bridge: true },
    bad: { lamp: "dim", ship: "approach", fog: 1, bell: false, bridge: true }
  },
  {
    chapter: 0, title: "Tomorrow at Six",
    story: "The tide table is pinned to the door. Tomorrow has a plan; give it future verbs.",
    sentence: "Tomorrow at six, we {0} the bridge and the crew {1} ashore.",
    slots: [
      { label: "Bridge plan", start: 0, answer: 2, options: [["raised", "past"], ["raise", "now"], ["will raise", "soon"]] },
      { label: "Crew plan", start: 2, answer: 1, options: [["stepped", "past"], ["will step", "soon"], ["steps", "now"]] }
    ],
    goals: [
      ["Raising the bridge is a future plan, not done yet.", [[0, 2]]],
      ["The crew stepping ashore is also still to come.", [[1, 1]]]
    ],
    okText: "Tomorrow clicks into place: bridge rising at six, crew ashore by seven.",
    badText: "The plan collapses into the wrong day. The bridge stays down, the crew stays aboard.",
    ok: { lamp: "lit", ship: "safe", fog: 0, bell: false, bridge: true },
    bad: { lamp: "dim", ship: "approach", fog: 0, bell: false, bridge: false }
  },
  {
    chapter: 0, title: "Twenty Years, No Wreck Yet",
    story: "Mara's record stretches from the past right up to tonight. Not one wreck. Yet.",
    sentence: "Mara {0} this light for twenty years, and she {1} a wreck yet.",
    slots: [
      { label: "Twenty years", start: 1, answer: 0, options: [["has kept", "now"], ["kept", "past"], ["will keep", "soon"]] },
      { label: "No wreck yet", start: 0, answer: 2, options: [["did not see", "past"], ["will not see", "soon"], ["has not seen", "now"]] }
    ],
    goals: [
      ["Keeping the light began in the past and continues to now.", [[0, 0]]],
      ["No wreck up to this moment — 'yet' reaches into the present.", [[1, 2]]]
    ],
    okText: "Twenty years unbroken, and tonight joins them. The record — and the ship — hold.",
    badText: "The record snaps at the wrong point in time. Somewhere out there, timbers groan.",
    ok: { lamp: "lit", ship: "safe", fog: 0, bell: true, bridge: true },
    bad: { lamp: "dark", ship: "wreck", fog: 2, bell: false, bridge: true }
  },
  {
    chapter: 0, title: "Interrupted by the Bell",
    story: "Fog was doing something slow and long. Then the bell did something sudden and short.",
    sentence: "While the fog {0} in, the bell {1} suddenly.",
    slots: [
      { label: "Long background", start: 0, answer: 1, options: [["rolls", "now"], ["was rolling", "past"], ["will roll", "soon"]] },
      { label: "Sudden event", start: 1, answer: 0, options: [["rang", "past"], ["rings", "now"], ["will ring", "soon"]] }
    ],
    goals: [
      ["The fog's rolling was a long action in progress in the past.", [[0, 1]]],
      ["The bell's ring was one sudden, completed past event.", [[1, 0]]]
    ],
    okText: "Fog mid-roll, bell striking through it. The ship hears, turns, and lives.",
    badText: "Background and interruption swap places; the warning comes at the wrong time.",
    ok: { lamp: "lit", ship: "safe", fog: 1, bell: true, bridge: true },
    bad: { lamp: "dim", ship: "wreck", fog: 2, bell: false, bridge: true }
  },

  // ---------------- Chapter II: modals & negation ----------------
  {
    chapter: 1, title: "The Keeper's Duty",
    story: "Some sentences are orders from the sea itself. This one is not a suggestion.",
    sentence: "The keeper {0} light the lamp before dark; ships {1} see the rocks without it.",
    slots: [
      { label: "Duty", start: 0, answer: 1, options: [["may", "now"], ["must", "now"], ["might", "soon"]] },
      { label: "Without light", start: 0, answer: 2, options: [["can", "now"], ["must", "now"], ["cannot", "never"]] }
    ],
    goals: [
      ["Lighting the lamp is an obligation, not a permission or a guess.", [[0, 1]]],
      ["Without the lamp, seeing the rocks is impossible.", [[1, 2]]]
    ],
    okText: "Duty stated, impossibility stated. The lamp goes on before dark, as it must.",
    badText: "A maybe where a must belonged. Dark falls on an unlit lamp.",
    ok: { lamp: "lit", ship: "safe", fog: 0, bell: false, bridge: true },
    bad: { lamp: "dark", ship: "wreck", fog: 1, bell: false, bridge: true }
  },
  {
    chapter: 1, title: "Visitors at Noon",
    story: "The tower door has a sign. One line welcomes; the other line forbids.",
    sentence: "Visitors {0} climb the tower at noon, but they {1} touch the lens.",
    slots: [
      { label: "Allowed", start: 0, answer: 2, options: [["must not", "never"], ["cannot", "never"], ["may", "now"]] },
      { label: "Forbidden", start: 1, answer: 0, options: [["must not", "never"], ["may", "now"], ["can", "now"]] }
    ],
    goals: [
      ["Climbing at noon is permitted.", [[0, 2]]],
      ["Touching the lens is prohibited.", [[1, 0]]]
    ],
    okText: "Visitors climb, hands respectfully behind backs. The lens stays spotless.",
    badText: "Permission and prohibition trade places. Fingerprints bloom across the glass.",
    ok: { lamp: "lit", ship: "safe", fog: 0, bell: false, bridge: true },
    bad: { lamp: "dim", ship: "approach", fog: 1, bell: false, bridge: true }
  },
  {
    chapter: 1, title: "Trim the Wick",
    story: "Mara is advising the new keeper. Advice, then the possible price of ignoring it.",
    sentence: "You {0} trim the wick tonight, or the flame {1} smoke.",
    slots: [
      { label: "Advice", start: 1, answer: 0, options: [["should", "now"], ["must not", "never"], ["cannot", "never"]] },
      { label: "Possible result", start: 0, answer: 1, options: [["must", "now"], ["might", "soon"], ["may not", "never"]] }
    ],
    goals: [
      ["Trimming the wick is recommended advice.", [[0, 0]]],
      ["A smoking flame is a possibility, not a certainty or a ban.", [[1, 1]]]
    ],
    okText: "Wick trimmed, flame clean and tall. Advice, taken, becomes light.",
    badText: "The advice reads as a ban and the risk as a law. Smoke fills the lamp room.",
    ok: { lamp: "lit", ship: "safe", fog: 0, bell: false, bridge: true },
    bad: { lamp: "dim", ship: "approach", fog: 2, bell: false, bridge: true }
  },
  {
    chapter: 1, title: "As a Girl, As a Keeper",
    story: "Mara's abilities have a biography: one belongs to childhood, one to today.",
    sentence: "As a girl Mara {0} swim the channel; now she {1} row it in any weather.",
    slots: [
      { label: "Childhood ability", start: 0, answer: 2, options: [["can", "now"], ["will", "soon"], ["could", "past"]] },
      { label: "Present ability", start: 0, answer: 1, options: [["could", "past"], ["can", "now"], ["might", "soon"]] }
    ],
    goals: [
      ["Swimming the channel was a past ability, in her girlhood.", [[0, 2]]],
      ["Rowing it in any weather is an ability she has now.", [[1, 1]]]
    ],
    okText: "Girl swimmer, keeper rower — both abilities in their right years. She rows out to meet the ship.",
    badText: "The years of her strength are scrambled, and the boat stays tied to the pier.",
    ok: { lamp: "lit", ship: "safe", fog: 0, bell: true, bridge: true },
    bad: { lamp: "lit", ship: "approach", fog: 1, bell: false, bridge: true }
  },
  {
    chapter: 1, title: "Need Not, Must Not",
    story: "Two very different kinds of 'not'. One saves you a trip; the other saves the lamp room.",
    sentence: "You {0} bring oil — the store is full — but you {1} leave the door open to the gulls.",
    slots: [
      { label: "Not necessary", start: 1, answer: 0, options: [["need not", "now"], ["must not", "never"], ["must", "now"]] },
      { label: "Forbidden", start: 0, answer: 2, options: [["need not", "now"], ["may", "now"], ["must not", "never"]] }
    ],
    goals: [
      ["Bringing oil is unnecessary — allowed, but not required.", [[0, 0]]],
      ["Leaving the door open is forbidden.", [[1, 2]]]
    ],
    okText: "No wasted trip, no gulls in the lamp room. Negation, precisely aimed.",
    badText: "Unnecessary becomes forbidden, forbidden becomes optional. Gulls. Everywhere.",
    ok: { lamp: "lit", ship: "safe", fog: 0, bell: false, bridge: true },
    bad: { lamp: "dim", ship: "approach", fog: 1, bell: true, bridge: true }
  },
  {
    chapter: 1, title: "The Warm Lamp",
    story: "Detective work. The lamp is warm, the log is signed — draw the only conclusions left.",
    sentence: "The lamp is warm and the log is signed, so Mara {0} have lit it; she {1} have left it dark.",
    slots: [
      { label: "Certain conclusion", start: 0, answer: 1, options: [["might", "soon"], ["must", "now"], ["cannot", "never"]] },
      { label: "Impossible conclusion", start: 1, answer: 0, options: [["cannot", "never"], ["must", "now"], ["might", "soon"]] }
    ],
    goals: [
      ["The evidence makes it certain: she lit the lamp.", [[0, 1]]],
      ["The evidence makes it impossible: she left it dark.", [[1, 0]]]
    ],
    okText: "Case closed by grammar. The warm lamp glows its agreement.",
    badText: "Certainty and impossibility swap chairs, and the mystery reopens in the dark.",
    ok: { lamp: "lit", ship: "safe", fog: 0, bell: false, bridge: true },
    bad: { lamp: "dark", ship: "approach", fog: 2, bell: false, bridge: true }
  },

  // ---------------- Chapter III: conditionals & passive ----------------
  {
    chapter: 2, title: "If the Fog Returns",
    story: "A real possibility tonight, with a real plan attached. Ring accordingly.",
    sentence: "If the fog {0} tonight, we {1} the bell every minute.",
    slots: [
      { label: "Real condition", start: 0, answer: 1, options: [["returned", "past"], ["returns", "now"], ["would return", "soon"]] },
      { label: "Real result", start: 0, answer: 2, options: [["rang", "past"], ["would ring", "soon"], ["will ring", "soon"]] }
    ],
    goals: [
      ["The fog returning tonight is a real, open possibility.", [[0, 1]]],
      ["Ringing the bell is the planned future result.", [[1, 2]]]
    ],
    okText: "Fog rolls in; the bell answers every minute. The ship steers by sound and survives.",
    badText: "The condition drifts into unreality, and no bell rings in the real fog.",
    ok: { lamp: "lit", ship: "safe", fog: 2, bell: true, bridge: true },
    bad: { lamp: "dim", ship: "wreck", fog: 2, bell: false, bridge: true }
  },
  {
    chapter: 2, title: "If I Had Wings",
    story: "Mara, watching a ship labour in the swell, wishes for the impossible — politely, in grammar.",
    sentence: "If I {0} wings, I {1} to the ship myself.",
    slots: [
      { label: "Unreal condition", start: 0, answer: 2, options: [["have", "now"], ["will have", "soon"], ["had", "past"]] },
      { label: "Imagined result", start: 1, answer: 0, options: [["would fly", "soon"], ["will fly", "soon"], ["flew", "past"]] }
    ],
    goals: [
      ["Having wings is unreal now — an imagined present, not a fact.", [[0, 2]]],
      ["Flying to the ship is the imagined result of that unreality.", [[1, 0]]]
    ],
    okText: "For one sentence Mara has wings. She circles the ship, guiding it in from the air.",
    badText: "The wish is stated as a plan. Reality, unimpressed, keeps her on the gallery.",
    ok: { lamp: "lit", ship: "safe", fog: 0, bell: true, bridge: true },
    bad: { lamp: "lit", ship: "approach", fog: 1, bell: false, bridge: true }
  },
  {
    chapter: 2, title: "The Cart and the Tide",
    story: "Yesterday's regret, perfectly preserved. The bridge, the cart, the tide that won.",
    sentence: "If we {0} the bridge earlier, the cart {1} crossed before the tide.",
    slots: [
      { label: "Past regret", start: 1, answer: 0, options: [["had raised", "past"], ["raise", "now"], ["will raise", "soon"]] },
      { label: "Lost result", start: 0, answer: 1, options: [["will have", "soon"], ["would have", "past"], ["has", "now"]] }
    ],
    goals: [
      ["Raising the bridge earlier is an unreal past — it did not happen.", [[0, 0]]],
      ["The cart crossing is the lost past result of that regret.", [[1, 1]]]
    ],
    okText: "The regret is named exactly, and the harbour learns. Tonight the bridge rises early.",
    badText: "Regret mistimed is just confusion; the tide takes the causeway again.",
    ok: { lamp: "lit", ship: "safe", fog: 0, bell: false, bridge: true },
    bad: { lamp: "dim", ship: "approach", fog: 1, bell: false, bridge: false }
  },
  {
    chapter: 2, title: "Done by Mara, Every Evening",
    story: "The lamp does not light itself. Put the receiver first and the doer after 'by'.",
    sentence: "Every evening the lamp {0} by Mara, and the log {1} in ink.",
    slots: [
      { label: "Lamp, routine", start: 0, answer: 2, options: [["was lit", "past"], ["will be lit", "soon"], ["is lit", "now"]] },
      { label: "Log, routine", start: 0, answer: 1, options: [["was written", "past"], ["is written", "now"], ["will be written", "soon"]] }
    ],
    goals: [
      ["The lamp receives the action, as a present routine.", [[0, 2]]],
      ["The log receives the writing, as a present routine.", [[1, 1]]]
    ],
    okText: "Passive, present, punctual: lamp lit, log written, every single evening.",
    badText: "The routine slips into another tense and tonight's page stays blank.",
    ok: { lamp: "lit", ship: "safe", fog: 0, bell: false, bridge: true },
    bad: { lamp: "dark", ship: "approach", fog: 1, bell: false, bridge: true }
  },
  {
    chapter: 2, title: "What the Storm Did",
    story: "Last night's damage report. The storm acted; the bridge and bell received.",
    sentence: "Last night the bridge {0} by the storm, and the bell {1} by the wind.",
    slots: [
      { label: "Bridge, last night", start: 1, answer: 0, options: [["was broken", "past"], ["is broken", "now"], ["will be broken", "soon"]] },
      { label: "Bell, last night", start: 0, answer: 2, options: [["is rung", "now"], ["will be rung", "soon"], ["was rung", "past"]] }
    ],
    goals: [
      ["The bridge received the breaking, completed last night.", [[0, 0]]],
      ["The bell received the ringing, completed last night.", [[1, 2]]]
    ],
    okText: "Damage honestly reported in the passive past. Repairs begin at dawn.",
    badText: "Last night's storm is reported in the wrong tense, and nobody sends the repair crew.",
    ok: { lamp: "lit", ship: "safe", fog: 0, bell: true, bridge: false },
    bad: { lamp: "dim", ship: "wreck", fog: 2, bell: false, bridge: false }
  },
  {
    chapter: 2, title: "The Last Sentence",
    story: "One ship, one lamp, one harbour holding its breath. Condition, passive, dawn — all of it, now.",
    sentence: "If the lamp {0} tonight, the ship {1} home, and every window in the harbour {2} by dawn.",
    slots: [
      { label: "Condition", start: 0, answer: 1, options: [["was lit", "past"], ["is lit", "now"], ["would be lit", "soon"]] },
      { label: "Ship, guided", start: 1, answer: 0, options: [["will be guided", "soon"], ["is guided", "now"], ["was guided", "past"]] },
      { label: "Windows at dawn", start: 0, answer: 2, options: [["glowed", "past"], ["would glow", "soon"], ["will glow", "soon"]] }
    ],
    goals: [
      ["Lighting the lamp tonight is a real, open condition (passive).", [[0, 1]]],
      ["The ship will receive guidance home — future passive.", [[1, 0]]],
      ["Every window glowing is the promised dawn result.", [[2, 2]]]
    ],
    okText: "The lamp is lit. The ship is guided home. By dawn, every window in the harbour glows.",
    badText: "So close to dawn, the sentence falters — and the harbour holds its breath a little longer.",
    ok: { lamp: "lit", ship: "home", fog: 0, bell: true, bridge: true, dawn: true, windows: true },
    bad: { lamp: "dark", ship: "wreck", fog: 2, bell: false, bridge: true }
  }
];
