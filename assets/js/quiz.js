(function () {
  'use strict';

  // Render a quiz question into a container element.
  // q = { id, scenario, question, options: [], answer: number, explanation: string }
  function renderQuestion(container, q, index) {
    const wrap = document.createElement('div');
    wrap.className = 'quiz';
    wrap.dataset.qid = q.id;

    const meta = document.createElement('div');
    meta.className = 'quiz-meta';
    meta.innerHTML = '<span>Question ' + (index + 1) + '</span><span>' + (q.tag || 'Scenario') + '</span>';
    wrap.appendChild(meta);

    if (q.scenario) {
      const scen = document.createElement('div');
      scen.className = 'scenario';
      scen.textContent = q.scenario;
      wrap.appendChild(scen);
    }

    const qEl = document.createElement('div');
    qEl.className = 'question';
    qEl.textContent = q.question;
    wrap.appendChild(qEl);

    const ul = document.createElement('ul');
    ul.className = 'options';
    const letters = ['A', 'B', 'C', 'D', 'E'];
    q.options.forEach(function (opt, i) {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.innerHTML = '<span class="letter">' + letters[i] + '</span><span class="text"></span>';
      btn.querySelector('.text').textContent = opt;
      btn.addEventListener('click', function () { onAnswer(wrap, q, i, btn); });
      li.appendChild(btn);
      ul.appendChild(li);
    });
    wrap.appendChild(ul);

    const exp = document.createElement('div');
    exp.className = 'explanation';
    exp.innerHTML = '<strong>Explanation: </strong>';
    const expText = document.createElement('span');
    expText.textContent = q.explanation;
    exp.appendChild(expText);
    wrap.appendChild(exp);

    container.appendChild(wrap);
  }

  function onAnswer(wrap, q, choiceIdx, btn) {
    const buttons = wrap.querySelectorAll('.options button');
    if (Array.prototype.some.call(buttons, function (b) { return b.disabled; })) return;
    buttons.forEach(function (b, i) {
      b.disabled = true;
      if (i === q.answer) b.classList.add('correct');
      if (i === choiceIdx && i !== q.answer) b.classList.add('incorrect');
    });
    wrap.querySelector('.explanation').classList.add('visible');
    recordAnswer(q.id, choiceIdx === q.answer);
    updateScoreBar();
  }

  // Score tracking via localStorage keyed by module slug.
  function moduleSlug() {
    return (document.body.dataset.moduleSlug || 'default').toLowerCase();
  }
  function storageKey() { return 'cism-prep:' + moduleSlug(); }

  function loadState() {
    try {
      const raw = localStorage.getItem(storageKey());
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  }
  function saveState(s) {
    try { localStorage.setItem(storageKey(), JSON.stringify(s)); } catch (e) {}
  }
  function recordAnswer(qid, correct) {
    const s = loadState();
    s[qid] = { correct: !!correct, ts: Date.now() };
    saveState(s);
  }

  function updateScoreBar() {
    const bar = document.getElementById('score-bar');
    if (!bar) return;
    const total = window.__cismTotalQuestions || 0;
    const s = loadState();
    let answered = 0, correct = 0;
    Object.keys(s).forEach(function (k) {
      answered++;
      if (s[k].correct) correct++;
    });
    bar.querySelector('.score').textContent = correct + ' / ' + answered + ' correct';
    bar.querySelector('.progress').textContent = answered + ' of ' + total + ' answered';
  }

  function resetModule() {
    if (!confirm('Reset your progress for this module?')) return;
    localStorage.removeItem(storageKey());
    location.reload();
  }

  // Replays prior answers from localStorage so reloads don't lose state.
  function replayState() {
    const s = loadState();
    document.querySelectorAll('.quiz').forEach(function (wrap) {
      const qid = wrap.dataset.qid;
      if (!s[qid]) return;
      const q = (window.__cismQuestionsById || {})[qid];
      if (!q) return;
      const buttons = wrap.querySelectorAll('.options button');
      const wasCorrect = s[qid].correct;
      buttons.forEach(function (b, i) {
        b.disabled = true;
        if (i === q.answer) b.classList.add('correct');
      });
      if (!wasCorrect) {
        // We don't know which wrong choice they picked; just mark explanation visible.
      }
      wrap.querySelector('.explanation').classList.add('visible');
    });
  }

  // Public: render all questions tagged with a sub-module section into the matching container.
  // Call after DOMContentLoaded with a flat array of questions and a mapping from submoduleId -> containerId.
  window.CISM = {
    render: function (questions, mapping) {
      const byId = {};
      questions.forEach(function (q) { byId[q.id] = q; });
      window.__cismQuestionsById = byId;
      window.__cismTotalQuestions = questions.length;

      Object.keys(mapping).forEach(function (subId) {
        const containerId = mapping[subId];
        const container = document.getElementById(containerId);
        if (!container) return;
        const subQs = questions.filter(function (q) { return q.sub === subId; });
        subQs.forEach(function (q, i) { renderQuestion(container, q, i); });
      });

      replayState();
      updateScoreBar();

      const reset = document.getElementById('reset-module');
      if (reset) reset.addEventListener('click', resetModule);
    }
  };
})();
