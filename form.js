// js/form.js
import { addFilm } from './storage.js';

function validateForm(title, type, genre, watchDate, description) {
  if (!title || !title.trim()) return 'Название фильма обязательно!';
  if (!type) return 'Выберите тип (Фильм или Сериал)!';
  if (!genre || !genre.trim()) return 'Укажите жанр!';
  if (!watchDate) return 'Укажите дату просмотра!';
  return null;
}

window.addFilmHandler = function(e) {
  e.preventDefault();

  const title       = document.getElementById('title').value.trim();
  const type        = document.getElementById('type').value;
  const genre       = document.getElementById('genre').value.trim();
  const watchDate   = document.getElementById('watchDate').value;
  const description = document.getElementById('description').value.trim();
  const poster      = document.getElementById('poster').value.trim();   // добавим позже

  const error = validateForm(title, type, genre, watchDate, description);
  if (error) {
    alert(error);
    return;
  }

  // Добавляем фильм
  addFilm({
    title,
    type,
    genre,
    watchDate,
    description,
    poster: poster || null
  });

  alert('✅ Фильм успешно добавлен в коллекцию!');

  // Надёжный переход на главную с принудительной перезагрузкой
  window.location.href = 'index.html';
};