const tutorials = [
  {
    id: 1,
    title: "Как писать понятные промпты",
    level: "beginner",
    description: "Быстрый шаблон для запросов, чтобы получать точные ответы от ИИ.",
    tags: ["промптинг", "чат-боты"],
    steps: [
      "Определи роль: кто должен отвечать (преподаватель, аналитик, редактор).",
      "Укажи задачу в одном предложении и ожидаемый формат ответа.",
      "Добавь ограничения: объем, стиль, язык, сроки.",
      "Попроси пример или чеклист для самопроверки."
    ],
    prompt: "Ты опытный преподаватель. Объясни тему простыми словами, добавь 3 примера и мини-тест из 5 вопросов."
  },
  {
    id: 2,
    title: "Проверка текста на ошибки с ИИ",
    level: "beginner",
    description: "Как быстро редактировать эссе, отчеты и письма.",
    tags: ["редактирование", "текст"],
    steps: [
      "Вставь исходный текст целиком.",
      "Попроси исправить ошибки и объяснить каждое исправление.",
      "Попроси второй вариант в более официальном стиле.",
      "Проверь факты вручную перед отправкой."
    ],
    prompt: "Исправь орфографию и пунктуацию в тексте, объясни каждое изменение кратко и предложи более официальный вариант."
  },
  {
    id: 3,
    title: "Создание конспекта по длинной статье",
    level: "beginner",
    description: "Сжатие больших материалов в краткий план для учебы.",
    tags: ["конспект", "учеба"],
    steps: [
      "Передай текст статьи или ссылку на содержание.",
      "Попроси сделать структуру: ключевые идеи, термины, вывод.",
      "Добавь требование: максимум 10 пунктов.",
      "Запроси 5 вопросов для самопроверки."
    ],
    prompt: "Сделай учебный конспект в 10 пунктах: главная идея, термины, выводы. В конце добавь 5 вопросов для проверки знаний."
  },
  {
    id: 4,
    title: "Генерация изображений для презентации",
    level: "intermediate",
    description: "Как получить уместные картинки под тему доклада.",
    tags: ["изображения", "презентации"],
    steps: [
      "Опиши сцену: объект, фон, стиль, цвет.",
      "Укажи формат изображения (16:9 для слайдов).",
      "Сгенерируй 3 версии и выбери лучшую.",
      "Проверь, нет ли артефактов в тексте на картинке."
    ],
    prompt: "Create a clean 16:9 illustration for an educational presentation about neural networks, soft blue color palette, minimal style."
  },
  {
    id: 5,
    title: "Таблица сравнения сервисов ИИ",
    level: "intermediate",
    description: "Быстро собираем плюсы и минусы инструментов в таблицу.",
    tags: ["сравнение", "таблицы"],
    steps: [
      "Назови 3-5 сервисов для сравнения.",
      "Задай критерии: цена, язык, удобство, API.",
      "Попроси таблицу + итоговую рекомендацию.",
      "Проверь актуальность цен на официальных сайтах."
    ],
    prompt: "Сравни сервисы ChatGPT, Claude, Gemini в таблице по цене, качеству ответа, удобству интерфейса и поддержке русского языка."
  },
  {
    id: 6,
    title: "Подготовка плана курсового проекта",
    level: "intermediate",
    description: "Генерация структуры проекта с этапами и рисками.",
    tags: ["планирование", "проекты"],
    steps: [
      "Опиши тему и дедлайн проекта.",
      "Попроси разбить работу на этапы по неделям.",
      "Добавь пункт с рисками и способами их снижения.",
      "Уточни критерии готовности каждого этапа."
    ],
    prompt: "Составь план проекта на 4 недели: этапы, задачи, риски, критерии завершения. Формат: таблица."
  },
  {
    id: 7,
    title: "Создание Telegram-бота через ИИ-помощник",
    level: "advanced",
    description: "Памятка по быстрой сборке простого чат-бота.",
    tags: ["telegram", "автоматизация"],
    steps: [
      "Сформулируй задачу бота: что он принимает и что возвращает.",
      "Попроси минимальный код на Node.js или Python.",
      "Уточни, какие переменные окружения нужны.",
      "Запроси инструкцию запуска по шагам."
    ],
    prompt: "Напиши минимальный пример Telegram-бота на Python с командой /start и ответом на текстовые сообщения."
  },
  {
    id: 8,
    title: "Локальный запуск небольшой модели",
    level: "advanced",
    description: "Базовый путь запуска модели на домашнем компьютере.",
    tags: ["локально", "модели"],
    steps: [
      "Проверь требования к оперативной памяти и видеокарте.",
      "Установи инструмент запуска (например, Ollama).",
      "Запусти модель командой из документации.",
      "Сделай тестовый запрос и измерь скорость ответа."
    ],
    prompt: "Дай пошаговую инструкцию для первого запуска открытой языковой модели на Windows через простой GUI или CLI."
  },
  {
    id: 9,
    title: "Чеклист безопасности при работе с ИИ",
    level: "beginner",
    description: "Какие данные нельзя отправлять в публичные модели.",
    tags: ["безопасность", "данные"],
    steps: [
      "Не передавай паспортные данные, пароли и платежные реквизиты.",
      "Убирай ФИО и персональные данные из документов.",
      "Проверяй политику конфиденциальности сервиса.",
      "Храни чувствительные данные только локально."
    ],
    prompt: "Составь краткий чеклист безопасности для студента, который использует ИИ в учебе."
  },
  {
    id: 10,
    title: "Подготовка к собеседованию с ИИ",
    level: "intermediate",
    description: "Как использовать нейросеть для тренировки ответов.",
    tags: ["карьера", "собеседование"],
    steps: [
      "Передай вакансию и список требований.",
      "Попроси 10 вероятных вопросов интервью.",
      "Сгенерируй пример сильного ответа на каждый вопрос.",
      "Попроси обратную связь по своему ответу."
    ],
    prompt: "Сыграй роль интервьюера на позицию junior frontend developer и задай 10 вопросов с критериями оценки."
  },
  {
    id: 11,
    title: "Быстрый разбор PDF-документа",
    level: "beginner",
    description: "Как извлечь главное из большого PDF за несколько минут.",
    tags: ["pdf", "анализ"],
    steps: [
      "Загрузи текст документа или ключевые разделы.",
      "Попроси выделить 5 главных тезисов и 3 риска.",
      "Запроси краткий словарь терминов из текста.",
      "Проверь важные цифры и даты вручную."
    ],
    prompt: "Сделай краткий разбор этого документа: 5 ключевых тезисов, 3 риска, словарь терминов (до 10 пунктов)."
  },
  {
    id: 12,
    title: "Создание контент-плана на месяц",
    level: "intermediate",
    description: "Памятка по генерации идей постов и расписания публикаций.",
    tags: ["контент", "план"],
    steps: [
      "Укажи тему блога и целевую аудиторию.",
      "Попроси 12-16 идей постов с рубриками.",
      "Попроси календарь публикаций по неделям.",
      "Добавь KPI: охват, сохранения, комментарии."
    ],
    prompt: "Составь контент-план на 4 недели для блога про ИИ: тема поста, формат, цель, KPI."
  },
  {
    id: 13,
    title: "Автоответы для службы поддержки",
    level: "intermediate",
    description: "Как с помощью ИИ подготовить шаблоны ответов клиентам.",
    tags: ["поддержка", "шаблоны"],
    steps: [
      "Собери 10 частых вопросов клиентов.",
      "Попроси нейтральный и вежливый стиль ответов.",
      "Добавь варианты для конфликтных ситуаций.",
      "Проверь соответствие политике компании."
    ],
    prompt: "Подготовь 10 шаблонов ответов для техподдержки интернет-магазина: коротко, вежливо, по делу."
  },
  {
    id: 14,
    title: "Проверка кода и поиск багов",
    level: "advanced",
    description: "Сценарий использования ИИ для ревью и отладки кода.",
    tags: ["код", "debug"],
    steps: [
      "Передай фрагмент кода и ожидаемое поведение.",
      "Попроси найти логические ошибки и edge cases.",
      "Попроси предложить исправленный вариант.",
      "Запусти тесты и проверь изменения вручную."
    ],
    prompt: "Проанализируй код, найди потенциальные баги и предложи исправления с коротким объяснением каждого."
  },
  {
    id: 15,
    title: "Подготовка презентации с нуля",
    level: "beginner",
    description: "Пошаговый процесс: структура, тезисы, визуалы и речь.",
    tags: ["презентация", "выступление"],
    steps: [
      "Определи тему и аудиторию выступления.",
      "Попроси структуру из 8-10 слайдов.",
      "Сгенерируй короткий текст для каждого слайда.",
      "Запроси план устного выступления на 5 минут."
    ],
    prompt: "Сделай структуру презентации на 10 слайдов по теме 'Нейросети в образовании' с тезисами и идеями визуалов."
  },
  {
    id: 16,
    title: "Создание учебного плана на неделю",
    level: "beginner",
    description: "Удобная памятка по планированию обучения с ИИ.",
    tags: ["тайм-менеджмент", "обучение"],
    steps: [
      "Укажи цели на неделю и доступное время.",
      "Попроси разбить задачи на дни.",
      "Добавь блок повторения и самопроверки.",
      "Сделай резерв на непредвиденные дела."
    ],
    prompt: "Составь учебный план на 7 дней: задачи, время, приоритет, критерий выполнения."
  }
];

