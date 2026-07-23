// ==========================================
// Method 1: Standard FizzBuzz
// ==========================================

function fizzBuzz() {

    console.log("========== Standard FizzBuzz ==========\n");

    for (let i = 1; i <= 100; i++) {

        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        }
        else if (i % 3 === 0) {
            console.log("Fizz");
        }
        else if (i % 5 === 0) {
            console.log("Buzz");
        }
        else {
            console.log(i);
        }

    }

}


// ==========================================
// Method 2: Flexible FizzBuzz
// ==========================================

function flexibleFizzBuzz(start, end, rules) {

    console.log("\n========== Flexible FizzBuzz ==========\n");

    for (let i = start; i <= end; i++) {

        let output = "";

        for (let rule of rules) {

            if (i % rule.divisor === 0) {
                output += rule.word;
            }

        }

        if (output === "") {
            console.log(i);
        }
        else {
            console.log(output);
        }

    }

}


// ==========================================
// Run Both Methods
// ==========================================

fizzBuzz();

flexibleFizzBuzz(1, 100, [
    { divisor: 3, word: "Fizz" },
    { divisor: 5, word: "Buzz" },
    { divisor: 7, word: "Bazz" }
]);