# MOSFET Working Principles

## Structure

A MOSFET (Metal-Oxide-Semiconductor Field-Effect Transistor) acts as a voltage-controlled switch.

- **Terminals**: Gate (G), Source (S), Drain (D), Body (B).
- **Channel**: The region between Source and Drain where current flows.

## Types

1.  **NMOS**: Uses electrons as charge carriers. Turns ON when $V_{GS} > V_{TH}$.
2.  **PMOS**: Uses holes as charge carriers. Turns ON when $V_{SG} > |V_{TH}|$.

## Regions of Operation

1.  **Cutoff**: Switch is OFF. $I_{DS} \approx 0$.
2.  **Linear (Triode)**: Switch is partially ON. Current varies linearly with voltage. Acts like a resistor.
3.  **Saturation**: Switch is fully ON. Current is constant (independent of $V_{DS}$). Used for amplification and stable current sources.

## Velocity Saturation

In modern short-channel devices (like 7nm or 5nm nodes), carriers reach a maximum speed limit (saturation velocity). This limits the maximum current and performance significantly compared to older technologies.