const tutorialExtras = {
  1: {
    useCase: "Когда нужно быстро получить структурированный ответ по новой теме.",
    mistakes: ["Слишком общий запрос без цели.", "Нет ограничений по формату ответа."],
    result: "На выходе получаешь понятный текст с примерами и логичной структурой."
  },
  2: {
    useCase: "Перед сдачей текста, письма или сообщения преподавателю.",
    mistakes: ["Слепое принятие всех правок.", "Проверка только орфографии без фактов."],
    result: "Текст становится чище, формальнее и легче читается."
  },
  3: {
    useCase: "Когда нужно быстро подготовиться к теме по длинному материалу.",
    mistakes: ["Попросить слишком длинный конспект.", "Не запросить вопросы для самопроверки."],
    result: "Получаешь краткий план и список ключевых терминов."
  },
  4: {
    useCase: "Для слайдов, постов и обложек презентаций.",
    mistakes: ["Не указан формат изображения.", "Слишком короткий промпт без стиля."],
    result: "Готовые визуалы под тему с нужным размером."
  },
  5: {
    useCase: "Когда нужно выбрать сервис ИИ под бюджет и задачи.",
    mistakes: ["Нет критериев сравнения.", "Не проверены цены в источниках."],
    result: "Таблица сравнения + короткая рекомендация."
  },
  6: {
    useCase: "Для планирования любой учебной или проектной задачи.",
    mistakes: ["Нет дедлайнов.", "Нет критериев завершения задач."],
    result: "Пошаговый план работ с рисками и сроками."
  },
  7: {
    useCase: "Когда нужно быстро собрать MVP бота.",
    mistakes: ["Сразу писать сложный код.", "Не вынести токены в переменные окружения."],
    result: "Базовый бот, который уже можно запустить и проверить."
  },
  8: {
    useCase: "Если нужен офлайн/локальный доступ к моделям.",
    mistakes: ["Игнорировать системные требования.", "Сразу брать слишком тяжелую модель."],
    result: "Рабочий локальный запуск с понятной командой старта."
  },
  9: {
    useCase: "Перед загрузкой документов в любой ИИ-сервис.",
    mistakes: ["Отправлять личные данные.", "Не читать политику конфиденциальности."],
    result: "Снижение риска утечки данных и ошибок в работе."
  },
  10: {
    useCase: "Подготовка к интервью и тренировке ответов.",
    mistakes: ["Универсальные ответы без примеров.", "Отсутствие обратной связи на ответы."],
    result: "Набор реалистичных вопросов и улучшенные ответы."
  },
  11: {
    useCase: "Когда нужно быстро вытащить суть из большого PDF.",
    mistakes: ["Анализировать весь файл сразу без фокуса.", "Не выделять риски отдельно."],
    result: "Краткая выжимка с ключевыми тезисами и терминами."
  },
  12: {
    useCase: "Для ведения блога, группы или учебного проекта.",
    mistakes: ["Нет целевой аудитории.", "Нет метрик эффективности контента."],
    result: "Календарный план публикаций на месяц."
  },
  13: {
    useCase: "Для подготовки базы ответов техподдержки.",
    mistakes: ["Слишком роботизированный тон.", "Нет вариантов для конфликтов."],
    result: "Набор универсальных и вежливых шаблонов ответов."
  },
  14: {
    useCase: "Когда нужно быстро локализовать баг или уязвимое место.",
    mistakes: ["Не описано ожидаемое поведение.", "Применение фиксов без тестов."],
    result: "Список проблем и предложения по исправлениям."
  },
  15: {
    useCase: "Подготовка к защите, выступлению или докладу.",
    mistakes: ["Слишком много текста на слайдах.", "Нет структуры выступления."],
    result: "Готовая логика презентации и тезисы к слайдам."
  },
  16: {
    useCase: "Для недельного планирования с контролем нагрузки.",
    mistakes: ["Переоценка доступного времени.", "Отсутствие резервных слотов."],
    result: "Реалистичный план с приоритетами и проверкой выполнения."
  }
};

