// Mobile Menu Toggle
function toggleMenu() {
  var nav = document.getElementById("navLinks");
  nav.classList.toggle("show");
}

// Button Functions
function playNow() {
  alert("Searching for an online opponent...");
}

function login() {
  var username = prompt("Enter your username:");
  if (username) {
    alert("Welcome back, " + username + "!");
  }
}

function signUp() {
  var username = prompt("Choose a username to sign up:");
  if (username) {
    alert("Account created! Welcome to KnightPlay, " + username + ".");
  }
}

function openFeature(name) {
  alert("Opening " + name + " section.");
}

// Create 8x8 Chessboard
var boardLayout = [
  ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
  ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
  ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"]
];

var board = document.getElementById("chessboard");
var statusText = document.getElementById("board-status");
var activeSquare = null;

for (var row = 0; row < 8; row++) {
  for (var col = 0; col < 8; col++) {
    var square = document.createElement("div");
    square.classList.add("square");

    if ((row + col) % 2 === 0) {
      square.classList.add("light");
    } else {
      square.classList.add("dark");
    }

    square.textContent = boardLayout[row][col];

    square.onclick = function () {
      if (activeSquare !== null) {
        activeSquare.classList.remove("selected");
      }

      this.classList.add("selected");
      activeSquare = this;

      if (this.textContent !== "") {
        statusText.textContent = "Selected piece: " + this.textContent;
      } else {
        statusText.textContent = "Selected an empty square.";
      }
    };

    board.appendChild(square);
  }
}