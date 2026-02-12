---
name: Cute UI Skill
description: Transforms UI into a playful, "Q-version" (chibi) aesthetic with rounded shapes and pastel colors.
---

# Cute UI Skill

This skill guides the agent to redesign the frontend with a "Cute / Q-Version" aesthetic.

## Design Philosophy "Soft & Bouncy"
1.  **Typography**: Use rounded, friendly fonts (e.g., 'Fredoka', 'Quicksand', 'Nunito').
2.  **Color Palette**: Pastel & Warm.
    -   Background: Cream / Off-white (#FFF9F5).
    -   Primary: Pastel Pink (#FFB7B2), Peach (#FFDAC1).
    -   Secondary: Mint (#E2F0CB), Sky (#B5EAD7).
    -   Accent: Lavender (#C7CEEA).
3.  **Shapes**:
    -   **Super Rounded**: `rounded-2xl` or `rounded-3xl` for cards.
    -   **Pill Shapes**: `rounded-full` for buttons and tags.
4.  **Visual Style**:
    -   **Chunky Borders**: 2px-3px solid pastel borders often look cute.
    -   **Soft Shadows**: Large, diffuse colored shadows (glows) rather than harsh black shadows.
5.  **Micro-Interactions**:
    -   **Bounce**: Hover effects should slightly scale up (`scale-105`) or rotate (`rotate-2`) with a springy transition.

## Capabilities
- **Cute-ify**: Transform serious/corporate components into playful versions.
- **Emoji First**: Use extensive emojis as icons.

## Usage
1.  Update `index.html` to import 'Fredoka' font.
2.  Update `index.css` with pastel variables and "bouncy" utility classes.
3.  Redesign `Navbar` to be a floating "cloud" or pill.
4.  Redesign Cards to look like stickers or soft tiles.
