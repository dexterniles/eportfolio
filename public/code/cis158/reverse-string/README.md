# Reverse a String with a Stack

The same linked-list stack as the [integer version](../reverse-integers), holding characters this time.

## Sample run
Reversing two strings:

```text
$ make
$ ./main
Enter a string to see it in reverse: hello world
Reversed: dlrow olleh
Enter another? (y/n): y
Enter a string to see it in reverse: CIS158 rocks
Reversed: skcor 851SIC
Enter another? (y/n): n
```

## How it works
- **Same stack, new type.** The only change to the stack is `typedef char data;`, so `push`, `pop`, and the rest work on characters without being rewritten.
- **Reading a whole line.** `fgets` reads input with spaces included, and `strcspn` finds and removes the trailing newline.
- **Reversal.** Each character is pushed, then popped back off with `putchar` until the stack is empty.
- **Repeat loop.** A `do`/`while` loop starts each round with a fresh stack and keeps going while the answer starts with `y`.
