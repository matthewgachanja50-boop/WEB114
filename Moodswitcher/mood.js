//Mathew Gachanja 11/22/2026

let pID = document.querySelectorAll("p")[6];
let hID = document.querySelectorAll("h3")[3];
let but = document.querySelector("section");


const moods = {

    calm:  {

              name:"calm",

              bg: '#89CFF0',

              text: '#00001A',

              message: 'Relaxed like a cool winter breeze...'

            },
    angry:  {

              name:"angry",

              bg: '#D10000',

              text: '#00001A',

              message: 'Boiling like lava!'

            },
    sleepy:  {

              name:"sleepy",

              bg: "#9600A3",

              text: '#00001A',

              message: 'Yawning and heavy eyelids'

            }, 
    happy:  {

              name:"happy",

              bg: '#FFD700',

              text: '##00001A',

              message: 'Warm smiles and the suns kisses!'

            },
        }



let buttons = document.getElementById("buttons")
function handleMoodButtonClick(moodClick) {

  if (moodClick.target.classList.contains("mood-btn"))
   {
    let mood = moodClick.target.getAttribute("data-mood")
  
    let moodsettings = moods[mood]
    document.body.style.backgroundColor = moodsettings.bg;
    document.body.style.color = moodsettings.text;
    document.getElementById("quote").textContent =  moodsettings.message;
    document.getElementById("title").textContent = moodsettings.name;
    console.log("mood selected", moodsettings.name)

  }
 text
}

buttons.addEventListener("click",handleMoodButtonClick)

    