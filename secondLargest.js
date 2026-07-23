function secondLargest(numbers) {

    if (numbers.length < 2) {
        return null;
    }

    let largest = -Infinity;
    let secondLargest = -Infinity;

    for (let number of numbers) {

        if (number > largest) {

            secondLargest = largest;
            largest = number;

        }

        else if (number > secondLargest && number !== largest) {

            secondLargest = number;

        }

    }

    if (secondLargest === -Infinity) {
        return null;
    }

    return secondLargest;

}

// Test Cases
console.log(secondLargest([50, 10, 30]));
console.log(secondLargest([5, 5, 4]));
console.log(secondLargest([7, 7, 7]));
console.log(secondLargest([-2, -5, -1]));