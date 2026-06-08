let n = Number(prompt("Enter a positive number:"));
let steps = 1;

while (n !== 1 && steps < 500) {
    if (n % 2 == 0) {
        console.log(n);
        n = n / 2;
        console.log(steps);
        steps++;
    }

    else {
        console.log(n);
        n = 3 * n + 1;
        console.log(steps);
        steps++;
    }

}
console.log(`Reached 1 in ${steps} steps.`);