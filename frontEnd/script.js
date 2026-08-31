const form = document.getElementById('form');
const list = document.getElementById('MyList');

let timeout;
let library = [];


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

    list.innerHTML = "";
    
    data.results.forEach((item) => {
      let li = document.createElement("li");
      let gameName = document.createElement("span");
      let addButton = document.createElement("button");
      
      gameName.innerText = item.name;
      addButton.innerText = "Add game";

      addButton.addEventListener("click", (event) => {
          library.push(item.name);
      }, {once : true});

      li.appendChild(gameName); 
      li.appendChild(addButton);
      list.appendChild(li);
      
      let gamePicture = document.createElement("img");
      
      if (item.background_image != null) {
        gamePicture.src = item.background_image;
        gamePicture.width = 250;
        list.appendChild(gamePicture);
      } 
    });

  } else {
    return null;
  }
}