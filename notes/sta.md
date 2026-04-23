# Static Timing Analysis (STA)

## Introduction

STA is a method to validate the timing performance of a design without simulating vectors. It guarantees the chip will run at the specified frequency (e.g., 2 GHz).

## Key Concepts

1.  **Setup Time ($T_{setup}$)**: The data must arrive and be stable **before** the clock edge.
    - If violated: The chip runs too slow (Frequency failure).
    - Fix: Optimize logic, increase cell size (drive strength).

2.  **Hold Time ($T_{hold}$)**: The data must remain stable **after** the clock edge.
    - If violated: The data is overwritten (Functional failure). This is fatal!
    - Fix: Add delay buffers.

3.  **Critical Path**: The longest path between two registers. This path determines the maximum operating frequency of the chip.
    - $T_{min\_period} = T_{clk-q} + T_{comb\_max} + T_{setup} - T_{skew}$
