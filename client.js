TrelloPowerUp.initialize({
  // Wyświetlanie na przodzie karty (na tablicy) - to zostaje bez zmian
  'card-badges': function(t, options) {
    return t.get('card', 'shared', 'ilosc').then(function(ilosc) {
      var wartosc = (ilosc !== undefined && ilosc !== null) ? ilosc : 0;
      var kolor = wartosc == 0 ? 'light-gray' : 'blue';
      return [{
        text: wartosc + ' szt.',
        color: kolor
      }];
    });
  },

  // Wstrzyknięcie nowej sekcji z przyciskami + i - wewnątrz otwartej karty
  'card-back-section': function(t, options) {
    return {
      title: 'Ilość sztuk', // Tytuł sekcji
      icon: 'https://p.trellocdn.com/power-up.min.js', // Domyślna ikona Trello, żeby ładnie wyglądało
      content: {
        type: 'iframe',
        url: t.signUrl('./section.html'), // Ładujemy nasz nowy plik
        height: 60 // Wysokość panelu
      }
    };
  }
});
