   const MangaCard = () => {
    return (
   <div class="container">

  <div class="search-bar">
    <div class="search-filters">
      <input type="text" id="searchTitle" placeholder="Поиск по названию..." />
      <input type="text" id="searchAuthor" placeholder="Поиск по автору..." />
      <select id="searchStatus">
        <option value="">Любой статус</option>
        <option value="ongoing">Онгоинг</option>
        <option value="completed">Завершено</option>
        <option value="hiatus">Пауза</option>
        <option value="cancelled">Отменено</option>
      </select>
    </div>
  </div>
        <h1>Популярная манга</h1>
        
        <div class="manga-grid">
           
        </div>
    </div>
    )}