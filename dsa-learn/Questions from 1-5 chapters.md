

# 🧠 DSA Practice Set — Chapters 1–5

## Chapter 1 — Introduction to Algorithms

### Level 1 — Concepts

**1. Algorithm or not?**

Which of these is an algorithm?

A. "Make some food."
Answer: Not an algorithm you can make some food with any set of stuff doesnt follow any sewt of instructions

B. "Take two numbers, add them, and return the result."
answer: this is an algorithm, so yes you follow a set of steps to get the result

C. "Sort this array somehow."
answers kinda is kinda is not but mostly not an algo cuz somehow there r steps to sorting an array 

D. "To make tea: boil water → put tea in cup → add water → add sugar → stir."
yes this is an algorithm for sure as there are a set of instrcuitions beined followed up in here right now to get the outcome

Explain your choices.

---

**2. Random access**

You have:

```javascript
const arr = [10, 20, 30, 40, 50];
```

Why is:

```javascript
arr[4]
```

fast?
because this just directly allocates space in the memory and then gives them or returns them back when required so its faster and better with a linked list each element has to have an information abotu the next eleement meaning it will take time to reach that elemeent in the array

And why would accessing the 5th element of a linked list require walking through the previous nodes?

---

**3. Choose the data structure**

For each situation, choose **array or linked list** and explain why.

a. You frequently need to access element #500. -> array

b. You frequently insert/delete elements from the beginning. linked list

c. You need to access elements randomly. -> array lets you acess thiings blindly

d. You frequently add/remove items from the middle. linked list

---

### Level 2 — Thinking

**4. Search problem**

You have 1 million names stored in an **unsorted array**.

You need to find whether `"Udhay"` exists.

Would you use:

- Linear search?
    
- Binary search?
    

Why?
i would use binary search as its faster goes throu the middle element over and over until the name udhay is found in it so binary search makes more sense in here for this kinda search as linear search is more time consuming and has to go throu each element one by one so id say bienary search is the best option

---

**5. Sorted vs unsorted**
answer: it would start with checking the middle element and then it eliminates the elements behind or above it in this case it will be behind it as 21 is greater than the rest of the numbers so anything below that will be eliminated then again it finds th next set of elements and picks out the middle one ten finally we'll have the olsution with us 
You have:

```text
[2, 5, 8, 12, 17, 21, 30]
```

You want to find `21`.

Explain how binary search would find it.

Don't write code yet—**show me the steps.**

---

# Chapter 2 — Selection Sort

## Level 1 — Understand it

**6. Trace selection sort**

Sort this array using selection sort:

```text
[7, 2, 9, 4, 1]
```

Write down the array after every selection.

Expected format:
solution:

Start:  [7, 2, 9, 4, 1]

Pass 1: [1, 2, 9, 4, 7]

Pass 2: [1, 2, 9, 4, 7]

Pass 3: [1, 2, 4, 9, 7]

Pass 4: [1, 2, 4, 7, 9]

Final:  [1, 2, 4, 7, 9]

```text
Start: ...
Pass 1: ...
Pass 2: ...
Pass 3: ...
...
Final: ...
```

---

**7. Find the minimum**

Without using `.sort()`:

```javascript
const numbers = [8, 3, 7, 1, 9, 2];
```

Write a function:

```javascript
function findSmallest(numbers) {
	let smallest = numbers[0]
	for (let i = 1; i < numbers.length; i++){
	if (numbers[i] < smallest) { smallest = numbers[i]; } // updating with the next smallest number
	}
	return smallest;

}
```

that returns:

```text
1
```

---

## Level 2 — Code

**8. Implement selection sort**

Write:

```javascript
function selectionSort(arr) {

}
```

Input:

```javascript
[5, 3, 6, 2, 10]
```

Output:

```javascript
[2, 3, 5, 6, 10]
```

**Rules:**

- Don't use `.sort()`
    
- Use selection sort
    
- Try to implement it yourself without looking at Grokking's code.
    

---

**9. Descending selection sort**

Modify your selection sort so:

