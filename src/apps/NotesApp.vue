<script setup>
import { computed, nextTick, ref } from 'vue';
import { useNotes } from './useNotes.js';

const { notes, selected, createNote, updateNote, deleteNote, error } = useNotes();
const search = ref('');
const titleInput = ref(null);
const bodyInput = ref(null);
const confirming = ref(false);
const dateFormat = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
});

const results = computed(() => {
  const query = search.value.trim().toLowerCase();
  if (!query) return notes.value;
  return notes.value.filter(note =>
    note.title.toLowerCase().includes(query) || note.body.toLowerCase().includes(query)
  );
});

async function add() {
  search.value = '';
  confirming.value = false;
  createNote();
  await nextTick();
  titleInput.value.focus();
}

function select(note) {
  confirming.value = false;
  selected.value = note;
}

function remove() {
  confirming.value = false;
  deleteNote();
  if (search.value) selected.value = results.value[0];
}

function edit(field, value) {
  confirming.value = false;
  updateNote(field, value);
  if (!results.value.includes(selected.value)) search.value = '';
}

function filter(value) {
  search.value = value;
  if (!results.value.includes(selected.value)) select(results.value[0]);
}
</script>

<template>
  <div class="notes" @keydown.esc="confirming = false">
    <aside>
      <button class="new" @click="add">＋ Новая заметка</button>
      <input type="search" placeholder="Поиск" aria-label="Поиск заметок"
             :value="search" @input="filter($event.target.value)" />
      <div class="list">
        <button v-for="note in results" :key="note.id"
                :aria-pressed="note === selected" @click="select(note)">
          <strong>{{ note.title.trim() || 'Без названия' }}</strong>
          <span>{{ note.body.trim() || 'Нет текста' }}</span>
        </button>
      </div>
    </aside>

    <section v-if="selected" :key="selected.id" class="editor">
      <input ref="titleInput" placeholder="Заголовок" aria-label="Заголовок"
             :value="selected.title" @keydown.enter="bodyInput.focus()"
             @input="edit('title', $event.target.value)" />
      <textarea ref="bodyInput" placeholder="Текст заметки…" aria-label="Текст заметки"
                :value="selected.body" @input="edit('body', $event.target.value)" />
      <footer v-if="confirming">
        Удалить?
        <button class="danger" @click="remove">Удалить</button>
        <button @click="confirming = false">Отмена</button>
      </footer>
      <footer v-else>
        <time title="Последнее изменение">{{ dateFormat.format(selected.updatedAt) }}</time>
        <button class="danger" @click="confirming = true">Удалить</button>
      </footer>
    </section>
    <div v-else class="empty">
      <template v-if="search.trim()">
        Ничего не найдено
        <button @click="filter('')">Сбросить поиск</button>
      </template>
      <template v-else>
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
          <rect x="6" y="3" width="32" height="38" rx="6" fill="#fff5ce" />
          <path d="M6 13V9Q6 3 12 3H32Q38 3 38 9V13Z" fill="#ffca42" />
          <path d="M13 20H31M13 27H31M13 34H23" stroke="#bc9130" stroke-linecap="round" stroke-width="2" />
        </svg>
        <strong>Заметок пока нет</strong>
        <button @click="add">Создать первую заметку</button>
      </template>
    </div>
    <p v-if="error" role="alert">{{ error }}</p>
  </div>
</template>

<style scoped>
.notes {
  height: 100%;
  display: grid;
  grid-template-columns: 175px minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr) auto;
  font-size: 13px;
}

aside, .editor, .empty {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

aside {
  padding-right: 12px;
  border-right: 1px solid var(--divider);
}

button, input, textarea {
  border: none;
  background: transparent;
  color: inherit;
  border-radius: 7px;
  padding: 6px;
  min-width: 0;
}

:focus-visible { outline: 2px solid #b37b00; outline-offset: -2px; }
button:hover, input[type="search"] { background: var(--surface); }
.new { color: #222; background: #ffce50; font-weight: 600; }
.new:hover { background: #ffc32a; }
.list { overflow-y: auto; }
.list button { width: 100%; text-align: left; padding: 9px; }
.list button[aria-pressed="true"] { background: light-dark(#fff0bf, #614817); }
.list strong, .list span {
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.list span { margin-top: 4px; color: var(--muted); font-size: 12px; }
.editor { padding-left: 12px; }
.editor input { font-size: 20px; font-weight: 650; }
textarea { flex: 1; resize: none; font-size: 14px; line-height: 1.5; }
footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 0 0 6px;
  border-top: 1px solid var(--divider);
  font-size: 12px;
}
time { color: var(--muted); }
.danger, [role="alert"] { color: var(--danger); }
[role="alert"] { grid-column: 1 / -1; padding-top: 8px; }
.empty { align-items: center; justify-content: center; }
.empty button { color: light-dark(#865c00, #ffcd52); }
</style>
