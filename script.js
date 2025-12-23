let boxes = document.querySelectorAll(".box");
let turn = "A";
let isGameOver = false;

boxes.forEach(box => {
    box.innerHTML = "";
    box.addEventListener("click", () => {
        if (!isGameOver && box.innerHTML === "") {
            box.innerHTML = turn;
            checkWin();
            checkDraw();
            changeTurn();
        }
    });
});

function changeTurn() {
    if (turn === "A") {
        turn = "B";
        document.querySelector(".bg").style.left = "85px";
    } else {
        turn = "A";
        document.querySelector(".bg").style.left = "0";
    }
}

function checkWin() {
    let winConditions = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    for (let i = 0; i < winConditions.length; i++) {
        let [a, b, c] = winConditions[i];
        if (
            boxes[a].innerHTML &&
            boxes[a].innerHTML === boxes[b].innerHTML &&
            boxes[a].innerHTML === boxes[c].innerHTML
        ) {
            isGameOver = true;
            document.getElementById("results").innerHTML = turn + " Wins!";
            document.getElementById("play-again").style.display = "inline";

            [a, b, c].forEach(i => {
                boxes[i].style.backgroundColor = "#17d8ff";
                boxes[i].style.color = "#000";
            });
        }
    }
}

function checkDraw() {
    if (!isGameOver) {
        let isDraw = true;
        boxes.forEach(box => {
            if (box.innerHTML === "") isDraw = false;
        });

        if (isDraw) {
            isGameOver = true;
            document.getElementById("results").innerHTML = "Draw!";
            document.getElementById("play-again").style.display = "inline";
        }
    }
}

document.getElementById("play-again").addEventListener("click", () => {
    turn = "A";
    isGameOver = false;
    document.querySelector(".bg").style.left = "0";
    document.getElementById("results").innerHTML = "";
    document.getElementById("play-again").style.display = "none";

    boxes.forEach(box => {
        box.innerHTML = "";
        box.style.backgroundColor = "";
        box.style.color = "#fff";
    });
});
