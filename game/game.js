// Tense & Consequence — game logic. Grammar is physics: commit an edit,
// and watch the harbour rearrange itself around the sentence you chose.
// and the harbour rearranges itself to match your sentence.
(function () {
  "use strict";

  var LEVELS = window.LEVELS, CHAPTERS = window.CHAPTERS;
  var panel = document.getElementById("panel");
  var sceneEl = document.getElementById("scene");
  var mapEl = document.getElementById("chapterMap");
  var scoreEl = document.getElementById("scoreVal");
  var oilEl = document.getElementById("oilVal");
  var consequenceEl = document.getElementById("consequence");
  var timelineEl = document.getElementById("timelineTrack");

  var state = null;

  function freshState() {
    return {
      screen: "cover", level: 0, draft: [], activeSlot: 0,
      phase: "editing", feedback: null, lastFailedDraft: "",
      failedAttempts: 0, score: 0, oil: 3, perfect: 0, failures: 0,
      chapterStart: { score: 0, perfect: 0, failures: 0 },
      lastPoints: 0, lastParBonus: 0
    };
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function level() { return LEVELS[state.level]; }
  function parOf(lv) {
    return lv.slots.filter(function (s) { return s.start !== s.answer; }).length;
  }
  function editsUsed() {
    return level().slots.filter(function (s, i) { return state.draft[i] !== s.start; }).length;
  }
  function oilDots() {
    var out = "";
    for (var i = 0; i < 3; i++) out += i < state.oil ? "●" : "○";
    return out;
  }

  function setConsequence(text, cls) {
    consequenceEl.textContent = text;
    consequenceEl.className = "consequence" + (cls ? " " + cls : "");
  }

  function renderHeader() {
    scoreEl.textContent = state.score;
    oilEl.textContent = oilDots();
    oilEl.setAttribute("aria-label", state.oil + " of 3 lantern oil left in this chapter");
    var html = "";
    LEVELS.forEach(function (lv, i) {
      if (i === 6 || i === 12) html += '<span class="map-gap" aria-hidden="true"></span>';
      var cls = "dot";
      if (state.screen === "finale" || i < state.level) cls += " done";
      else if (state.screen === "level" && i === state.level) cls += " current";
      html += '<span class="' + cls + '" title="Sentence ' + (i + 1) + ": " + esc(lv.title) + '">' + (i + 1) + "</span>";
    });
    mapEl.innerHTML = html;
  }

  function renderTimeline() {
    var marks = { past: [], now: [], soon: [], never: [] };
    if (state.screen === "level") {
      level().slots.forEach(function (slot, i) {
        marks[slot.options[state.draft[i]][1]].push("S" + (i + 1));
      });
    }
    Array.prototype.forEach.call(timelineEl.querySelectorAll(".tseg"), function (seg) {
      var list = marks[seg.getAttribute("data-time")] || [];
      seg.querySelector(".tmarks").innerHTML = list.map(function (m) {
        return '<span class="tmark">' + m + "</span>";
      }).join("");
    });
  }

  function renderAll() { renderHeader(); renderTimeline(); }

  // ---------------- cover ----------------
  function showCover() {
    state.screen = "cover";
    window.renderScene(sceneEl, { lamp: "lit", ship: "safe", fog: 0, bell: true, bridge: true });
    setConsequence("The lamp is lit, the ship is safe — for exactly as long as your grammar says so.", "");
    panel.innerHTML =
      '<p class="eyebrow">18 sentences · 3 chapters · 1 lighthouse</p>' +
      '<h1 class="title">TENSE <span class="amp">&amp;</span><br>CONSEQUENCE</h1>' +
      '<p class="tagline">Grammar is physics. Change a tense, a modal, a voice — ' +
      "and the harbour <b>rewrites itself</b> to match. Ships live or wreck on your verbs.</p>" +
      '<ol class="howto">' +
      "<li><span class=\"n\">1</span><span>Read the <b>goals</b>: what must be true in the harbour.</span></li>" +
      "<li><span class=\"n\">2</span><span>Tap a glowing <b>slot</b> in the sentence, then pick a chip to rewrite it. Watch the timeline ribbon move.</span></li>" +
      "<li><span class=\"n\">3</span><span><b>Commit the edit.</b> The scene obeys your sentence — lamp, ship, bell, fog and bridge included.</span></li>" +
      "<li><span class=\"n\">4</span><span>A wrong sentence burns <b>lantern oil</b> (3 per chapter). Run dry and the chapter restarts. Edit at or under <b>par</b> for bonus points.</span></li>" +
      "</ol>" +
      '<p class="twist">The twist: every chip is grammatical English. Only one combination makes the goals true — ' +
      "the rest are fluent ways to sink a ship.</p>" +
      '<p class="controls">Mouse or touch works. Keyboard: <kbd>Tab</kbd> move · <kbd>←</kbd><kbd>→</kbd> switch slot · ' +
      "<kbd>1</kbd>–<kbd>3</kbd> pick a chip · <kbd>C</kbd> commit / continue.</p>" +
      '<button class="big-btn" id="startBtn">▶&nbsp; Start — Sentence 1 of 18</button>';
    document.getElementById("startBtn").addEventListener("click", function () { startGame(true); });
    renderAll();
  }

  function startGame(focus) {
    var keep = state.screen;
    state = freshState();
    state.screen = "level";
    loadLevel(0, focus);
    void keep;
  }

  // ---------------- levels ----------------
  function loadLevel(index, focus) {
    state.level = index;
    state.screen = "level";
    var lv = level();
    if (index % 6 === 0) {
      state.oil = 3;
      state.chapterStart = { score: state.score, perfect: state.perfect, failures: state.failures };
    }
    state.draft = lv.slots.map(function (s) { return s.start; });
    state.activeSlot = 0;
    state.phase = "editing";
    state.feedback = null;
    state.lastFailedDraft = "";
    state.failedAttempts = 0;
    window.renderScene(sceneEl, {
      lamp: "dim", ship: "approach", fog: index % 3 === 2 ? 1 : 0,
      bell: false, bridge: lv.ok.bridge !== false
    });
    setConsequence("Sentence " + (index + 1) + " of 18 — the harbour waits for your edit.", "");
    renderLevel(focus);
  }

  function sentenceHtml(lv) {
    return lv.sentence.replace(/\{(\d+)\}/g, function (_, n) {
      var i = Number(n);
      var cls = "slot" + (i === state.activeSlot ? " active" : "");
      return '<button type="button" class="' + cls + '" data-slot="' + i + '" ' +
        'aria-label="Slot ' + (i + 1) + ", " + esc(lv.slots[i].label) + '">' +
        esc(lv.slots[i].options[state.draft[i]][0]) + "</button>";
    });
  }

  function renderLevel(focus) {
    var lv = level(), par = parOf(lv), budget = Math.min(lv.slots.length, par + 1);
    var edits = editsUsed();
    var locked = state.phase === "success" || state.phase === "restart";

    var goals = lv.goals.map(function (goal, gi) {
      var cls = "", icon = "○";
      if (state.feedback) {
        cls = state.feedback[gi] ? "pass" : "fail";
        icon = state.feedback[gi] ? "✓" : "✗";
      }
      return '<li class="' + cls + '"><span class="goal-icon">' + icon + "</span><span>" + esc(goal[0]) + "</span></li>";
    }).join("");

    var chipGroups = lv.slots.map(function (slot, si) {
      var chips = slot.options.map(function (opt, oi) {
        return '<button type="button" class="chip' + (state.draft[si] === oi ? " selected" : "") +
          '" data-slot="' + si + '" data-chip="' + oi + '"' + (locked ? " disabled" : "") +
          ' aria-pressed="' + (state.draft[si] === oi) + '">' +
          '<span class="key">' + (oi + 1) + "</span>" + esc(opt[0]) + "</button>";
      }).join("");
      return '<div class="chip-row' + (si === state.activeSlot ? " active" : "") + '">' +
        '<span class="slot-label">Slot ' + (si + 1) + "<br>" + esc(slot.label) + "</span>" +
        '<div class="chips">' + chips + "</div></div>";
    }).join("");

    var result = "", action = "", hint = "";
    if (state.phase === "success") {
      var perfectNote = state.failedAttempts === 0 && edits <= par ? " Perfect edit!" : "";
      result = '<p class="result show good">✓ <b>Every goal true.</b> ' + esc(lv.okText) +
        '<br><b class="score-line">+' + state.lastPoints + " points</b> (100 base" +
        (state.lastParBonus ? " + " + state.lastParBonus + " par bonus" : "") +
        (state.failedAttempts ? " − " + state.failedAttempts * 15 + " for burned oil" : "") + ")." + perfectNote + "</p>";
      action = '<button class="commit-btn next" id="actionBtn">' +
        (state.level === 17 ? "See the dawn →" : "Next sentence →") + "</button>";
      hint = "Press <kbd>C</kbd> to continue.";
    } else if (state.phase === "restart") {
      result = '<p class="result show bad">✗ ' + esc(lv.badText) +
        "<br><b>The lantern oil is gone.</b> The chapter restarts — score returns to where the chapter began.</p>";
      action = '<button class="commit-btn next" id="actionBtn">Restart ' + esc(CHAPTERS[lv.chapter].name.split(" — ")[0]) + "</button>";
      hint = "Press <kbd>C</kbd> to restart the chapter.";
    } else {
      if (state.phase === "failed") {
        var failedCount = state.feedback.filter(function (f) { return !f; }).length;
        result = '<p class="result show bad">✗ <b>' + failedCount + " goal" + (failedCount > 1 ? "s" : "") +
          " failed.</b> " + esc(lv.badText) + "<br>One oil burned (" + oilDots() +
          " left). Your draft is kept — revise a chip and commit again.</p>";
      }
      var unchanged = state.draft.join(",") === state.lastFailedDraft;
      var canCommit = edits > 0 && edits <= budget && !unchanged;
      action = '<button class="commit-btn" id="actionBtn"' + (canCommit ? "" : " disabled") + ">" +
        (state.phase === "failed" ? "Commit Revised Edit" : "Commit Edit") + "</button>";
      hint = edits === 0 ? "Change at least one slot, then commit."
        : edits > budget ? "Over budget — change a slot back to undo an edit."
        : unchanged ? "Change a chip first — the harbour already answered this draft."
        : "The scene will obey this exact sentence. Press <kbd>C</kbd> to commit.";
    }

    var chapterIntro = state.level % 6 === 0
      ? '<p class="twist">' + esc(CHAPTERS[lv.chapter].sub) + " Lantern oil refilled: ●●●</p>" : "";

    panel.innerHTML =
      '<div class="level-head"><span class="chapter-label">' + esc(CHAPTERS[lv.chapter].name) + "</span>" +
      '<span class="level-count">Sentence ' + (state.level + 1) + " / 18</span></div>" +
      '<h2 class="level-title">' + esc(lv.title) + "</h2>" +
      '<p class="story">' + esc(lv.story) + "</p>" + chapterIntro +
      '<ul class="goals" aria-label="Goals">' + goals + "</ul>" +
      '<p class="sentence">' + sentenceHtml(lv) + "</p>" +
      '<div class="chip-groups">' + chipGroups + "</div>" +
      '<p class="budget"><span>Edits used <b class="' + (edits > budget ? "over" : "") + '">' + edits +
      "</b> · Par <b>" + par + "</b> · Budget <b>" + budget + "</b></span>" +
      "<span>Oil <b>" + oilDots() + "</b></span></p>" +
      result + action +
      '<p class="hint">' + hint + "</p>";

    Array.prototype.forEach.call(panel.querySelectorAll(".slot"), function (btn) {
      btn.addEventListener("click", function () {
        state.activeSlot = Number(btn.getAttribute("data-slot"));
        renderLevel(false);
      });
    });
    Array.prototype.forEach.call(panel.querySelectorAll(".chip"), function (btn) {
      btn.addEventListener("click", function () {
        pickChip(Number(btn.getAttribute("data-slot")), Number(btn.getAttribute("data-chip")));
      });
    });
    var actionBtn = document.getElementById("actionBtn");
    if (actionBtn) actionBtn.addEventListener("click", doAction);
    renderAll();
    if (focus) {
      var first = panel.querySelector(".slot");
      if (first) first.focus({ preventScroll: true });
    }
  }

  function pickChip(slot, chip) {
    if (state.screen !== "level" || state.phase === "success" || state.phase === "restart") return;
    state.activeSlot = slot;
    if (state.draft[slot] !== chip) {
      state.draft[slot] = chip;
      if (state.phase === "failed") state.feedback = null; // fresh draft, fresh verdict pending
      if (state.phase === "failed") state.phase = "editing"; // revising: back to editing, scene keeps the stakes
    }
    renderLevel(false);
  }

  function doAction() {
    if (state.screen !== "level") return;
    if (state.phase === "success") {
      if (state.level === 17) showFinale();
      else loadLevel(state.level + 1, true);
    } else if (state.phase === "restart") {
      state.score = state.chapterStart.score;
      state.perfect = state.chapterStart.perfect;
      state.failures = state.chapterStart.failures;
      loadLevel(level().chapter * 6, true);
    } else {
      commit();
    }
  }

  function commit() {
    var lv = level(), par = parOf(lv), edits = editsUsed();
    var budget = Math.min(lv.slots.length, par + 1);
    if (edits === 0 || edits > budget) return;
    if (state.draft.join(",") === state.lastFailedDraft) return;

    state.feedback = lv.goals.map(function (goal) {
      return goal[1].every(function (need) { return state.draft[need[0]] === need[1]; });
    });

    if (state.feedback.every(Boolean)) {
      state.lastParBonus = edits <= par ? 50 : edits === par + 1 ? 25 : 0;
      state.lastPoints = Math.max(40, 100 + state.lastParBonus - state.failedAttempts * 15);
      state.score += state.lastPoints;
      if (state.failedAttempts === 0 && edits <= par) state.perfect += 1;
      state.phase = "success";
      window.renderScene(sceneEl, lv.ok);
      setConsequence("✓ " + lv.okText, "good");
    } else {
      state.oil -= 1;
      state.failures += 1;
      state.failedAttempts += 1;
      state.lastFailedDraft = state.draft.join(",");
      state.phase = state.oil <= 0 ? "restart" : "failed";
      window.renderScene(sceneEl, lv.bad);
      setConsequence("✗ " + lv.badText, "bad");
    }
    renderLevel(false);
    var btn = document.getElementById("actionBtn");
    if (btn && !btn.disabled) btn.focus({ preventScroll: true });
  }

  // ---------------- finale ----------------
  function showFinale() {
    state.screen = "finale";
    window.renderScene(sceneEl, { lamp: "lit", ship: "home", fog: 0, bell: true, bridge: true, dawn: true, windows: true });
    setConsequence("Dawn. The ship is home, the lamp still burns, and every window in the harbour glows.", "good");
    var grade = state.score >= 2450 ? "S" : state.score >= 2150 ? "A" : state.score >= 1850 ? "B" : "C";
    var verdict = {
      S: "Keeper of the perfect sentence. The sea itself takes notes.",
      A: "A harbour kept in fine grammar. Mara would sign your log.",
      B: "The light held, mostly on the first try. The gulls approve.",
      C: "Dawn arrived anyway — grammar, like the tide, forgives and returns."
    }[grade];
    panel.innerHTML =
      '<p class="eyebrow">Finale — the lighthouse restored</p>' +
      '<h1 class="title">THE HARBOUR,<br><span class="amp">RESTORED.</span></h1>' +
      '<div class="grade" aria-label="Grade ' + grade + '">' + grade + "</div>" +
      '<p class="tagline">' + verdict + "</p>" +
      '<div class="finale-grid">' +
      "<div><span>Final score</span><strong>" + state.score + "</strong></div>" +
      "<div><span>Perfect edits</span><strong>" + state.perfect + " / 18</strong></div>" +
      "<div><span>Oil left</span><strong>" + oilDots() + "</strong></div>" +
      "<div><span>Sentences wrecked</span><strong>" + state.failures + "</strong></div>" +
      "</div>" +
      '<p class="twist">18 sentences, 3 chapters, 1 lighthouse — and not one ship harmed by a correctly ' +
      "placed verb. Tense, modal and voice: that was the whole physics of the place.</p>" +
      '<button class="big-btn" id="againBtn">↻&nbsp; Play Again</button>';
    document.getElementById("againBtn").addEventListener("click", function () { startGame(true); });
    renderAll();
    document.getElementById("againBtn").focus({ preventScroll: true });
  }

  // ---------------- keyboard ----------------
  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var onButton = e.target && e.target.tagName === "BUTTON";
    if (state.screen === "cover") {
      if ((e.key === "Enter" || e.key === " ") && !onButton) { e.preventDefault(); startGame(true); }
      return;
    }
    if (state.screen === "finale") {
      if ((e.key === "Enter" || e.key === "c" || e.key === "C") && !onButton) { e.preventDefault(); startGame(true); }
      return;
    }
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      var n = level().slots.length;
      state.activeSlot = (state.activeSlot + (e.key === "ArrowRight" ? 1 : n - 1)) % n;
      renderLevel(false);
      var slotBtn = panel.querySelectorAll(".slot")[state.activeSlot];
      if (slotBtn) slotBtn.focus({ preventScroll: true });
    } else if (/^[1-9]$/.test(e.key)) {
      var chip = Number(e.key) - 1;
      if (chip < level().slots[state.activeSlot].options.length) pickChip(state.activeSlot, chip);
    } else if (e.key === "c" || e.key === "C") {
      var btn = document.getElementById("actionBtn");
      if (btn && !btn.disabled) { e.preventDefault(); doAction(); }
    }
  });

  state = freshState();
  showCover();
})();