```text
[5, 3, 8, 1, 2]
```

becomes:

```text
[8, 5, 3, 2, 1]
```

---

## Level 3 — Logic

**10. Why O(n²)?**

Suppose there are 5 elements.

How many comparisons does selection sort approximately make?

Think:

```text
5 + 4 + 3 + 2 + 1
```

Then explain **why the number of comparisons grows quadratically**.

---

# Chapter 3 — Recursion

This is the chapter I'd spend **extra time on**, because recursion is going to come back in trees, graph algorithms, quicksort, etc.

## Level 1 — Recognize recursion

**11. Is this recursive?**

```javascript
function hello() {
    console.log("Hello");
}
```

**12. Is this recursive?**

```javascript
function countdown(n) {
    console.log(n);

    if (n > 0) {
        countdown(n - 1);
    }
}
```

Explain why.

---

## Level 2 — Trace recursion

**13. What gets printed?**

```javascript
function countdown(n) {
    if (n === 0) {
        return;
    }

    console.log(n);
    countdown(n - 1);
}

countdown(5);
```

Write the output.

Then draw the call stack:

```text
countdown(5)
countdown(4)
...
```

---

**14. Find the bug**

What's wrong with this?

```javascript
function countdown(n) {
    console.log(n);
    countdown(n - 1);
}
```

What happens when you run:

```javascript
countdown(5);
```

And **why**?

---

## Level 3 — Code

**15. Recursive sum**

Write:

```javascript
function sum(arr) {

}
```

So:

```javascript
sum([1, 2, 3, 4])
```

returns:

```text
10
```

**Rules:**

- Must use recursion
    
- Don't use a `for` loop.
    

---

**16. Count elements**

Write:

```javascript
function count(arr) {

}
```

So:

```javascript
count([10, 20, 30, 40])
```

returns:

```text
4
```

Again, **recursion only**.

---

**17. Find maximum recursively**

Given:

```javascript
[4, 10, 3, 8, 2]
```

write:

```javascript
function max(arr) {

}
```

that returns:

```text
10
```

Think about what your **base case** should be.

---

## Level 4 — Think

**18. Find the base case**

For each problem, tell me what the base case could be:

a. Countdown from `n`

b. Sum an array

c. Count elements in an array

d. Find the maximum element

Don't code them—just identify the base case.

---

# Chapter 4 — Divide & Conquer + Quicksort

## Level 1 — D&C thinking

**19. D&C or not?**

For each problem, say whether you think Divide & Conquer could be useful.

a. Find the largest square that can divide a rectangle.

b. Find someone's name by checking every name one by one.

c. Quicksort an array.

d. Add every number in an array using a simple loop.

And **explain your reasoning**, not just yes/no.

---

## Level 2 — Quicksort tracing

**20. Trace this manually**

Given:

```text
[8, 4, 7, 3, 2, 6]
```

Choose the **first element as pivot**.

Show:

```text
pivot = ?

smaller = ?
bigger = ?
```

Then recursively do the same thing to the smaller and bigger arrays.

Don't code it.

---

**21. Another one**

```text
[10, 5, 2, 3, 8]
```

Choose the first element as pivot.

Show every step until sorted.

---

## Level 3 — Code

**22. Implement quicksort**

Write:

```javascript
function quickSort(arr) {

}
```

It should turn:

```javascript
[10, 5, 2, 3, 8]
```

into:

```text
[2, 3, 5, 8, 10]
```

Requirements:

- Use recursion
    
- Choose the first element as pivot
    
- Don't use `.sort()`
    

---

**23. Find the base case**

For your quicksort implementation:

```javascript
function quickSort(arr) {

}
```

What should happen if:

```javascript
arr = []
```

or:

```javascript
arr = [5]
```

Why?

---

## Level 4 — Quicksort understanding

**24. Good or bad pivot?**

Given:

```text
[1, 2, 3, 4, 5, 6, 7]
```

If you always choose the first element as the pivot, is that a good or bad situation for quicksort?

Explain why.

---

**25. Compare**

