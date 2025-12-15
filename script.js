/* --------------------------------------------------
   BASSA SCRIPT — FULL JAVASCRIPT ENGINE
   Powers: Alphabet • Lessons • Quiz • Audio
-------------------------------------------------- */

/* --------------------------------------------------
   1. FULL CHARACTER DATASET (from Section 2)
-------------------------------------------------- */

const bassaCharacters = [
    // VOWELS
    { char: "𖫐", latin: "A", sound: "/a/", audioKey: "a" },
    { char: "𖫑", latin: "E", sound: "/e/", audioKey: "e" },
    { char: "𖫒", latin: "I", sound: "/i/", audioKey: "i" },
    { char: "𖫓", latin: "O", sound: "/o/", audioKey: "o" },
    { char: "𖫔", latin: "U", sound: "/u/", audioKey: "u" },
    { char: "𖫕", latin: "Ɔ", sound: "/ɔ/", audioKey: "open_o" },
    { char: "𖫖", latin: "Ɛ", sound: "/ɛ/", audioKey: "open_e" },

    // CONSONANTS
    { char: "𖫗", latin: "B", sound: "/b/", audioKey: "b" },
    { char: "𖫘", latin: "BH", sound: "/ɓ/", audioKey: "bh" },
    { char: "𖫙", latin: "D", sound: "/d/", audioKey: "d" },
    { char: "𖫚", latin: "DH", sound: "/ɗ/", audioKey: "dh" },
    { char: "𖫛", latin: "F", sound: "/f/", audioKey: "f" },
    { char: "𖫜", latin: "G", sound: "/g/", audioKey: "g" },
    { char: "𖫝", latin: "GB", sound: "/ɡ͡b/", audioKey: "gb" },
    { char: "𖫞", latin: "H", sound: "/h/", audioKey: "h" },
    { char: "𖫟", latin: "K", sound: "/k/", audioKey: "k" },
    { char: "𖫠", latin: "KP", sound: "/k͡p/", audioKey: "kp" },
    { char: "𖫡", latin: "L", sound: "/l/", audioKey: "l" },
    { char: "𖫢", latin: "M", sound: "/m/", audioKey: "m" },
    { char: "𖫣", latin: "N", sound: "/n/", audioKey: "n" },
    { char: "𖫤", latin: "NY", sound: "/ɲ/", audioKey: "ny" },
    { char: "𖫥", latin: "P", sound: "/p/", audioKey: "p" },
    { char: "𖫦", latin: "R", sound: "/r/", audioKey: "r" },
    { char: "𖫧", latin: "S", sound: "/s/", audioKey: "s" },
    { char: "𖫨", latin: "T", sound: "/t/", audioKey: "t" },
    { char: "𖫩", latin: "V", sound: "/v/", audioKey: "v" },
    { char: "𖫪", latin: "W", sound: "/w/", audioKey: "w" },
    { char: "𖫫", latin: "Y", sound: "/j/", audioKey: "y" },
    { char: "𖫬", latin: "Z", sound: "/z/", audioKey: "z" },
    { char: "𖫭", latin: "J", sound: "/ʤ/", audioKey: "j" },

    // TONE MARKS
    { char: "𖫰", latin: "High Tone", sound: "High pitch", audioKey: "tone_high" },
    { char: "𖫱", latin: "Mid Tone", sound: "Mid pitch", audioKey: "tone_mid" },
    { char: "𖫲", latin: "Low Tone", sound: "Low pitch", audioKey: "tone_low" },
    { char: "𖫳", latin: "Rising Tone", sound: "Rising pitch", audioKey: "tone_rising" },
    { char: "𖫴", latin: "Falling Tone", sound: "Falling pitch", audioKey: "tone_falling" },
    // SYMBOL
    { char: "𖫐", latin: "A", sound: "/a/", audioKey: "a", type: "vowel" },
    { char: "𖫗", latin: "B", sound: "/b/", audioKey: "b", type: "consonant" },
    { char: "𖫰", latin: "High Tone", sound: "High pitch", audioKey: "tone_high", type: "tone" },
    { char: "𖫸", latin: "Word Divider", sound: "Word break", audioKey: "divider_word", type: "symbol" }, 

    // SYLLABIC MARKERS
    { char: "𖫵", latin: "Nasal", sound: "Nasalization", audioKey: "nasal" },
    { char: "𖫶", latin: "Length", sound: "Long vowel", audioKey: "length" },
    { char: "𖫷", latin: "Glottal", sound: "Glottal stop", audioKey: "glottal" },

    // SPECIAL SYMBOLS
    { char: "𖫸", latin: "Word Divider", sound: "Word break", audioKey: "divider_word" },
    { char: "𖫹", latin: "Sentence Divider", sound: "Sentence break", audioKey: "divider_sentence" }
];

