# RTL to Layout (Physical Design)

## What is it?

Physical design turns the logical "netlist" (a text file of gates) into actual geometric shapes (polygons) that will be printed on silicon.

## Key Steps

1.  **Floorplanning**:
    - Determining the aspect ratio (H/W) of the core.
    - Placing "Macros" (large blocks like RAM or PLLs) around the edges.
    - Creating power grids (VDD/VSS rails).

2.  **Placement**:
    - **Global Placement**: Roughly place standard cells to minimize wire length.
    - **Detailed Placement**: Snap cells into valid rows and ensure no overlaps.

3.  **Clock Tree Synthesis (CTS)**:
    - The most critical step. Delivers the clock signal to every Flip-Flop at the exact same time (minimizing **Skew**).
    - Uses buffers/inverters to balance the load.

4.  **Routing**:
    - **Global Routing**: Plan the general path for wires.
    - **Detailed Routing**: Draw the actual metal lines, connecting pins while avoiding shorts (DRC errors).
