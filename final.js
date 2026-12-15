//Kylie Purinton 11/30/26
"use strict"
//OBJECT FOR ANIMALS
const animals = [
  {
    src: "https://superstitiousghostie.github.io/Web-classes/opie.jpeg",
    alt: "Opie is my cat and I love him, but do not live with him.",
    aName: "Opie cat"
  },
  {
    src: "https://superstitiousghostie.github.io/Web-classes/tiger.jpeg",
    alt: "A barn cat in Missouri.",
    aName: "Tiger"
  },
  {
    src: "https://superstitiousghostie.github.io/Web-classes/sage.jpeg",
    alt: "My dad and step-mom's dog, she speaks german.",
    aName: "Sage"
  },
  {
    src: "https://superstitiousghostie.github.io/Web-classes/prince.jpeg",
    alt: "He is fat and shedding, he is full corgi and lives with my grandma.",
    aName: "Prince Waffles"
  },
  {
    src: "https://superstitiousghostie.github.io/Web-classes/corgi.jpeg",
    alt: "A corgi in France that was at the Corgi Cafe I visited. He was the only one their and he fought with another dog so they put him in the back.",
    aName: "A Corgi"
  },
  {
    src: "https://superstitiousghostie.github.io/Web-classes/red.jpeg",
    alt: "This was my pet chicken she used to sit on my shoulder.",
    aName: "Red"
  },
  {
    src: "https://superstitiousghostie.github.io/Web-classes/red2.jpeg",
    alt: "I could also pick her up.",
    aName: "Red"
  },
  {
    src: "https://superstitiousghostie.github.io/Web-classes/pecan.jpeg",
    alt: "The baby chicken I got after Red died. She doesn't sit on shoulders but she eats my freckles.",
    aName: "Pecan"
  },
  {
    src: "https://superstitiousghostie.github.io/Web-classes/pigeon.jpeg",
    alt: "A random pigeon that I took a picture of, for some reason.",
    aName: "A pigeon"
  }
  //https://superstitiousghostie.github.io/Web-classes/.jpeg
];

// COUNTER
let currentIndex = 0;

// SELECT ELEMENTS
const img = document.querySelector("#img");
const fact = document.querySelector("#fact");
const heading = document.querySelector("#header");
const aName = document.querySelector("#aName");

const nextButton = document.querySelector("#next");
const prevButton = document.querySelector("#prev");
const resetButton = document.querySelector("#reset");

//FUNCTION1 (CHANGE IMG)
function showanimal(index) {
  const animal = animals[index]; 

  img.src = animal.src; 

  img.alt = animal.alt; 

  aName.textContent = animal.aName;

  fact.textContent = animal.alt; 

  heading.textContent = "Animal " +  (index + 1) + " of " + animals.length;
}

showanimal(currentIndex);
//CLICKS TO next ANIMAL
function nextClick() {
  currentIndex++; 


  if (currentIndex >= animals.length) {
    currentIndex = 0; 
   
  }

  showanimal(currentIndex); 
}

//RESETS TO FIRST
function resetClick(){
if (animals.length != 0){
  currentIndex = 0;
}
showanimal(currentIndex);
}


//BACK AN ANIMAL
function prevClick() {
  currentIndex--; 

  if (currentIndex < 0) {
    currentIndex = animals.length - 1; 
  }

  showanimal(currentIndex); 
}

// EVENT LISTENERS
nextButton.addEventListener("click", nextClick);
prevButton.addEventListener("click", prevClick);
resetButton.addEventListener("click", resetClick);
