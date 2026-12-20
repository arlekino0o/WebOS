import { ref, watch } from 'vue';

const storageKey = 'webos.notes.v1';
const error = ref('');

function isNote(note) {
  return typeof note?.id === 'string' &&
    typeof note.title === 'string' &&
    typeof note.body === 'string' &&
    Number.isFinite(note.updatedAt);
}

function loadNotes() {
  const data = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
  if (!Array.isArray(data) || !data.every(isNote)) {
    throw new Error('Неверный формат заметок');
  }
  return data;
}

const notes = ref([]);
try {
  notes.value = loadNotes();
} catch {
  error.value = 'Не удалось прочитать заметки. Сохранение отключено.';
}
const selected = ref(notes.value[0]);

if (!error.value) {
  watch(notes, () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(notes.value));
      error.value = '';
    } catch {
      error.value = 'Не удалось сохранить изменения. Они доступны до перезагрузки страницы.';
    }
  }, { deep: true });
}

export function useNotes() {
  if (!selected.value) selected.value = notes.value[0];

  function createNote() {
    const id = crypto.randomUUID();
    notes.value.unshift({ id, title: '', body: '', updatedAt: Date.now() });
    selected.value = notes.value[0];
  }

  function updateNote(field, value) {
    const note = selected.value;
    note[field] = value;
    note.updatedAt = Date.now();
    const index = notes.value.indexOf(note);
    if (index > 0) {
      notes.value.splice(index, 1);
      notes.value.unshift(note);
    }
  }

  function deleteNote() {
    const index = notes.value.indexOf(selected.value);
    if (index < 0) return;
    notes.value.splice(index, 1);
    selected.value = notes.value[index] ?? notes.value[index - 1];
  }

  return { notes, selected, createNote, updateNote, deleteNote, error };
}
