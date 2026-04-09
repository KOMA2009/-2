export function formatDate(dateStr) {
    if (!dateStr) return '—';
    const date = new Date(dateStr);
    return date.toLocaleDateString('ru-RU', { day: '2-digit', month: 'short', year: 'numeric' });
  }
  
  export function getTypeLabel(type) {
    return type === 'movie' ? 'Фильм' : 'Сериал';
  }