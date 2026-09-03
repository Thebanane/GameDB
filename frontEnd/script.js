const form = document.getElementById('form');
const list = document.getElementById('GameList');
const button = document.getElementById('MyLibrary');
const libraryButton = document.getElementById('MyLibrary');
const library = document.getElementById('PrivateLibrary')

let timeout;

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  request();
})

form.addEventListener('input', async (event) => {
  clearTimeout(timeout);
  timeout = setTimeout(request, 750);
});

libraryButton.innerText = 'MyLibrary'; 
libraryButton.addEventListener('click', async (event) => {
  event.preventDefault();
  openLibrary();
}, {once : true})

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

      addButton.addEventListener("click", async (event) => {
          const serverResponse =  await fetch("http://localhost:3000/library", {
            method : 'POST',
            headers : {
              'Content-Type' : 'application/json',
            },
            body : JSON.stringify({gameName: item.name})
          })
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

async function openLibrary() {
  const res = await fetch("http://localhost:3000/library");

  if (res.ok) {
    const data = await res.json();
    console.log(data); 

    data.forEach((item) => { 
      let li = document.createElement('li');
      li.innerText = item.gameName;
      library.appendChild(li);
    })
  }
}