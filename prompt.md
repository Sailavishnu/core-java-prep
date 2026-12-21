Build a single-page React app (Vite + React, JavaScript) for studying Core Java and Java SE 21 for placement preparation.

Project layout:
java-site/
  frontend/      <- build everything here in this task
  backend/       <- create only an empty README.md saying "Backend will be added later"

Frontend tasks:
1. Scaffold with Vite: `npm create vite@latest frontend -- --template react`
2. Create a left sidebar listing these topic groups, each clickable:
   Basics, OOP, Strings, Exceptions, Collections, Generics, Multithreading, Java 8 (Lambda, Streams, Optional), Java SE 21 features, JDBC, Design Patterns.
3. Add a search box that filters the sidebar topics.
4. The main panel shows one topic page at a time, with these sections in this order:
   - Concept (2 to 3 plain-language lines)
   - Why it matters (one line on placement relevance)
   - Diagram (inline SVG placeholder for now)
   - Example (a complete Java program)
   - Output (what it prints, and why)
   - Syntax summary (small table of keywords and rules)
   - Common mistakes (bullet list)
   - Interview questions (3 to 5, with short answers in a collapsible <details> block)
   - Quick revision (5 lines)
5. Store all topic content in src/data/topics.js as plain objects, so content can be edited without touching components.
6. Show code blocks with a Copy button (use navigator.clipboard).
7. Add a checkbox per topic to mark it done, saved to localStorage.
8. Use plain CSS in src/App.css. No decorative formatting beyond basic readability.
9. Fill in at least the Collections and Basics topics fully. Leave the other topics with the same structure and short placeholder content.

Do not create any backend code. Run `npm run dev` at the end and confirm it starts.