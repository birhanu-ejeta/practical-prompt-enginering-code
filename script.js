const STORAGE_KEY = "promptLibraryItems";

const promptForm = document.getElementById("prompt-form");
const titleInput = document.getElementById("prompt-title");
const contentInput = document.getElementById("prompt-content");
const promptsContainer = document.getElementById("prompts-container");

function loadPrompts() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function savePrompts(prompts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prompts));
}

function previewText(content, maxWords = 12) {
  const words = content.trim().split(/\s+/);
  if (words.length <= maxWords) {
    return content;
  }
  return `${words.slice(0, maxWords).join(" ")}...`;
}

function createPromptCard(prompt) {
  const card = document.createElement("article");
  card.className = "prompt-card";

  const title = document.createElement("h3");
  title.textContent = prompt.title;

  const preview = document.createElement("p");
  preview.className = "prompt-preview";
  preview.textContent = previewText(prompt.content);

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete-btn";
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", () => {
    deletePrompt(prompt.id);
  });

  card.append(title, preview, deleteButton);
  return card;
}

function renderPrompts() {
  const prompts = loadPrompts();
  promptsContainer.innerHTML = "";

  if (prompts.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "empty-state";
    emptyState.textContent = "No prompts saved yet.";
    promptsContainer.appendChild(emptyState);
    return;
  }

  prompts.forEach((prompt) => {
    promptsContainer.appendChild(createPromptCard(prompt));
  });
}

function addPrompt(title, content) {
  const prompts = loadPrompts();
  const newPrompt = {
    id: crypto.randomUUID(),
    title,
    content,
  };

  prompts.unshift(newPrompt);
  savePrompts(prompts);
  renderPrompts();
}

function deletePrompt(promptId) {
  const prompts = loadPrompts();
  const updatedPrompts = prompts.filter((prompt) => prompt.id !== promptId);
  savePrompts(updatedPrompts);
  renderPrompts();
}

promptForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (!title || !content) {
    return;
  }

  addPrompt(title, content);
  promptForm.reset();
  titleInput.focus();
});

renderPrompts();
