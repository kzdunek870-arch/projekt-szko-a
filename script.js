const quizzes = [
  {
    id: 1, title: "Historia Polski", category: "Historia", emoji: "🏰",
    description: "Od pierwszych Piastów po współczesne dzieje Polski.",
    questions: [
      {q:"W którym roku odbył się chrzest Polski?",a:["966","1000","1025","1410"],correct:0,info:"Chrzest Polski datuje się na 966 rok."},
      {q:"Kto był pierwszym koronowanym królem Polski?",a:["Mieszko I","Bolesław Chrobry","Kazimierz Wielki","Władysław Jagiełło"],correct:1,info:"Bolesław Chrobry został koronowany w 1025 roku."},
      {q:"W którym roku odbyła się bitwa pod Grunwaldem?",a:["966","1410","1525","1683"],correct:1,info:"Bitwa pod Grunwaldem miała miejsce 15 lipca 1410 roku."},
      {q:"W którym roku uchwalono Konstytucję 3 maja?",a:["1772","1791","1795","1918"],correct:1,info:"Konstytucję uchwalono 3 maja 1791 roku."},
      {q:"Kiedy Polska odzyskała niepodległość po zaborach?",a:["1905","1914","1918","1921"],correct:2,info:"Za symboliczną datę odzyskania niepodległości uznaje się 11 listopada 1918 roku."}
    ]
  },
  {
    id: 2, title: "Geografia Polski", category: "Geografia", emoji: "🗺�?,
    description: "Miasta, rzeki, góry i granice naszego kraju.",
    questions: [
      {q:"Jaka jest stolica Polski?",a:["Kraków","Warszawa","Gdańsk","Poznań"],correct:1,info:"Stolicą Polski jest Warszawa."},
      {q:"Jaka jest najdłuższa rzeka Polski?",a:["Odra","Warta","Wisła","Bug"],correct:2,info:"Wisła ma około 1047 km długości."},
      {q:"Jakie góry leżą na południu Polski?",a:["Sudety i Karpaty","Alpy i Pireneje","Apeniny i Karpaty","Ural i Sudety"],correct:0,info:"Do polskich pasm górskich należą m.in. Sudety i Karpaty."},
      {q:"Z jakim morzem graniczy Polska?",a:["Morzem Czarnym","Morzem Bałtyckim","Morzem Północnym","Morzem Adriatyckim"],correct:1,info:"Polska ma dostęp do Morza Bałtyckiego."},
      {q:"Które miasto leży nad Motławą?",a:["Lublin","Gdańsk","Zakopane","Rzeszów"],correct:1,info:"Motława przepływa przez Gdańsk."}
    ]
  },
  {
    id: 3, title: "Symbole narodowe", category: "Kultura", emoji: "🇵🇱",
    description: "Flaga, godło, hymn i polskie tradycje.",
    questions: [
      {q:"Jakie kolory ma flaga Polski?",a:["Niebieski i biały","Biały i czerwony","Czerwony i czarny","Biały i zielony"],correct:1,info:"Barwy narodowe Polski to biel i czerwień."},
      {q:"Jak nazywa się polski hymn narodowy?",a:["Rota","Bogurodzica","Mazurek Dąbrowskiego","Warszawianka"],correct:2,info:"Hymnem Polski jest Mazurek Dąbrowskiego."},
      {q:"Jakie zwierzę widnieje w polskim godle?",a:["Orzeł biały","Biały lew","Żubr","Biały sokół"],correct:0,info:"Godłem Polski jest biały orzeł w koronie na czerwonym polu."},
      {q:"Kiedy obchodzimy Narodowe Święto Niepodległości?",a:["1 maja","3 maja","11 listopada","15 sierpnia"],correct:2,info:"Święto Niepodległości obchodzimy 11 listopada."},
      {q:"Kiedy obchodzimy Święto Konstytucji 3 maja?",a:["3 maja","2 maja","1 sierpnia","6 stycznia"],correct:0,info:"Święto upamiętnia uchwalenie konstytucji w 1791 roku."}
    ]
  },
  {
    id: 4, title: "Polska przyroda", category: "Przyroda", emoji: "🌳",
    description: "Parki narodowe, zwierzęta i wyjątkowe krajobrazy.",
    questions: [
      {q:"Które zwierzę jest symbolem Puszczy Białowieskiej?",a:["Łoś","Żubr","Ryś","Wilk"],correct:1,info:"Puszcza Białowieska jest znana z populacji żubrów."},
      {q:"Jak nazywa się najwyższy szczyt Polski?",a:["Śnieżka","Babia Góra","Rysy","Giewont"],correct:2,info:"Najwyższy punkt Polski znajduje się na Rysach i ma 2499 m n.p.m."},
      {q:"W jakim paśmie górskim leżą Rysy?",a:["Bieszczady","Tatry","Karkonosze","Góry Świętokrzyskie"],correct:1,info:"Rysy znajdują się w Tatrach."},
      {q:"Który park narodowy słynie z ruchomych wydm?",a:["Słowiński Park Narodowy","Tatrzański Park Narodowy","Biebrzański Park Narodowy","Ojcowski Park Narodowy"],correct:0,info:"Ruchome wydmy są jedną z największych atrakcji Słowińskiego Parku Narodowego."},
      {q:"Jakie morze znajduje się przy polskim wybrzeżu?",a:["Bałtyckie","Czarne","Egejskie","Jońskie"],correct:0,info:"Polskie wybrzeże leży nad Morzem Bałtyckim."}
    ]
  },
  {
    id: 5, title: "Polska kultura", category: "Kultura", emoji: "🎭",
    description: "Literatura, muzyka, sztuka i polscy twórcy.",
    questions: [
      {q:"Kto napisał „Pana Tadeusza�?",a:["Juliusz Słowacki","Adam Mickiewicz","Henryk Sienkiewicz","Bolesław Prus"],correct:1,info:"Pan Tadeusz to epopeja narodowa Adama Mickiewicza."},
      {q:"Który polski kompozytor tworzył słynne polonezy i mazurki?",a:["Fryderyk Chopin","Stanisław Moniuszko","Witold Lutosławski","Krzysztof Penderecki"],correct:0,info:"Fryderyk Chopin zasłynął m.in. z mazurków i polonezów."},
      {q:"Kto napisał „Quo vadis�?",a:["Adam Mickiewicz","Henryk Sienkiewicz","Stefan Żeromski","Wisława Szymborska"],correct:1,info:"Autorem powieści jest Henryk Sienkiewicz."},
      {q:"Która polska poetka otrzymała literacką Nagrodę Nobla w 1996 roku?",a:["Maria Konopnicka","Wisława Szymborska","Eliza Orzeszkowa","Halina Poświatowska"],correct:1,info:"Wisława Szymborska otrzymała Nagrodę Nobla w dziedzinie literatury w 1996 roku."},
      {q:"W którym mieście znajduje się Wawel?",a:["Warszawa","Kraków","Wrocław","Toruń"],correct:1,info:"Zamek Królewski na Wawelu znajduje się w Krakowie."}
    ]
  },
  {
    id: 6, title: "Wiedza ogólna o Polsce", category: "Wiedza ogólna", emoji: "🧠",
    description: "Sprawdź swoją ogólną wiedzę o naszym kraju.",
    questions: [
      {q:"Ile województw ma Polska?",a:["12","14","16","18"],correct:2,info:"Polska jest podzielona na 16 województw."},
      {q:"Jaka waluta obowiązuje w Polsce?",a:["Euro","Złoty","Korona","Frank"],correct:1,info:"Walutą Polski jest złoty polski (PLN)."},
      {q:"Jak nazywa się parlament Polski?",a:["Sejm i Senat","Kongres i Senat","Rada Królewska","Zgromadzenie Federalne"],correct:0,info:"Polski parlament składa się z Sejmu i Senatu."},
      {q:"Które miasto słynie z pierników?",a:["Toruń","Sopot","Opole","Kielce"],correct:0,info:"Toruń jest znany z tradycji wypiekania pierników."},
      {q:"Jaki numer alarmowy działa w Polsce i całej Unii Europejskiej?",a:["911","9999","112","101"],correct:2,info:"Numer 112 jest wspólnym numerem alarmowym w Unii Europejskiej."}
    ]
  }
];

