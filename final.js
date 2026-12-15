//Kylie Purinton 11/30/26
"use strict"

const animals = [
  {
    src: "",
    alt: "",
    aName: "Opie cat"
  },
  {
    src: "",
    alt: "",
    aName: "Prince Waffles"
  },
  {
    src: "",
    alt: "A corgi in France that was at the Corgi Cafe I visited. He was the only one their and he fought with another dog so they put him in the back.",
    aName: "A Corgi"
  },
  {
    src: "",
    alt: "This was my pet chicken she used to sit on my shoulder.",
    aName: "Red"
  },
    {
    src: "",
    alt: "I could also pick her up",
    aName: "Red"
  },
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

function handleNextClick() {
  currentIndex++; 


  if (currentIndex >= animals.length) {
    currentIndex = 0; 
   
  }

  showanimal(currentIndex); 
}

function handlePrevClick() {
  currentIndex--; 

  if (currentIndex < 0) {
    currentIndex = animals.length - 1; 
  }

  showanimal(currentIndex); 
}

// EVENT LISTENERS
nextButton.addEventListener("click", handleNextClick);
prevButton.addEventListener("click", handlePrevClick);


//xExternal JS file
//x8 comments
//x3 let/const variables
//x1 function
//x2 eventlisteners
//x1 if/else or switch
//all the types of comparisons
//x.math or toFixed
//change text