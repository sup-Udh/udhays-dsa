
# ==Linear/simple search== 

* Goes throu every element and then compares the logic and then sorts them time consming process and has a lot of setps involved
* Time consuming number of items = amount of times taken to sort
# ==Binary Search==
* Finds the middle element and then eliminates the other options in front of back of of the middle option and keeps finding the right items 
* faster and finds the element *example: finding a word in the dictionary*

# ==selection sort==

### What is Selection Sort?

Imagine you have a messy list of numbers:

```
[5, 3, 8, 1, 2]
```

Selection sort works like this:

> **Find the smallest number → put it at the beginning → repeat.**

That's literally the main idea.

### Step-by-step

**Starting list:**

```
[5, 3, 8, 1, 2]
```

**1. Find the smallest number**

The smallest is `1`.

Swap it with the first number (`5`):

```
[1, 3, 8, 5, 2]
 ↑
sorted
```

Now `1` is in the correct position.

---

**2. Ignore the 1 and find the smallest among the remaining numbers**

```
[1, 3, 8, 5, 2]
    ↑────────────
```

Remaining:

```
[3, 8, 5, 2]
```

Smallest = `2`.

Swap `2` with `3`:

```
[1, 2, 8, 5, 3]
    ↑
 sorted
```

---

**3. Repeat**

Remaining:

```
[8, 5, 3]
```

Smallest = `3`.

```
[1, 2, 3, 5, 8]
       ↑
```

---

**4. Repeat again**

Remaining:

```
[5, 8]
```

Smallest = `5`.

Already in the right place:

```
[1, 2, 3, 5, 8]
          ↑
```

Done!

```
[1, 2, 3, 5, 8]
```




# Quicksort — Simple Explanation

Suppose we have:
Example

```
[10, 5, 2, 3, 8]
```

We want:

```
[2, 3, 5, 8, 10]
```

### Step 1: Pick a pivot

Pick any element as the **pivot**.
(later ill add notes on how to pick a good pivot )

Let's pick:

```
pivot = 5
```

Now divide the remaining elements into two groups:

- numbers **smaller than 5**
- numbers **bigger than 5**

```
Smaller       Pivot       Bigger

[2, 3]          5          [10, 8]
```

Notice something important:

**5 is now in its correct final position.**

Everything on the left is smaller than 5, and everything on the right is bigger.

Given two algorithms with the same big O running time, one can be consistently faster than the other. That’s why quicksort is faster than merge sort.