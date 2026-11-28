const computershand = ['rock', 'paper', 'scissors'];
let display = document.getElementById("display");
const shoot = (hand) => {
    let randno = Math.floor(Math.random()*3);
    let computerhand = computershand[randno];

    if (hand === computerhand){
        display.innerHTML = "Draw";
    }

    else if (
        hand ==='rock' && computerhand === 'scissors'||
        hand === 'paper' && computerhand === 'rock'||
        hand === 'scissors' && computerhand === 'paper'
    )
    {
        display.innerHTML = "You Win";
    }
    else{
        display.innerHTML = "You Lose";
    }


    }
