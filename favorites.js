// js/favorites.js
import { getAllFilms, deleteFilm, toggleWatched, toggleFavorite } from './storage.js';

function getPosterUrl(title) {
  return `https://picsum.photos/id/${(title.length * 13) % 200 + 10}/600/380`;
}

function renderFavorites(films) {
  const container = document.getElementById('favorites-container');
  container.innerHTML = '';

  const favoriteFilms = films.filter(film => film.favorite === true);

  if (favoriteFilms.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>❤️ Пока нет избранных фильмов</h3>
        <p>Отметь сердечком понравившиеся произведения на главной странице</p>
        <a href="index.html" class="btn">Перейти на главную</a>
      </div>`;
    return;
  }

  favoriteFilms.forEach(film => {
    const card = document.createElement('div');
    card.className = 'card';

    const posterUrl = film.poster || getPosterUrl(film.title);

    card.innerHTML = `
      <div class="card-poster" style="background-image: url('${posterUrl}');"></div>
      
      <button class="favorite-btn" data-id="${film.id}">❤️</button>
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

  // Обработчики событий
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
        loadFavorites();
      }
    });
  });

  container.querySelectorAll('.favorite-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.id;
      toggleFavorite(id);
      loadFavorites();   // обновляем список избранного
    });
  });
}

function loadFavorites() {
  const allFilms = getAllFilms();
  renderFavorites(allFilms);
}

window.onload = loadFavorites;