const categories = ["Wszystkie", ...new Set(quizzes.map(q => q.category))];
let activeCategory = "Wszystkie";
let currentQuiz = null;
let questionIndex = 0;
let answers = [];
let finished = false;

function readStore(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch { return fallback; }
}
function writeStore(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch { alert("Nie udało się zapisać danych w przeglądarce."); }
}

let ratings = readStore("tp_ratings", {});
let comments = readStore("tp_comments", {});
let stats = readStore("tp_stats", {solved:0, points:0, attempts:{}});

function averageRating(id) {
  const list = ratings[id] || [];
  if (!list.length) return null;
  return list.reduce((sum, r) => sum + r.value, 0) / list.length;
}
function categoryButtons() {
  document.getElementById("categories").innerHTML = categories.map(c =>
    `<button class="category ${c === activeCategory ? "active" : ""}" onclick="setCategory(${JSON.stringify(c)})">${c}</button>`
  ).join("");
}
function setCategory(category) {
  activeCategory = category;
  categoryButtons();
  renderQuizzes();
}
function renderQuizzes() {
  const search = document.getElementById("searchInput").value.toLowerCase().trim();
  const sort = document.getElementById("sortSelect").value;
  let list = quizzes.filter(q =>
    (activeCategory === "Wszystkie" || q.category === activeCategory) &&
    (q.title + " " + q.category + " " + q.description).toLowerCase().includes(search)
  );
  if (sort === "rating") list.sort((a,b) => (averageRating(b.id) || 0) - (averageRating(a.id) || 0));
  if (sort === "title") list.sort((a,b) => a.title.localeCompare(b.title, "pl"));
  if (sort === "questions") list.sort((a,b) => b.questions.length - a.questions.length);

  const grid = document.getElementById("quizGrid");
  if (!list.length) {
    grid.innerHTML = `<div class="empty"><h3>Nie znaleziono testów</h3><p>Spróbuj wpisać inną frazę lub zmienić kategorię.</p><button class="btn btn-light" onclick="clearSearch()">Wyczyść wyszukiwanie</button></div>`;
    return;
  }
  grid.innerHTML = list.map(q => {
    const rating = averageRating(q.id);
    const count = (stats.attempts || {})[q.id] || 0;
    return `<article class="quiz-card">
      <div class="card-art">${q.emoji}</div>
      <div class="card-body">
        <span class="tag">${q.category}</span><h3>${q.title}</h3><p>${q.description}</p>
        <div class="card-meta"><span>📝 ${q.questions.length} pytań</span><span>�?${rating ? rating.toFixed(1) : "Brak ocen"}</span><span>💬 ${(comments[q.id] || []).length}</span><span>�?${count} podejść</span></div>
        <button class="btn btn-primary" onclick="openQuiz(${q.id})">Rozwiąż test �?/button>
      </div></article>`;
  }).join("");
}
function clearSearch() {
  document.getElementById("searchInput").value = "";
  document.getElementById("heroSearch").value = "";
  activeCategory = "Wszystkie";
  categoryButtons();
  renderQuizzes();
}
function searchFromHero() {
  document.getElementById("searchInput").value = document.getElementById("heroSearch").value;
  activeCategory = "Wszystkie";
  categoryButtons();
  renderQuizzes();
  document.getElementById("quizy").scrollIntoView({behavior:"smooth"});
}
function showHome() {
  document.getElementById("homeView").classList.add("active");
  document.getElementById("testView").classList.remove("active");
  document.getElementById("profileView").classList.remove("active");
  currentQuiz = null;
  updateStats();
  renderQuizzes();
  window.scrollTo({top:0, behavior:"smooth"});
}
function openQuiz(id) {
  currentQuiz = quizzes.find(q => q.id === id);
  questionIndex = 0;
  answers = [];
  finished = false;
  document.getElementById("homeView").classList.remove("active");
  document.getElementById("profileView").classList.remove("active");
  document.getElementById("testView").classList.add("active");
  document.getElementById("sideCategory").textContent = currentQuiz.category;
  document.getElementById("sideQuestions").textContent = currentQuiz.questions.length;
  renderRating();
  renderTest();
  renderDiscussion();
  updateSideStats();
  window.scrollTo({top:0, behavior:"smooth"});
}
function renderTest() {
  const panel = document.getElementById("testPanel");
  if (finished) {
    const correct = currentQuiz.questions.reduce((sum,q,i) => sum + (answers[i] === q.correct ? 1 : 0), 0);
    const percent = Math.round(correct / currentQuiz.questions.length * 100);
    panel.innerHTML = `<div class="result">
      <div class="result-emoji">${percent >= 80 ? "🏆" : percent >= 50 ? "👏" : "📚"}</div>
      <span class="tag">${currentQuiz.category}</span><h2>Test ukończony!</h2><p>Twój wynik:</p>
      <div class="result-score">${correct}/${currentQuiz.questions.length}</div><p>Poprawne odpowiedzi: <strong>${percent}%</strong></p>
      <div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div>
      <p>${percent >= 80 ? "Świetna robota! Bardzo dobrze znasz ten temat." : percent >= 50 ? "Nieźle! Jeszcze trochę i będzie perfekcyjnie." : "Warto powtórzyć temat i spróbować ponownie."}</p>
      <button class="btn btn-primary" onclick="restartQuiz()">Spróbuj ponownie</button>
      <button class="btn btn-light" onclick="showHome()">Wróć do testów</button></div>
      <hr class="separator"><h3>📖 Sprawdź odpowiedzi</h3>
      ${currentQuiz.questions.map((q,i) => `<div class="review-item"><strong>${i+1}. ${q.q}</strong>
        <p class="${answers[i] === q.correct ? 'good-answer' : 'bad-answer'}">Twoja odpowiedź: ${answers[i] === undefined ? "Brak odpowiedzi" : escapeHTML(q.a[answers[i]])}</p>
        <p class="good-answer">Poprawna odpowiedź: ${escapeHTML(q.a[q.correct])}</p><p class="muted small">${q.info}</p></div>`).join("")}`;
    return;
  }
  const q = currentQuiz.questions[questionIndex];
  const selected = answers[questionIndex];
  const progress = questionIndex / currentQuiz.questions.length * 100;
  panel.innerHTML = `<span class="tag">${currentQuiz.emoji} ${currentQuiz.category}</span><h2>${currentQuiz.title}</h2>
    <div class="progress-labels"><span>Pytanie ${questionIndex+1} z ${currentQuiz.questions.length}</span><span>${Math.round(progress)}% ukończono</span></div>
    <div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div>
    <h3 class="question">${questionIndex+1}. ${q.q}</h3>
    <div>${q.a.map((a,i) => `<label class="answer ${selected === i ? 'selected' : ''}">
      <input type="radio" name="answer" value="${i}" ${selected === i ? "checked" : ""} onchange="selectAnswer(${i})"><span>${escapeHTML(a)}</span></label>`).join("")}</div>
    <div class="test-bottom"><button class="btn btn-light" onclick="previousQuestion()" ${questionIndex === 0 ? "disabled" : ""}>�?Wstecz</button>
    <button class="btn btn-primary" onclick="nextQuestion()">${questionIndex === currentQuiz.questions.length-1 ? "Zakończ test �? : "Dalej �?}</button></div>
    <p class="notice">Wybierz jedną odpowiedź. Wynik zobaczysz po zakończeniu testu.</p>`;
}
function selectAnswer(i) { answers[questionIndex] = i; renderTest(); }
function previousQuestion() { if (questionIndex > 0) { questionIndex--; renderTest(); } }
function nextQuestion() {
  if (answers[questionIndex] === undefined) { alert("Najpierw wybierz odpowiedź!"); return; }
  if (questionIndex < currentQuiz.questions.length - 1) { questionIndex++; renderTest(); return; }
  finished = true;
  const correct = currentQuiz.questions.reduce((sum,q,i) => sum + (answers[i] === q.correct ? 1 : 0), 0);
  stats.solved = (stats.solved || 0) + 1;
  stats.points = (stats.points || 0) + correct;
  stats.attempts = stats.attempts || {};
  stats.attempts[currentQuiz.id] = (stats.attempts[currentQuiz.id] || 0) + 1;
  writeStore("tp_stats", stats);
  if (currentUser) {
    authRequest("add_score", {points: correct}).then(() => loadLeaderboard()).catch(error => {
      const notice = document.getElementById("rankingNotice");
      if (notice) notice.textContent = error.message;
    });
  }
  renderTest();
  updateStats();
  updateSideStats();
}
function restartQuiz() { questionIndex = 0; answers = []; finished = false; renderTest(); window.scrollTo({top:0, behavior:"smooth"}); }
function updateStats() {
  document.getElementById("quizCount").textContent = quizzes.length;
  document.getElementById("solvedCount").textContent = stats.solved || 0;
  document.getElementById("pointsCount").textContent = stats.points || 0;
}
function updateSideStats() {
  const rating = averageRating(currentQuiz.id);
  document.getElementById("sideRating").textContent = rating ? rating.toFixed(1) + " / 5" : "Brak ocen";
  document.getElementById("sideSolved").textContent = (stats.attempts || {})[currentQuiz.id] || 0;
}
function renderRating() {
  const list = ratings[currentQuiz.id] || [];
  const mine = list.find(r => r.owner === "local-user");
  const average = averageRating(currentQuiz.id);
  document.getElementById("ratingStars").innerHTML = [1,2,3,4,5].map(n =>
    `<button class="star-btn ${mine && n <= mine.value ? 'chosen' : ''}" aria-label="Oceń na ${n}" onclick="rateQuiz(${n})">�?/button>`
  ).join("");
  document.getElementById("ratingMessage").textContent = mine
    ? `Twoja ocena: ${mine.value}/5. Średnia: ${average.toFixed(1)} (${list.length} ocen).`
    : average ? `Średnia: ${average.toFixed(1)}/5 (${list.length} ocen).` : "Ten test nie ma jeszcze ocen.";
}
function rateQuiz(value) {
  const id = currentQuiz.id;
  ratings[id] = ratings[id] || [];
  const existing = ratings[id].find(r => r.owner === "local-user");
  if (existing) existing.value = value;
  else ratings[id].push({owner:"local-user", value});
  writeStore("tp_ratings", ratings);
  renderRating();
  updateSideStats();
  renderQuizzes();
}
function renderDiscussion() {
  const list = comments[currentQuiz.id] || [];
  document.getElementById("discussionPanel").innerHTML = `<h2 class="discussion-title">💬 Komentarze (${list.length})</h2>
    <p class="muted small">Podziel się opinią o teście lub zadaj pytanie.</p>
    <form class="comment-form" onsubmit="addComment(event)">
      <input id="commentName" maxlength="30" placeholder="Twój pseudonim (opcjonalnie)">
      <textarea id="commentText" maxlength="500" required placeholder="Napisz komentarz..."></textarea>
      <button class="btn btn-primary comment-submit" type="submit">Dodaj komentarz</button>
    </form>
    <p class="notice">Komentarze są zapisywane tylko w tej przeglądarce. Nie wpisuj danych osobowych.</p>
    <div id="commentList">${list.length ? list.slice().reverse().map(c => `<div class="comment"><strong>${escapeHTML(c.name)}</strong><br><small>${escapeHTML(c.date)}</small><p>${escapeHTML(c.text)}</p></div>`).join("") : `<p class="muted comment-empty">Brak komentarzy. Bądź pierwszą osobą, która napisze!</p>`}</div>`;
}
function addComment(event) {
  event.preventDefault();
  const name = document.getElementById("commentName").value.trim() || "Użytkownik";
  const text = document.getElementById("commentText").value.trim();
  if (!text) return;
  comments[currentQuiz.id] = comments[currentQuiz.id] || [];
  comments[currentQuiz.id].push({name:name.slice(0,30), text:text.slice(0,500), date:new Date().toLocaleString("pl-PL")});
  writeStore("tp_comments", comments);
  renderDiscussion();
  renderQuizzes();
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
document.getElementById("searchInput").addEventListener("input", renderQuizzes);
document.getElementById("sortSelect").addEventListener("change", renderQuizzes);
document.getElementById("heroSearch").addEventListener("keydown", e => { if (e.key === "Enter") searchFromHero(); });
categoryButtons();
renderQuizzes();
updateStats();


// --- QUIZ DNIA ---
let dailyQuizData = null;
let dailyQuizSubmitting = false;

function formatDailyDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`);
  return date.toLocaleDateString("pl-PL", { day:"numeric", month:"long", year:"numeric" });
}

async function loadDailyQuiz() {
  const content = document.getElementById("dailyQuizContent");
  if (!content) return;
  content.innerHTML = '<p class="muted">Ładowanie quizu dnia...</p>';
  try {
    const data = await authRequest("daily_quiz");
    dailyQuizData = data;
    document.getElementById("dailyQuizDate").textContent = formatDailyDate(data.date);
    renderDailyQuiz();
  } catch (error) {
    content.innerHTML = `<p class="notice">Nie udało się wczytać quizu dnia: ${escapeHTML(error.message)}</p>`;
  }
}

function renderDailyQuiz() {
  const content = document.getElementById("dailyQuizContent");
  if (!content || !dailyQuizData) return;
  const data = dailyQuizData;

  if (!data.loggedIn) {
    content.innerHTML = `
      <div class="daily-quiz-question">${escapeHTML(data.question)}</div>
      <div class="daily-quiz-answers">${data.answers.map((answer, index) => `
        <button class="daily-answer" disabled>${String.fromCharCode(65 + index)}. ${escapeHTML(answer)}</button>
      `).join("")}</div>
      <div class="daily-quiz-locked">
        <span>🔒</span><div><strong>Zaloguj się, aby rozwiązać quiz dnia</strong><p>Twoja odpowiedź i zdobyty punkt zostaną zapisane na koncie.</p></div>
        <button class="btn btn-primary" onclick="openAuth()">Zaloguj się</button>
      </div>`;
    return;
  }

  if (data.completed) {
    content.innerHTML = `
      <div class="daily-status ${data.isCorrect ? "daily-success" : "daily-missed"}">${data.isCorrect ? "🎉 Brawo! Poprawna odpowiedź." : "📚 Quiz dnia ukończony."}</div>
      <div class="daily-quiz-question">${escapeHTML(data.question)}</div>
      <div class="daily-quiz-answers">${data.answers.map((answer, index) => {
        let state = "";
        if (index === data.correctAnswer) state = "daily-correct";
        else if (index === data.selectedAnswer) state = "daily-wrong";
        return `<div class="daily-answer ${state}">${String.fromCharCode(65 + index)}. ${escapeHTML(answer)} ${index === data.correctAnswer ? "�? : index === data.selectedAnswer ? "�? : ""}</div>`;
      }).join("")}</div>
      <p class="daily-explanation">${escapeHTML(data.info)}</p>
      <p class="notice">Dzisiejszy quiz został już zaliczony. Wróć jutro po nowe pytanie!</p>`;
    return;
  }

  content.innerHTML = `
    <div class="daily-quiz-question">${escapeHTML(data.question)}</div>
    <div class="daily-quiz-answers">${data.answers.map((answer, index) => `
      <button class="daily-answer" id="dailyAnswer${index}" onclick="submitDailyAnswer(${index})">${String.fromCharCode(65 + index)}. ${escapeHTML(answer)}</button>
    `).join("")}</div>
    <p class="notice">Możesz podejść do quizu dnia tylko raz. Poprawna odpowiedź daje 1 punkt.</p>`;
}

async function submitDailyAnswer(answer) {
  if (dailyQuizSubmitting || !dailyQuizData || dailyQuizData.completed) return;
  dailyQuizSubmitting = true;
  document.querySelectorAll(".daily-answer").forEach(button => button.disabled = true);
  try {
    const result = await authRequest("daily_quiz_answer", {answer});
    dailyQuizData.completed = true;
    dailyQuizData.isCorrect = result.isCorrect;
    dailyQuizData.selectedAnswer = answer;
    dailyQuizData.correctAnswer = result.correctAnswer;
    dailyQuizData.info = result.info;
    renderDailyQuiz();
    loadLeaderboard();
    updateStats();
  } catch (error) {
    document.getElementById("dailyQuizContent").innerHTML = `<p class="notice">${escapeHTML(error.message)}</p><button class="btn btn-light" onclick="loadDailyQuiz()">Spróbuj ponownie</button>`;
  } finally {
    dailyQuizSubmitting = false;
  }
}

// --- LOGOWANIE I REJESTRACJA ---
let currentUser = null;
let authMode = "login";

async function authRequest(action, data = null) {
  const response = await fetch(`auth.php?action=${encodeURIComponent(action)}`, {
    method: data === null ? "GET" : "POST",
    credentials: "same-origin",
    headers: data === null ? {} : { "Content-Type": "application/json" },
    body: data === null ? undefined : JSON.stringify(data)
  });
  const result = await response.json();
  if (!response.ok || !result.success) throw new Error(result.message || "Wystąpił błąd.");
  return result;
}

function openAuth() {
  authMode = "login";
  updateAuthForm();
  document.getElementById("authOverlay").hidden = false;
}
function closeAuth() {
  document.getElementById("authOverlay").hidden = true;
  document.getElementById("authForm").reset();
  document.getElementById("authMessage").textContent = "";
}
function switchAuth() {
  authMode = authMode === "login" ? "register" : "login";
  updateAuthForm();
}
function updateAuthForm() {
  const register = authMode === "register";
  document.getElementById("authTitle").textContent = register ? "Rejestracja" : "Logowanie";
  document.getElementById("authDescription").textContent = register ? "Utwórz konto w Testuj Polskę." : "Zaloguj się na swoje konto.";
  document.getElementById("usernameField").hidden = !register;
  document.getElementById("emailField").hidden = !register;
  document.getElementById("loginField").hidden = register;
  document.getElementById("authUsername").required = register;
  document.getElementById("authEmail").required = register;
  document.getElementById("authPassword").autocomplete = register ? "new-password" : "current-password";
  document.querySelector(".auth-submit").textContent = register ? "Utwórz konto" : "Zaloguj się";
  document.querySelector(".auth-switch").innerHTML = register
    ? 'Masz już konto? <button type="button" onclick="switchAuth()">Zaloguj się</button>'
    : 'Nie masz konta? <button type="button" onclick="switchAuth()">Zarejestruj się</button>';
  document.getElementById("authMessage").textContent = "";
}

document.getElementById("authForm").addEventListener("submit", async event => {
  event.preventDefault();
  const message = document.getElementById("authMessage");
  const password = document.getElementById("authPassword").value;
  const data = authMode === "register"
    ? { username: document.getElementById("authUsername").value.trim(), email: document.getElementById("authEmail").value.trim(), password }
    : { login: document.getElementById("authLogin").value.trim(), password };
  try {
    const result = await authRequest(authMode, data);
    currentUser = result.user;
    updateUserInterface();
    loadLeaderboard();
    loadDailyQuiz();
    closeAuth();
    alert(result.message);
  } catch (error) {
    message.textContent = error.message;
  }
});

function updateUserInterface() {
  document.getElementById("userInfo").textContent = currentUser ? `👤 ${currentUser.username}` : "";
  document.getElementById("authButton").hidden = !!currentUser;
  document.getElementById("logoutButton").hidden = !currentUser;
  document.getElementById("profileButton").hidden = !currentUser;
  const notice = document.getElementById("rankingNotice");
  if (notice) notice.textContent = currentUser ? `Zalogowano jako ${currentUser.username}. Każdy ukończony quiz dodaje zdobyte punkty do rankingu.` : "Zaloguj się i rozwiązuj quizy, aby pojawić się w rankingu. Punkty zapisują się na Twoim koncie.";
}
async function showProfile() {
  if (!currentUser) { openAuth(); return; }
  document.getElementById("homeView").classList.remove("active");
  document.getElementById("testView").classList.remove("active");
  document.getElementById("profileView").classList.add("active");
  window.scrollTo({top:0, behavior:"smooth"});
  await loadProfile();
}

async function loadProfile() {
  const name = document.getElementById("profileUsername");
  name.textContent = "Ładowanie profilu...";
  try {
    const result = await authRequest("profile");
    const profile = result.profile;
    document.getElementById("profileUsername").textContent = profile.username;
    document.getElementById("profileEmail").textContent = profile.email;
    document.getElementById("profilePoints").textContent = profile.points;
    document.getElementById("profileSolved").textContent = profile.solved;
    document.getElementById("profileRank").textContent = profile.rank ? `${profile.rank}.` : "�?;
    document.getElementById("profileRole").textContent = profile.role === "admin" ? "Administrator" : "Użytkownik";
  } catch (error) {
    name.textContent = "Nie udało się wczytać profilu";
    document.getElementById("profileEmail").textContent = error.message;
  }
}
async function logout() {
  try {
    await authRequest("logout", {});
    currentUser = null;
    updateUserInterface();
    loadLeaderboard();
    loadDailyQuiz();
    alert("Wylogowano pomyślnie.");
  } catch (error) { alert(error.message); }
}
async function checkLogin() {
  try {
    const result = await authRequest("me");
    currentUser = result.user;
    updateUserInterface();
    loadLeaderboard();
    loadDailyQuiz();
  } catch (error) { console.error("Nie udało się sprawdzić sesji:", error); }
}

async function loadLeaderboard() {
  const container = document.getElementById("leaderboard");
  if (!container) return;
  container.innerHTML = '<p class="muted">Ładowanie rankingu...</p>';
  try {
    const result = await authRequest("leaderboard");
    if (!result.entries.length) {
      container.innerHTML = '<div class="ranking-empty">🏁<br>Ranking jest jeszcze pusty.<br><span class="muted">Zaloguj się i ukończ pierwszy quiz!</span></div>';
      return;
    }
    container.innerHTML = result.entries.map((entry, index) => `
      <div class="ranking-row ${currentUser && currentUser.username === entry.username ? 'is-me' : ''}">
        <span class="ranking-place">${index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : index + 1 + '.'}</span>
        <strong class="ranking-name">${escapeHTML(entry.username)}${currentUser && currentUser.username === entry.username ? ' <small>(Ty)</small>' : ''}</strong>
        <span class="ranking-solved">${Number(entry.solved)} quizów</span>
        <strong class="ranking-points">${Number(entry.points)} pkt</strong>
      </div>`).join("");
  } catch (error) {
    container.innerHTML = `<p class="notice">Nie udało się wczytać rankingu: ${escapeHTML(error.message)}</p>`;
  }
}
checkLogin();
loadLeaderboard();