/* --------------------------------------------------
   2. HYBRID LESSON STRUCTURE (Option D)
-------------------------------------------------- */

const lessons = [
    {
        id: 1,
        title: "Lesson 1: Vowels",
        description: "Learn the seven core vowel sounds of the Bassa Vah script.",
        characters: ["A", "E", "I", "O", "U", "Ɔ", "Ɛ"]
    },
    {
        id: 2,
        title: "Lesson 2: Core Consonants",
        description: "Master the most common consonants used in everyday Bassa words.",
        characters: ["B", "BH", "D", "F", "G", "H", "K", "L", "M", "N", "P", "R", "S", "T", "W", "Y"]
    },
    {
        id: 3,
        title: "Lesson 3: Extended Consonants",
        description: "Learn the unique consonants that give Bassa its rich sound.",
        characters: ["DH", "GB", "KP", "NY", "V", "Z", "J"]
    },
    {
        id: 4,
        title: "Lesson 4: Tone Marks",
        description: "Understand how tones change meaning in Bassa words.",
        characters: ["High Tone", "Mid Tone", "Low Tone", "Rising Tone", "Falling Tone"]
    },
    {
        id: 5,
        title: "Lesson 5: Simple Words",
        description: "Combine characters to read and pronounce simple Bassa words.",
        characters: ["A", "E", "I", "O", "U", "B", "D", "K", "M", "N"]
    },
    {
        id: 6,
        title: "Lesson 6: Reading Practice",
        description: "Read short phrases and sentences using the Bassa Vah script.",
        characters: ["A", "E", "I", "O", "U", "B", "D", "K", "M", "N", "S", "T"]
    }
];

/* --------------------------------------------------
   3. RENDER ALPHABET PAGE
-------------------------------------------------- */

function renderAlphabet() {
    const container = document.getElementById("alphabet-grid");
    if (!container) return;

    container.innerHTML = "";

    bassaCharacters.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";

        const front = document.createElement("div");
        front.className = "front";
        front.textContent = item.char;

        const back = document.createElement("div");
        back.className = "back";
        back.innerHTML = `
            <h3>${item.char}</h3>
            <p>${item.latin}</p>
            <p>${item.sound}</p>
            <div class="btn-row">
                <button class="small-btn audio">Play Sound</button>
            </div>
        `;

        const audioBtn = back.querySelector(".audio");
        audioBtn.addEventListener("click", (event) => {
            event.stopPropagation();
            playSound(item.audioKey);
        });

        card.appendChild(front);
        card.appendChild(back);

        card.addEventListener("click", () => {
            card.classList.toggle("flipped");
        });

        container.appendChild(card);
    });
}
function applyFilter(filter) {
    const container = document.getElementById("alphabet-grid");
    if (!container) return;

    container.innerHTML = "";

    const filtered = filter === "all"
        ? bassaCharacters
        : bassaCharacters.filter(item => item.type === filter);

    filtered.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";

        const front = document.createElement("div");
        front.className = "front";
        front.textContent = item.char;

        const back = document.createElement("div");
        back.className = "back";
        back.innerHTML = `
            <h3>${item.char}</h3>
            <p>${item.latin}</p>
            <p>${item.sound}</p>
            <div class="btn-row">
                <button class="small-btn audio">Play Sound</button>
            </div>
        `;

        const audioBtn = back.querySelector(".audio");
        audioBtn.addEventListener("click", (event) => {
            event.stopPropagation();
            playSound(item.audioKey);
        });

        card.appendChild(front);
        card.appendChild(back);

        card.addEventListener("click", () => {
            card.classList.toggle("flipped");
        });

        container.appendChild(card);
    });

}

/* --------------------------------------------------
   4. PLAY AUDIO
-------------------------------------------------- */

