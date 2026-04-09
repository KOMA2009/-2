// js/main.js
import { getAllFilms, deleteFilm, toggleWatched, toggleFavorite } from './storage.js';

function getPosterUrl(title) {
  return `https://picsum.photos/id/${(title.length * 13) % 200 + 10}/600/380`;
}

let currentFilter = 'all';

function filterFilms(films, filter) {
  if (filter === 'all') return films;
  return films.filter(film => film.type === filter);
}

function renderFilms(films) {
  const container = document.getElementById('films-container');
  container.innerHTML = '';

  if (films.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; color: #64748b;">
        <h3>В этой категории пока ничего нет</h3>
      </div>`;
    return;
  }

  films.forEach(film => {
    const card = document.createElement('div');
    card.className = 'card';

    const posterUrl = film.poster || getPosterUrl(film.title);

    card.innerHTML = `
      <div class="card-poster" style="background-image: url('${posterUrl}');"></div>
      
      <button class="favorite-btn ${film.favorite ? 'active' : ''}" data-id="${film.id}">❤️</button>
      <button class="delete-btn" data-id="${film.id}" title="Удалить">✕</button>
      
      <div class="card-content">
        <h3>${film.title}</h3>
        <div class="meta">
          ${film.type === 'movie' ? 'Фильм' : 
            film.type === 'series' ? 'Сериал' :
            film.type === 'cartoon' ? 'Мультфильм' : 'Аниме'} • ${film.genre}
        </div>
        <p class="description">${film.description || 'Описание отсутствует...'}</p>
        
        <div class="status">
          <input type="checkbox" id="chk-${film.id}" ${film.watched ? 'checked' : ''}>
          <label for="chk-${film.id}">Просмотрено</label>
        </div>
      </div>
    `;

    container.appendChild(card);
  });

  // Обработчики
  container.querySelectorAll('input[type="checkbox"]').forEach(chk => {
    chk.addEventListener('change', () => {
      const id = chk.id.replace('chk-', '');
      toggleWatched(id);
    });
  });

  container.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (confirm('Удалить этот фильм из коллекции?')) {
        deleteFilm(btn.dataset.id);
        loadFilms();
      }
    });
  });

  container.querySelectorAll('.favorite-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.id;
      toggleFavorite(id);
      loadFilms();        // обновляем карточки
    });
  });
}

function loadFilms() {
  const allFilms = getAllFilms();
  const filtered = filterFilms(allFilms, currentFilter);
  renderFilms(filtered);
}

// Обработчики табов
function setupTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Убираем active у всех
      tabButtons.forEach(b => b.classList.remove('active'));
      // Добавляем active текущей
      btn.classList.add('active');
      
      currentFilter = btn.dataset.filter;
      loadFilms();
    });
  });
}

window.onload = () => {
  setupTabs();
  loadFilms();
};