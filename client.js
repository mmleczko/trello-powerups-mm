TrelloPowerUp.initialize({
  // Dodaje przycisk w menu po prawej stronie wewnątrz karty
  'card-buttons': function(t, options) {
    return [{
      text: 'Ilość sztuk',
      callback: function(t) {
        // Otwiera małe okienko popup z pliku popup.html
        return t.popup({
          title: 'Podaj ilość sztuk',
          url: './popup.html',
          height: 120
        });
      }
    }];
  },
  
  // Wyświetla wpisaną wartość na przodzie karty (na samej tablicy)
  'card-badges': function(t, options) {
    return t.get('card', 'shared', 'ilosc').then(function(ilosc) {
      if (ilosc) {
        return [{
          text: ilosc + ' szt.',
          color: 'blue' // Możesz zmienić np. na 'green', 'red'
        }];
      }
      return [];
    });
  },

  // Wyświetla wpisaną wartość wewnątrz otwartej karty
  'card-detail-badges': function(t, options) {
    return t.get('card', 'shared', 'ilosc').then(function(ilosc) {
      if (ilosc) {
        return [{
          title: 'Ilość',
          text: ilosc + ' szt.',
          color: 'blue'
        }];
      }
      return [];
    });
  }
});