function playSound(key) {
    const audio = new Audio(`assets/audio/${key}.mp3`);
    audio.play().catch(() => {
        console.warn("Missing audio file:", key);
    });
}

/* --------------------------------------------------
   5. RENDER LESSONS PAGE
-------------------------------------------------- */

function renderLessons() {
    const container = document.getElementById("lessons-list");
    if (!container) return;

    container.innerHTML = "";

    lessons.forEach(lesson => {
        const div = document.createElement("div");
        div.className = "lesson-card";

        div.innerHTML = `
            <h2>${lesson.title}</h2>
            <p>${lesson.description}</p>
            <button class="btn primary" onclick="startLesson(${lesson.id})">
                Start Lesson
            </button>
        `;

        container.appendChild(div);
    });
}

function startLesson(id) {
    localStorage.setItem("currentLessonId", id);
    window.location.href = "quiz.html";
}

/* --------------------------------------------------
   6. QUIZ ENGINE
-------------------------------------------------- */
let mistakes = [];
let reviewMode = false;
let quizData = [];
let current = 0;
let score = 0;
let total = 0;

function initQuiz() {
    const lessonId = parseInt(localStorage.getItem("currentLessonId"), 10);

    if (lessonId) {
        const lesson = lessons.find(l => l.id === lessonId);
        if (lesson) {
            quizData = bassaCharacters.filter(c =>
                lesson.characters.includes(c.latin)
            );
        }
    }

    if (!quizData || quizData.length === 0) {
        quizData = bassaCharacters;
    }

   current = 0;
   score = 0;
   total = 0;
   updateScore();
   loadQuestion();
}

function loadQuestion() {
    const qBox = document.getElementById("question");
    const optionsBox = document.getElementById("options");

    if (!qBox || !optionsBox) return;

    const q = quizData[current];
    qBox.innerHTML = `What sound does <strong>${q.char}</strong> make?`;

    optionsBox.innerHTML = "";

    const wrong = quizData
        .filter(x => x.latin !== q.latin)
        .map(x => x.latin);

    const randomWrong = shuffle(wrong).slice(0, 3);
    const answers = shuffle([q.latin, ...randomWrong]);

    answers.forEach(ans => {
        const btn = document.createElement("button");
        btn.className = "quiz-option";
        btn.innerText = ans;
        btn.onclick = () => checkAnswer(ans, q.latin);
        optionsBox.appendChild(btn);
    });
}

function checkAnswer(selected, correct) {
    total++;

    if (selected === correct) {
        score++;
        alert("Correct!");
    } else {
        alert(`Incorrect. The correct answer is ${correct}.`);

        // Store the mistaken character
        mistakes.push(quizData[current]);
    }

    updateScore();

    // Show review button if mistakes exist
    if (mistakes.length > 0) {
        document.getElementById("review-btn").style.display = "inline-block";
    }
}

function startReviewMode() {
    if (mistakes.length === 0) {
        alert("No mistakes to review.");
        return;
    }

    reviewMode = true;
    quizData = mistakes;
    current = 0;

    alert("Review Mode: Let's go over your mistakes.");

    loadQuestion();
}

function updateScore() {
    const el = document.getElementById("quiz-score");
    if (!el) return;
    el.textContent = `Score: ${score} / ${total}`;
}

function nextQuestion() {
    current++;

    if (current >= quizData.length) {
        if (reviewMode) {
            alert("Review complete!");
            reviewMode = false;
            mistakes = [];
            document.getElementById("review-btn").style.display = "none";
        }

        current = 0;
    }

    loadQuestion();
}

/* --------------------------------------------------
   7. UTILITY FUNCTIONS
-------------------------------------------------- */

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

/* --------------------------------------------------
   8. PAGE INITIALIZATION
-------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
    renderAlphabet();
    renderLessons();
    initQuiz();
});

document.querySelectorAll(".filter").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");
        applyFilter("all");
});

// THEME TOGGLE
const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
    // Load saved theme
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        themeToggle.textContent = "☀️";
    }

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            themeToggle.textContent = "☀️";
            localStorage.setItem("theme", "dark");
        } else {
            themeToggle.textContent = "🌙";
            localStorage.setItem("theme", "light");
        }
    });
}