tutorials.forEach((tutorial) => {
  const extra = tutorialExtras[tutorial.id];
  tutorial.useCase = extra?.useCase || "Подходит для типовых учебных и рабочих задач.";
  tutorial.mistakes = extra?.mistakes || ["Не уточнена цель запроса.", "Нет проверки результата."];
  tutorial.result = extra?.result || "Получаешь более точный и применимый результат.";
});

const searchInput = document.getElementById("searchInput");
const levelSelect = document.getElementById("levelSelect");
const sortSelect = document.getElementById("sortSelect");
const favoritesToggle = document.getElementById("favoritesToggle");
const randomTutorialBtn = document.getElementById("randomTutorialBtn");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");
const themeToggleBtn = document.getElementById("themeToggleBtn");
const tutorialList = document.getElementById("tutorialList");
const detailContent = document.getElementById("detailContent");
const emptyState = document.getElementById("emptyState");
const tutorialModal = document.getElementById("tutorialModal");
const modalOverlay = document.getElementById("modalOverlay");
const closeModalBtn = document.getElementById("closeModalBtn");

const totalCount = document.getElementById("totalCount");
const favoriteCount = document.getElementById("favoriteCount");
const completedCount = document.getElementById("completedCount");

const feedbackForm = document.getElementById("feedbackForm");
const formStatus = document.getElementById("formStatus");

