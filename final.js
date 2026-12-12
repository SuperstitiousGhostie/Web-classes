//Kylie Purinton 11/30/26
"use strict"

let answer = prompt("Enter something that would make me feel better about failing this finale.");

//gets a random number for a response
let randomNum = Math.floor(Math.random() * 3) + 1;
switch(randomNum){
  case 1:
    alert("That was thoughtful.");
    break;
  case 2:
    alert("Thank you.");
    break;
  case 3:
    alert("That was very supportive.");
    break;
  default:
    alert("...ok");
    break;
}
    
//poem writing section
alert("ANYWAYS");
alert("lets write a poem");
//accepts information to fill out the poem
let verb1 = prompt("give me a verb.")?.toLowerCase();
if (!verb1 || verb1.trim() === "" || verb1 == null){
    alert("Please enter a adjective1.");
}
let adjective1 = prompt("give me an adjective.")?.toLowerCase();
if (!adjective1 || adjective1.trim() === "" || verb1 == null){
    alert("Please enter a valid value.");
}
let emotion = prompt("give me an emotion.")?.toLowerCase();
if (!emotion || emotion.trim() === "" || verb1 == null){
    alert("Please enter a valid value.");
}
let adjective2 = prompt("give me an adjective.")?.toLowerCase();
if (!adjective2 || adjective2.trim() === "" || verb1 == null){
    alert("Please enter a valid value.");
}
let verb2 = prompt("give me a verb.")?.toLowerCase();
if (!verb2 || verb2.trim() === "" || verb1 == null){
    alert("Please enter a valid value.");
}
let animal = prompt("give me an animal.")?.toLowerCase();
if (!animal || animal.trim() === "" || verb1 == null){
    alert("Please enter a valid value.");
}
//reads the poem
alert(verb1 + "ing on the " + adjective1 + " treetops. " + emotion + " on this " + adjective2 + " day, because it's fun to " + verb2 + " with my pet " + animal);

document.getElementById("word").addEventListener("click", doSomething);
document.getElementById("button").addEventListener("mouseover", doSomething);

function doSomething(){
  alert("Welcome!");
  let newWord;
  newWord = prompt("Enter a new word to display.")?.toLowerCase.trim;
  let word;
  word = document.getElementById(word);
  word = newWord;
}