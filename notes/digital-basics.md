# Digital Design Basics

## Introduction

Digital design is the foundation of modern electronics. Unlike analog circuits that process continuous signals, digital circuits operate on discrete logic levels: **0 (Low)** and **1 (High)**.

## Boolean Algebra

Boolean algebra provides the mathematical framework for digital logic.

- **AND Operation**: $Y = A \cdot B$ (True only if both inputs are True)
- **OR Operation**: $Y = A + B$ (True if at least one input is True)
- **NOT Operation**: $Y = A'$ (Inverts the input)

## Logic Gates

1.  **NAND Gate**: Universal gate. Output is 0 only if all inputs are 1.
2.  **NOR Gate**: Universal gate. Output is 1 only if all inputs are 0.
3.  **XOR Gate**: Useful for adders and parity checks. Output is 1 if inputs are different.

## Combinational vs Sequential

- **Combinational**: Output depends only on current inputs (e.g., Multiplexer, Decoder).
- **Sequential**: Output depends on current inputs AND past history (e.g., Flip-Flops, Counters).
