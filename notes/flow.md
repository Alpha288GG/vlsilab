# VLSI Design Flow (RTL to GDSII)

## Overview

The VLSI Design Flow is the step-by-step process of converting a logic idea into a physical chip. It is often visualized using the **Y-Chart**.

## 1. Front-End (Logical Design)

- **Specification**: Define the chip's purpose, speed, power, and area constraints.
- **RTL Design**: Write the logic in **Verilog** or **VHDL**.
- **Verification**: Simulate the code using testbenches to ensure it works correctly (no bugs).
- **Synthesis**: Convert the human-readable RTL code into a "Netlist" of logic gates (AND, OR, DFF).

## 2. Back-End (Physical Design)

- **Floorplanning**: Decide the chip size and place I/O pads.
- **Placement**: Place the synthesized logic gates in legal locations.
- **CTS (Clock Tree Synthesis)**: Build the clock distribution network.
- **Routing**: Connect the gates using metal wires.
- **Sign-off**: Verify Timing (STA) and Physical Rules (DRC).
- **GDSII**: The final "blueprint" file sent to the factory (TSMC/Intel).
