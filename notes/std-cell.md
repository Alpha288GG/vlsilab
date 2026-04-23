# Standard Cell Design

## What is a Standard Cell?

A Standard Cell is a pre-designed logic block (AND, OR, DFF, MUX) that adheres to a strict "template" so it can be automatically placed by software.

## Library Architecture

- **Fixed Height**: All cells in a library (e.g., "7-Track Library") must have the exact same height so they can fit into power rows.
- **Variable Width**: Complex cells (like Flip-Flops) are wider than simple cells (like Inverters).
- **Grids**: All pins must align to the manufacturing grid (FinFET grid).

## Views

1.  **Layout (GDS)**: The physical polygons (Metals, Poly, Diffusion).
2.  **Schematic**: Transistor-level connectivity.
3.  **Abstract (LEF)**: Simplified view showing only Pin locations and Size (blocked areas). Used for P&R.
4.  **Timing (LIB)**: Text file defining Delay, Power, and Setup/Hold times under different PVT corners (Process, Voltage, Temperature).
