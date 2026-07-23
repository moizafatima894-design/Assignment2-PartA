// ==========================================
// Method 1: Reverse the String and Compare
// ==========================================

function isPalindromeReverse(word) {

    // Convert to lowercase and remove spaces
    let cleanedWord = word.toLowerCase().replace(/\s/g, "");

    // Reverse the string
    let reversedWord = cleanedWord.split("").reverse().join("");

    // Compare the original and reversed strings
    return cleanedWord === reversedWord;
}


// ==========================================
// Method 2: Two Pointers
// ==========================================

function isPalindromeTwoPointers(word) {

    // Convert to lowercase and remove spaces
    let cleanedWord = word.toLowerCase().replace(/\s/g, "");

    let left = 0;
    let right = cleanedWord.length - 1;

    // Compare characters from both ends
    while (left < right) {

        if (cleanedWord[left] !== cleanedWord[right]) {
            return false;
        }

        left++;
        right--;

    }

    return true;
}


// ==========================================
// Test Cases - Method 1
// ==========================================

console.log("========== Method 1: Reverse and Compare ==========\n");

console.log("Race car                :", isPalindromeReverse("Race car"));
console.log("level                   :", isPalindromeReverse("level"));
console.log("hello                   :", isPalindromeReverse("hello"));
console.log("A man a plan a canal Panama :", isPalindromeReverse("A man a plan a canal Panama"));


// ==========================================
// Test Cases - Method 2
// ==========================================

console.log("\n===============================================\n");

console.log("========== Method 2: Two Pointers ==========\n");

console.log("Race car                :", isPalindromeTwoPointers("Race car"));
console.log("level                   :", isPalindromeTwoPointers("level"));
console.log("hello                   :", isPalindromeTwoPointers("hello"));
console.log("A man a plan a canal Panama :", isPalindromeTwoPointers("A man a plan a canal Panama"));