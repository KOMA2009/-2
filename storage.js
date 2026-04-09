// js/storage.js
const STORAGE_KEY = 'kinotrekerFilms';

export function getAllFilms() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveAllFilms(films) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(films));
}

export function addFilm(film) {
  const films = getAllFilms();
  const newFilm = {
    ...film,
    id: Date.now().toString(),
    watched: false,
    favorite: false          // новое поле
  };
  films.push(newFilm);
  saveAllFilms(films);
  return newFilm.id;
}

export function deleteFilm(id) {
  let films = getAllFilms();
  films = films.filter(f => f.id !== id);
  saveAllFilms(films);
}

export function toggleWatched(id) {
  let films = getAllFilms();
  const film = films.find(f => f.id === id);
  if (film) {
    film.watched = !film.watched;
    saveAllFilms(films);
  }
}

export function toggleFavorite(id) {
  let films = getAllFilms();
  const film = films.find(f => f.id === id);
  if (film) {
    film.favorite = !film.favorite;
    saveAllFilms(films);
  }
}