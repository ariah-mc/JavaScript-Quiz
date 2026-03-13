# Assignment: JavaScript Fundamentals Quiz
  
## GENERAL NAVIGATION / OPERATION:  
The quiz starts on a page with a single box, the quiz container, containing a title and a "Start Quiz" button.  Clicking the start button displays the first question with four multiple choice options, and a "Next Question" button below.  Clicking an option locks the selection in, disables re-selection, and colors the chosen option green if correct, red if incorrect with whichever the correct option is colored green.  Each round is five questions, at the end of each round, the player is able to either button-push to continue to the next round in the current level they are on, or switch to a different difficulty level (levels 1-3).  Choosing a different level than the current level will auto-start the first round of the selected level.  There is no "restart" button, but choosing "Level 1" at the end of a round will achieve the same effect 
  
  
## DECK SHUFFLE:  
I had AI help me with a deck shuffle function that shuffles the array corresponding to whatever the currently selected level is after grabbing that question array from questions.js.  The first five questions are then loaded as the first round of that level and removed from the deck with ".splice" so that the next round's questions are ready to be loaded from the deck in like manner
  
  
## CONFETTI:  
Also had AI help me add confetti for passing results - there are two levels of result: for 80% =< score < 100%, it's a standard, colored confetti effect; for 100%, the confetti is gold and silver (in two stages, and a lot more of it)   
  
  
## BUGS & FUTURE IMPLEMENTATION:  
1. I don't like how the carrot for the level selector is all the way over at the edge of the selector element, I want to figure out how to put some padding on that  
  
2. Could've had a welcome and/or instructions message 
  
3. I wanted actual fireworks effects and/or balloons, but apparently that's more advanced, maybe I'll look into how to do that  
  
4. For a more robust randomization (although not truly random), I could enforce that recently used questions appear later in shuffles after a level's questions have been exhausted 
  
5. Rounds could keep track of missed questions and ensure that those are present in subsequent rounds, or maybe subsequent rounds would only consist of missed questions, if any where, if no questions are missed, the only options becomes to advance level  
  
6. If I were to do #4 & 5 and add a lot more questions (or have AI give me a bunch), I could use it as a study tool, which I might do  