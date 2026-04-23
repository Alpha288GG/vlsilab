# CMOS Inverter

## Overview

The CMOS (Complementary Metal-Oxide-Semiconductor) inverter is the fundamental building block of digital VLSI circuits. It consists of a **PMOS** pull-up transistor and an **NMOS** pull-down transistor.

## Circuit Structure

- **PMOS**: Source connected to VDD, Drain connected to Output, Gate connected to Input.
- **NMOS**: Source connected to GND, Drain connected to Output, Gate connected to Input.

## Operation

| Input (A) | PMOS | NMOS | Output (Y)           |
| :-------- | :--- | :--- | :------------------- |
| 0 (Low)   | ON   | OFF  | 1 (Pull up to VDD)   |
| 1 (High)  | OFF  | ON   | 0 (Pull down to GND) |

## Characteristics

1.  **High Noise Margins**: Very robust against noise.
2.  **Zero Static Power**: In steady state (0 or 1), one transistor is always OFF, so no direct current flows from VDD to GND. Power is only consumed during switching (Dynamic Power).