let favoritesOnly = false;
let selectedTutorialId = null;
let selectedSort = "default";
const favorites = new Set();
const completed = new Set();
const ratings = {};
const STORAGE_KEY = "neurostart_state_v1";

function saveState() {
  const state = {
    favorites: Array.from(favorites),
    completed: Array.from(completed),
    favoritesOnly,
    selectedTutorialId,
    selectedSort,
    ratings,
    theme: document.body.classList.contains("dark") ? "dark" : "light"
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    applyTheme("light");
    return;
  }
  try {
    const state = JSON.parse(raw);
    (state.favorites || []).forEach((id) => favorites.add(id));
    (state.completed || []).forEach((id) => completed.add(id));
    favoritesOnly = Boolean(state.favoritesOnly);
    selectedTutorialId = state.selectedTutorialId ?? null;
    selectedSort = state.selectedSort || "default";
    Object.entries(state.ratings || {}).forEach(([id, value]) => {
      const numericId = Number(id);
      const numericRating = Number(value);
      if (numericId > 0 && numericRating >= 1 && numericRating <= 5) {
        ratings[numericId] = numericRating;
      }
    });
    applyTheme(state.theme === "dark" ? "dark" : "light");
  } catch (error) {
    applyTheme("light");
  }
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  themeToggleBtn.textContent = isDark ? "Светлая тема" : "Темная тема";
}

function levelLabel(level) {
  if (level === "beginner") return "Beginner";
  if (level === "intermediate") return "Intermediate";
  return "Advanced";
}

