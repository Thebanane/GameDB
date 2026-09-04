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
      let addGameButton = document.createElement("button");
      
      gameName.innerText = item.name;
      addGameButton.innerText = "Add Game";

      li.appendChild(gameName); 
      li.appendChild(addGameButton);

      addGameButton.addEventListener("click", (event) => {
        li.removeChild(addGameButton);
        
        let statusPlayingButton = addStatusButton(item.name, 'Playing')
        let statusOnHoldButton = addStatusButton(item.name, 'OnHold')
        let statusPlannedButton = addStatusButton(item.name, 'Planned')
        
        let statusDeleteButton = document.createElement('button'); 
        statusDeleteButton.innerText = 'Delete Game'

        li.appendChild(statusPlannedButton);
        li.appendChild(statusPlayingButton);
        li.appendChild(statusOnHoldButton);
        li.appendChild(statusDeleteButton); 

        statusDeleteButton.addEventListener('click', (event) => {
          li.removeChild(statusOnHoldButton)
          li.removeChild(statusDeleteButton)
          li.removeChild(statusPlayingButton)
          li.removeChild(statusPlannedButton)
          li.appendChild(addGameButton)
        })
      })
      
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
      let gameName = document.createElement('span')
      let gameStatus = document.createElement('span')

      gameName.innerText = item.gameName; 
      gameStatus.innerText = item.gameStatus; 
      
      li.appendChild(gameName);
      li.appendChild(gameStatus);
      library.appendChild(li);
    })
  }
}

async function addToDB(name, status) {
  const serverResponse =  await fetch("http://localhost:3000/library", {
    method : 'POST',
    headers : {
      'Content-Type' : 'application/json',
    }, 
    body : JSON.stringify(
      {
        gameName: name,
        gameStatus : status
      }
    )
  });

  return serverResponse.ok; 
}

function addStatusButton(gameName, buttonInnerText) {
  let buttonElement = document.createElement('button');
  buttonElement.innerText = buttonInnerText; 
  buttonElement.addEventListener('click', async (event) => addToDB(gameName, buttonInnerText), {once : true}); 
  
  return buttonElement; 
} 

function removeFromDB() {

}