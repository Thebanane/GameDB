var DB = [
  {
    nom : "Zelda", 
    genre : "Adventure"
  },
  {
    nom : "Mario",
    genre : "Casual"
  }
];

const form = document.getElementById('form');
const ans = document.getElementById('game');
let text;

form.addEventListener('submit', (event) => {
  for (element of DB) {
      if (element.nom == ans.value) {
        text = element.nom + ' ' + element.genre;
        break;
      }
      else {
        text = "Doesnt exitst";    
      };
  };

  document.getElementById('answer').innerHTML = text; 
  event.preventDefault()
});

