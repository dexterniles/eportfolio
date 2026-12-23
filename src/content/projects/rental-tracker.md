---
title: AV Gear Rental Tracker
kind: Software
summary: A command-line inventory program in C that tracks AV gear, who has it, and what is in maintenance.
order: 3
cover: ./images/rental-tracker.png
facts:
  - { label: Tools, value: "C, gcc, make, Linux" }
  - { label: Structure, value: "3 modules and a Makefile" }
  - { label: Context, value: "Final project, Intro to Procedural Programming" }
coverAlt: Terminal window showing the rental tracker's inventory table with seven pieces of AV gear and their status
code:
  dir: /code/cis158/rental-tracker
  files: [main.c, inventory.h, inventory.c, fileio.h, fileio.c, Makefile, inventory.txt, README.txt]
---

## What it does
View, search, add, check out, and return gear, or flag it for maintenance. The inventory is saved to a text file between runs.

## Design decisions
- **Safe input.** Everything is read with `fgets` and `strtol`, so long or malformed input can't overrun a buffer.
- **Status rules.** A checked-out item must be returned before it can go to maintenance, and gear in maintenance can't be rented.
- **Protected file format.** Fields are separated by `|`, and names containing `|` are rejected, so user input can't corrupt the file.
- **Clean build.** Compiles without warnings under `-std=c99 -Wall -Wextra -pedantic`.

<details>
<summary>See a sample run</summary>

```text
Choose an option (1-7): 2
Enter item ID to check out: 4
Renter name: Maya
Checked out item 4 to Maya.

Choose an option (1-7): 6
Enter item ID to toggle maintenance: 2
Could not change item 2 — not found, or currently checked out.
```

</details>
