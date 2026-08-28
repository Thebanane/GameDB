const form = document.getElementById('form');
const list = document.getElementById('MyList');

let timeout;


form.addEventListener('submit', async (event) => {
  event.preventDefault();
  request();
})


form.addEventListener('input', async (event) => {
  clearTimeout(timeout);
  timeout = setTimeout(request, 750);
});



async function request() {
  let response = await fetch(
    'https://api.rawg.io/api/games?key=' 
    + API_KEY 
    + '&search=' 
    + document.getElementById('game').value
  )

  if (response.ok) {
    const array = [];
    const data = await response.json();
    
    for (game of data.results) {
      array.push(game.name);
    }
    
    list.innerHTML = "";
    array.forEach((item) => {
      let li = document.createElement("li");
      li.innerText = item;
      list.appendChild(li);
    });
  
  } else {
    return null;
  }
}