// Number guessing 
const secret = 7;
const guesses = [4, 9, 7];

for (const guess of guesses) {
    if (guess === secret) {
        console.log("Congratulations! You've guessed the secret number!");
    } else if (guess < secret) {
        console.log("Too low! Try again.");
    } else {
        console.log("Too high! Try again.");
    }
}