Why can quicksort be faster than selection sort?

Your answer should include:

```text
Selection sort → ?
Quicksort → ?
```

You don't need to calculate anything.

---

# Chapter 5 — Hash Tables

This is probably the most important chapter to start getting **real-world problem-solving practice** with.

## Level 1 — Concepts

**26. What does a hash table give you?**

In simple terms, what is the main advantage of a hash table compared with searching through an ordinary array?

---

**27. Real-world examples**

Give me **3 situations** where a hash table would be useful.

For example, think about:

```text
username → ?
phone number → ?
word → ?
```

---

## Level 2 — Code

**28. Phone book**

Create a hash table using a JavaScript object:

```javascript
const phoneBook = {};
```

Store:

```text
Alice → 9876543210
Bob → 9123456780
Charlie → 9988776655
```

Then retrieve Bob's number.

---

**29. Count numbers**

Given:

```javascript
[1, 2, 2, 3, 3, 3, 4]
```

Create a hash table that counts how many times each number occurs.

Expected:

```javascript
{
    1: 1,
    2: 2,
    3: 3,
    4: 1
}
```

This is an **excellent hash-table exercise**.

---

**30. Count characters**

Given:

```javascript
"banana"
```

Create a hash table:

```text
b → 1
a → 3
n → 2
```

Write a function:

```javascript
function countCharacters(str) {

}
```

---

# 🔥 Mixed Problems

These are the ones I'd **definitely do** because they make you decide which concept to use.

### 31. Which algorithm?

You have:

```javascript
[4, 8, 1, 9, 2, 5]
```

You need to find the smallest number.

Which approach would you use?

- Selection sort
    
- Recursion
    
- Quicksort
    
- Hash table
    
- Simple loop
    

**Why?**

---

### 32. Remove duplicates

Given:

```javascript
[1, 2, 3, 2, 4, 3, 5, 1]
```

Return:

```text
[1, 2, 3, 4, 5]
```

Try solving it using a **hash table**.

---

### 33. Two Sum ⭐

Given:

```javascript
[2, 7, 11, 15]
```

and:

```text
target = 9
```

Find the two numbers that add up to `9`.

Expected:

```text
2 + 7 = 9
```

Try solving it with a **hash table**.

This is one of the first problems where you'll see why hash tables are so useful.

---

### 34. Recursive palindrome

Write:

```javascript
function isPalindrome(str) {

}
```

For:

```text
"racecar"
```

return:

```text
true
```

For:

```text
"hello"
```

return:

```text
false
```

**Challenge:** use recursion.

---

### 35. Sort without `.sort()`

Given:

```javascript
[9, 4, 7, 2, 8, 1]
```

Sort it without:

```javascript
.sort()
```

Try it **two different ways**:

1. Selection sort
    
2. Quicksort
    

Then explain which one you think is better and why.

---

# 🎯 Don't try to do all 35

Since this is your **first time learning DSA**, I'd actually give you a smaller first mission.

Do these **10 first**:

|#|Topic|Difficulty|
|---|---|---|
|**6**|Trace selection sort|🟢|
|**7**|Find smallest|🟢|
|**8**|Implement selection sort|🟢🟡|
|**13**|Trace recursion|🟢|
|**14**|Find recursion bug|🟢|
|**15**|Recursive sum|🟡|
|**20**|Trace quicksort|🟡|
|**22**|Implement quicksort|🟡|
|**29**|Count numbers with hash table|🟡|
|**33**|Two Sum|🟡|

### And here's how I want you to approach them:

**Don't immediately ask me for the answer.**

Try it yourself and send me your attempt, even if your code is completely broken.

For example:

> "I tried #15 and this is what I got..."

I'll go through **your thinking**, point out exactly where you're going wrong, and let you fix it rather than just dumping the solution on you.

That's going to teach you DSA **much faster** than reading solutions.

Also, **don't worry about LeetCode yet**. These exercises are the bridge between _"I understand what selection sort is"_ and _"I can actually solve a problem using selection sort."_ That's the skill you want to build now.