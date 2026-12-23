# Reverse Integers with a Stack

From the data structures unit. A stack is last-in, first-out, so pushing a list of numbers and popping them all back off reverses them.

## Sample run
Reversing five integers:

```text
$ make
$ ./main
How many integers? 5
Enter 5 integers: 10 20 30 40 50
Reversed: 50 40 30 20 10
```

## How it works
- **Linked-list stack.** Each element is a node (`struct elem`) holding a value and a pointer to the node below it. The stack tracks the top node and a count.
- **Push** allocates a node with `malloc` and links it in on top; **pop** unlinks the top node, saves its value, and `free`s it.
- **Reversal.** `main` pushes every number as it reads it, then pops until `empty` returns true, which prints them in reverse.
- **Reusable type.** `typedef int data;` sets the type the stack holds; the [string version](../reverse-string) uses the same stack code with `char` instead.