function getFilteredTutorials() {
  const query = searchInput.value.trim().toLowerCase();
  const level = levelSelect.value;

  const filtered = tutorials.filter((tutorial) => {
    const matchesQuery =
      tutorial.title.toLowerCase().includes(query) ||
      tutorial.tags.join(" ").toLowerCase().includes(query);
    const matchesLevel = level === "all" || tutorial.level === level;
    const matchesFavorite = !favoritesOnly || favorites.has(tutorial.id);
    return matchesQuery && matchesLevel && matchesFavorite;
  });

  if (selectedSort === "ratingDesc") {
    return filtered.sort((a, b) => (ratings[b.id] || 0) - (ratings[a.id] || 0));
  }
  if (selectedSort === "ratingAsc") {
    return filtered.sort((a, b) => (ratings[a.id] || 0) - (ratings[b.id] || 0));
  }
  return filtered;
}

function updateStats() {
  totalCount.textContent = String(tutorials.length);
  favoriteCount.textContent = String(favorites.size);
  completedCount.textContent = String(completed.size);
}

function renderTutorialDetails(tutorial) {
  if (!tutorial) {
    detailContent.innerHTML = "<p>Выбери туториал из каталога, чтобы открыть полную памятку.</p>";
    return;
  }

  const isCompleted = completed.has(tutorial.id);
  const actionText = isCompleted ? "Снять отметку 'Пройдено'" : "Отметить как пройдено";
  const currentRating = ratings[tutorial.id] || 0;

  detailContent.innerHTML = `
    <h3>${tutorial.title}</h3>
    <p class="meta">Уровень: ${levelLabel(tutorial.level)}</p>
    <p class="rating-line">Рейтинг: ${currentRating > 0 ? `${currentRating}/5` : "еще не оценено"}</p>
    <p>${tutorial.description}</p>
    <h4>Когда использовать:</h4>
    <p>${tutorial.useCase}</p>
    <h4>Пошаговая памятка:</h4>
    <ol class="detail-list">
      ${tutorial.steps.map((step) => `<li>${step}</li>`).join("")}
    </ol>
    <h4>Частые ошибки:</h4>
    <ul class="detail-list">
      ${tutorial.mistakes.map((item) => `<li>${item}</li>`).join("")}
    </ul>
    <h4>Что получишь в итоге:</h4>
    <p>${tutorial.result}</p>
    <h4>Готовый промпт:</h4>
    <pre class="prompt-box">${tutorial.prompt}</pre>
    <h4>Оценить памятку:</h4>
    <div class="rating-stars">
      ${[1, 2, 3, 4, 5]
        .map(
          (value) =>
            `<button class="star-btn ${value <= currentRating ? "active" : ""}" data-rating="${value}" type="button">★</button>`
        )
        .join("")}
    </div>
    <div class="card-buttons">
      <button class="card-btn" id="copyPromptBtn" type="button">Скопировать промпт</button>
      <button class="card-btn primary" id="markCompletedBtn" type="button">${actionText}</button>
    </div>
  `;

  const copyPromptBtn = document.getElementById("copyPromptBtn");
  const markCompletedBtn = document.getElementById("markCompletedBtn");
  const starButtons = Array.from(detailContent.querySelectorAll(".star-btn"));

  copyPromptBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(tutorial.prompt);
      copyPromptBtn.textContent = "Скопировано";
      setTimeout(() => {
        copyPromptBtn.textContent = "Скопировать промпт";
      }, 1000);
    } catch (error) {
      copyPromptBtn.textContent = "Не удалось скопировать";
    }
  });

  markCompletedBtn.addEventListener("click", () => {
    if (completed.has(tutorial.id)) {
      completed.delete(tutorial.id);
    } else {
      completed.add(tutorial.id);
    }
    updateStats();
    renderTutorialCards();
    renderTutorialDetails(tutorial);
    saveState();
  });

  starButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const value = Number(button.dataset.rating);
      ratings[tutorial.id] = value;
      renderTutorialCards();
      renderTutorialDetails(tutorial);
      saveState();
    });
  });
}

