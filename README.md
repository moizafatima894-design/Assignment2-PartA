# Assignment2-PartA# Assignment 2 - Part A

This repository contains the JavaScript solutions for Part A of Assignment 2.

## Files

- secondLargest.js
- palindrome.js
- fizzbuzz.js

---

# 1. Second Largest

## How to Run

```bash
node secondLargest.js
```

## Bug Explanation

The plain-English algorithm from Assignment 1 could return the largest number instead of the second largest because it did not correctly update both the largest and second largest values while scanning the list. This solution fixes that issue and correctly handles duplicate values.

## Time Complexity

O(n)

---

# 2. Palindrome

## How to Run

```bash
node palindrome.js
```

This program includes two methods:

- Reverse and Compare
- Two Pointers

Both methods ignore spaces and capital letters, so inputs like **"Race car"** are correctly identified as palindromes.

## Memory Comparison

The **two-pointer method** uses less memory because it compares characters from both ends of the string without creating a reversed copy. The reverse-and-compare method creates a new string, so it requires additional memory.

## Time Complexity

Reverse and Compare: O(n)

Two Pointers: O(n)

---

# 3. Flexible FizzBuzz

## How to Run

```bash
node fizzbuzz.js
```

This file contains:

- Standard FizzBuzz (1–100)
- Flexible FizzBuzz where the divisors and words are passed as parameters (for example: Fizz, Buzz, and Bazz for 3, 5, and 7).

## Time Complexity

O(n)
