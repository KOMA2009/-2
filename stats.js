// js/stats.js
import { getAllFilms } from './storage.js';

function calculateStats() {
  const films = getAllFilms();
  const total = films.length;
  const watched = films.filter(f => f.watched).length;
  const percent = total ? Math.round((watched / total) * 100) : 0;

  // Самый популярный жанр
  const genres = {};
  films.forEach(f => {
    if (f.genre) {
      genres[f.genre] = (genres[f.genre] || 0) + 1;
    }
  });

  let topGenre = '—';
  let maxCount = 0;

  Object.keys(genres).forEach(genre => {
    if (genres[genre] > maxCount) {
      maxCount = genres[genre];
      topGenre = genre;
    }
  });

  const container = document.getElementById('stats-content');

  const html = `
    <h3 style="text-align:center;margin-bottom:2rem;color:#e2e8f0;">📊 Твоя киноколлекция</h3>
    
    <div class="stats-grid">
      <div class="stat-card">
        <div class="number">${total}</div>
        <div class="label">Всего произведений</div>
      </div>
      
      <div class="stat-card">
        <div class="number">${watched}</div>
        <div class="label">Просмотрено</div>
        <div style="margin-top:0.8rem;font-size:1.1rem;color:#10b981;">${percent}% коллекции</div>
      </div>
      
      <div class="stat-card">
        <div class="genre ${topGenre.length > 20 ? 'long' : ''}">${topGenre}</div>
        <div class="label">Самый популярный жанр</div>
        ${maxCount > 0 ? `<div style="margin-top:0.5rem;font-size:0.95rem;color:#64748b;">(${maxCount} раз)</div>` : ''}
      </div>
    </div>

    <p style="text-align:center;margin-top:3rem;color:#64748b;font-size:1.05rem;">
      Статистика обновляется автоматически
    </p>
  `;

  container.innerHTML = html;
}

window.onload = calculateStats;