function openTutorialModal() {
  tutorialModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeTutorialModal() {
  tutorialModal.hidden = true;
  document.body.style.overflow = "";
}

function renderTutorialCards() {
  const filtered = getFilteredTutorials();

  tutorialList.innerHTML = "";

  filtered.forEach((tutorial) => {
    const card = document.createElement("article");
    card.className = "card";
    if (completed.has(tutorial.id)) {
      card.classList.add("completed");
    }

    const isFavorite = favorites.has(tutorial.id);
    const favoriteButtonClass = isFavorite ? "card-btn favorite active" : "card-btn favorite";
    const favoriteText = isFavorite ? "В избранном" : "В избранное";
    const ratingValue = ratings[tutorial.id] || 0;
    const ratingText = ratingValue > 0 ? `${ratingValue}/5` : "нет оценки";

    card.innerHTML = `
      <h3>${tutorial.title}</h3>
      <p class="meta">Уровень: ${levelLabel(tutorial.level)}</p>
      <p class="rating-line">Рейтинг: ${ratingText}</p>
      <p>${tutorial.description}</p>
      <div class="tag-list">
        ${tutorial.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
      </div>
      <div class="card-buttons">
        <button class="card-btn primary open-btn" type="button">Открыть памятку</button>
        <button class="${favoriteButtonClass}" type="button">${favoriteText}</button>
      </div>
    `;

    const openBtn = card.querySelector(".open-btn");
    const favoriteBtn = card.querySelector(".favorite");

    openBtn.addEventListener("click", () => {
      selectedTutorialId = tutorial.id;
      renderTutorialDetails(tutorial);
      openTutorialModal();
      saveState();
    });

    favoriteBtn.addEventListener("click", () => {
      if (favorites.has(tutorial.id)) {
        favorites.delete(tutorial.id);
      } else {
        favorites.add(tutorial.id);
      }
      updateStats();
      renderTutorialCards();
      saveState();
    });

    tutorialList.append(card);
  });

  emptyState.hidden = filtered.length > 0;
}

function randomTutorial() {
  const filtered = getFilteredTutorials();
  if (filtered.length === 0) {
    return;
  }
  const randomIndex = Math.floor(Math.random() * filtered.length);
  const tutorial = filtered[randomIndex];
  selectedTutorialId = tutorial.id;
  renderTutorialDetails(tutorial);
  openTutorialModal();
  saveState();
}

searchInput.addEventListener("input", renderTutorialCards);
levelSelect.addEventListener("change", renderTutorialCards);
sortSelect.addEventListener("change", () => {
  selectedSort = sortSelect.value;
  renderTutorialCards();
  saveState();
});

favoritesToggle.addEventListener("click", () => {
  favoritesOnly = !favoritesOnly;
  favoritesToggle.classList.toggle("active", favoritesOnly);
  favoritesToggle.textContent = favoritesOnly ? "Показать все" : "Только избранное";
  renderTutorialCards();
  saveState();
});

randomTutorialBtn.addEventListener("click", randomTutorial);

clearFiltersBtn.addEventListener("click", () => {
  searchInput.value = "";
  levelSelect.value = "all";
  sortSelect.value = "default";
  selectedSort = "default";
  favoritesOnly = false;
  favoritesToggle.classList.remove("active");
  favoritesToggle.textContent = "Только избранное";
  renderTutorialCards();
  saveState();
});

themeToggleBtn.addEventListener("click", () => {
  const isDark = document.body.classList.contains("dark");
  applyTheme(isDark ? "light" : "dark");
  saveState();
});

feedbackForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "Сообщение отправлено. Спасибо за обратную связь!";
  feedbackForm.reset();
});

closeModalBtn.addEventListener("click", closeTutorialModal);
modalOverlay.addEventListener("click", closeTutorialModal);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !tutorialModal.hidden) {
    closeTutorialModal();
  }
});

loadState();
sortSelect.value = selectedSort;
if (favoritesOnly) {
  favoritesToggle.classList.add("active");
  favoritesToggle.textContent = "Показать все";
}
updateStats();
renderTutorialCards();
if (selectedTutorialId) {
  const savedTutorial = tutorials.find((tutorial) => tutorial.id === selectedTutorialId);
  renderTutorialDetails(savedTutorial || tutorials[0]);
} else if (tutorials[0]) {
  renderTutorialDetails(tutorials[0]);
}
