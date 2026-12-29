/* =========================================================
   NPTE Prep Portal — Practice Quiz Engine (with filtering)
   Renders QUIZ_QUESTIONS (from quiz-data.js).
   Flow:
     1. Filter screen — choose a domain (and optional subtopic)
        or "All Questions"
     2. One question at a time with instant feedback + rationale
     3. Final score / domain breakdown screen
   ========================================================= */

(function () {
  const root = document.getElementById("quiz-root");
  if (!root) return; // not on the quiz page

  let questions = [];      // active (filtered) question set for this run
  let current = 0;
  let answered = false;
  const userAnswers = [];  // { correct: bool, domain: string }

  renderFilterScreen();

  // ---------- helpers ----------
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getDomains() {
    return [...new Set(QUIZ_QUESTIONS.map((q) => q.domain))].sort();
  }

  function getSubtopics(domain) {
    return [...new Set(
      QUIZ_QUESTIONS.filter((q) => q.domain === domain).map((q) => q.subtopic)
    )].sort();
  }

  // ---------- screen: filter / setup ----------
  function renderFilterScreen() {
    const domains = getDomains();
    const totalCount = QUIZ_QUESTIONS.length;

    const domainOptionsHtml = domains
      .map((d) => {
        const count = QUIZ_QUESTIONS.filter((q) => q.domain === d).length;
        return `<option value="${d}">${d} (${count})</option>`;
      })
      .join("");

    root.innerHTML = `
      <div class="quiz-shell">
        <div class="quiz-card filter-card">
          <h3 style="margin-top:0;">Build Your Quiz</h3>
          <p style="color:#44605e; font-size:0.92rem; margin-top:0;">
            Choose a content area to focus your practice, or quiz yourself on
            the full mixed bank (${totalCount} questions total).
          </p>

          <label class="filter-label" for="domain-select">Content Area</label>
          <select id="domain-select" class="filter-select">
            <option value="__all__">All Questions (${totalCount})</option>
            ${domainOptionsHtml}
          </select>

          <div id="subtopic-wrap" style="display:none; margin-top:14px;">
            <label class="filter-label" for="subtopic-select">Subtopic (optional)</label>
            <select id="subtopic-select" class="filter-select">
              <option value="__all__">All subtopics</option>
            </select>
          </div>

          <div class="quiz-nav-row" style="margin-top:22px;">
            <button class="btn" id="start-quiz-btn">Start Quiz →</button>
          </div>
        </div>
      </div>
    `;

    const domainSelect = document.getElementById("domain-select");
    const subtopicWrap = document.getElementById("subtopic-wrap");
    const subtopicSelect = document.getElementById("subtopic-select");

    domainSelect.addEventListener("change", () => {
      const val = domainSelect.value;
      if (val === "__all__") {
        subtopicWrap.style.display = "none";
        subtopicSelect.innerHTML = '<option value="__all__">All subtopics</option>';
        return;
      }
      const subtopics = getSubtopics(val);
      subtopicSelect.innerHTML =
        '<option value="__all__">All subtopics</option>' +
        subtopics
          .map((s) => {
            const count = QUIZ_QUESTIONS.filter(
              (q) => q.domain === val && q.subtopic === s
            ).length;
            return `<option value="${s}">${s} (${count})</option>`;
          })
          .join("");
      subtopicWrap.style.display = "block";
    });

    document.getElementById("start-quiz-btn").addEventListener("click", () => {
      const domainVal = domainSelect.value;
      const subtopicVal = subtopicWrap.style.display !== "none"
        ? subtopicSelect.value
        : "__all__";

      let pool = QUIZ_QUESTIONS;
      if (domainVal !== "__all__") {
        pool = pool.filter((q) => q.domain === domainVal);
      }
      if (subtopicVal !== "__all__") {
        pool = pool.filter((q) => q.subtopic === subtopicVal);
      }

      if (pool.length === 0) {
        alert("No questions match that filter yet. Try a broader selection.");
        return;
      }

      questions = shuffle(pool);
      current = 0;
      userAnswers.length = 0;
      renderQuestion();
    });
  }

  // ---------- screen: active question ----------
  function renderQuestion() {
    const q = questions[current];
    const total = questions.length;
    const scoreSoFar = userAnswers.filter((a) => a.correct).length;

    root.innerHTML = `
      <div class="quiz-shell">
        <div class="quiz-progress-row">
          <span class="quiz-progress-text">Question ${current + 1} of ${total}</span>
          <span class="quiz-score-pill">Score: ${scoreSoFar} / ${userAnswers.length}</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${(current / total) * 100}%;"></div>
        </div>

        <div class="quiz-card">
          <span class="domain-tag">${q.domain} · ${q.subtopic}</span>
          <p class="q-stem">${q.stem}</p>

          <div class="q-options" id="q-options"></div>

          <div class="feedback-banner" id="feedback-banner"></div>
          <div class="rationale-box" id="rationale-box"></div>

          <div class="quiz-nav-row">
            <button class="btn" id="next-btn" disabled>
              ${current === total - 1 ? "See Results" : "Next Question"} →
            </button>
          </div>
        </div>
      </div>
    `;

    const optionsWrap = document.getElementById("q-options");
    const letters = ["A", "B", "C", "D"];
    q.options.forEach((optText, i) => {
      const btn = document.createElement("button");
      btn.className = "q-option";
      btn.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${optText}</span>`;
      btn.addEventListener("click", () => selectAnswer(i));
      optionsWrap.appendChild(btn);
    });

    document.getElementById("next-btn").addEventListener("click", goNext);
    answered = false;
  }

  function selectAnswer(i) {
    if (answered) return;
    answered = true;
    const q = questions[current];
    const isCorrect = i === q.correctIndex;

    userAnswers.push({ correct: isCorrect, domain: q.domain });

    const optionButtons = document.querySelectorAll(".q-option");
    optionButtons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correctIndex) {
        btn.classList.add("correct");
      } else if (idx === i) {
        btn.classList.add("incorrect");
      } else {
        btn.classList.add("dim");
      }
    });

    const banner = document.getElementById("feedback-banner");
    banner.classList.add("show", isCorrect ? "correct" : "incorrect");
    banner.textContent = isCorrect
      ? "✓ Correct!"
      : `✗ Not quite — correct answer: ${["A", "B", "C", "D"][q.correctIndex]}`;

    const rationale = document.getElementById("rationale-box");
    rationale.classList.add("show");
    rationale.innerHTML = `<strong>Rationale:</strong> ${q.rationale}
      <span class="ref-line">Reference: ${q.reference}</span>`;

    document.getElementById("next-btn").disabled = false;

    const scoreSoFar = userAnswers.filter((a) => a.correct).length;
    document.querySelector(".quiz-score-pill").textContent =
      `Score: ${scoreSoFar} / ${userAnswers.length}`;
  }

  function goNext() {
    if (current < questions.length - 1) {
      current++;
      renderQuestion();
    } else {
      renderResults();
    }
  }

  // ---------- screen: results ----------
  function renderResults() {
    const total = questions.length;
    const correctCount = userAnswers.filter((a) => a.correct).length;
    const pct = Math.round((correctCount / total) * 100);

    const domainStats = {};
    userAnswers.forEach((a) => {
      if (!domainStats[a.domain]) domainStats[a.domain] = { correct: 0, total: 0 };
      domainStats[a.domain].total++;
      if (a.correct) domainStats[a.domain].correct++;
    });

    const breakdownRows = Object.keys(domainStats)
      .map((domain) => {
        const s = domainStats[domain];
        return `<div class="row"><span>${domain}</span><span class="count">${s.correct} / ${s.total}</span></div>`;
      })
      .join("");

    root.innerHTML = `
      <div class="quiz-shell">
        <div class="quiz-card quiz-results">
          <div class="big-score">${pct}%</div>
          <p class="score-sub">You answered ${correctCount} of ${total} questions correctly.</p>
          <div class="domain-breakdown">${breakdownRows}</div>
          <div class="actions">
            <button class="btn" id="retry-btn">Retake (Same Filter)</button>
            <button class="btn ghost" id="new-filter-btn">Choose New Filter</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("retry-btn").addEventListener("click", () => {
      current = 0;
      userAnswers.length = 0;
      questions = shuffle(questions);
      renderQuestion();
    });

    document.getElementById("new-filter-btn").addEventListener("click", renderFilterScreen);
  }
})();
