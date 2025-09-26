'use strict';
let my_number = Math.floor(Math.random() * 20) + 1;
let already_guessed = false;
const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};
const on_check_btn_clicked = function () {
  const gussed_number = Number(document.querySelector('.guess').value);
  if (!gussed_number) {
    displayMessage('No number');
    return;
  }
  if (document.querySelector('.score').textContent > 0 && !already_guessed) {
    document.querySelector('.score').textContent--;
    let tryes_left = Number(document.querySelector('.score').textContent);
    if (gussed_number === my_number) {
      displayMessage('Correct Number');
      document.querySelector('body').style.backgroundColor = '#60b347';
      document.querySelector('.number').textContent = my_number;
      already_guessed = true;
      if (
        tryes_left > Number(document.querySelector('.highscore').textContent)
      ) {
        document.querySelector('.highscore').textContent = tryes_left;
      }
    } else if (gussed_number > my_number) {
      displayMessage('Too High');
    } else {
      displayMessage('Too Low');
    }
  } else if (already_guessed) {
    displayMessage('You already guessed the number prees again to play again');
  } else {
    displayMessage('You lost the game');
  }
};
const on_again_btn_clicked = function () {
  displayMessage('Start guessing...');
  document.querySelector('.guess').value = '';
  document.querySelector('.score').textContent = 20;
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').textContent = '?';
  already_guessed = false;
  my_number = Math.floor(Math.random() * 20) + 1;
};
document
  .querySelector('.check')
  .addEventListener('click', on_check_btn_clicked);
document
  .querySelector('.again')
  .addEventListener('click', on_again_btn_clicked);
