# Change list (batch in progress)

The owner is collecting changes here. **Nothing is built until the owner says "go".**
Then: build everything, run the tests (syntax, load check, fairness sim), push to `main` once, and report item by item.

## Items

1. **Pause menu: add a "MAIN MENU" button.** Takes you back to the main menu from the pause screen. Works in every mode.
   - Today the pause screen has no buttons; tapping anywhere resumes. The new button must not also trigger a resume.
   - DECIDED (owner): quitting mid-run **does** count toward your best, in every mode. An accidental quit shouldn't lose a new high score.

2. **Spanish words in their own editable file** instead of buried in the game code, so the owner can add words themselves or ask Claude to.
   - Each word has 4 columns: English, Spanish, level (1–5), group (e.g. animals, colours; wrong answers are picked from the same group).
   - The game reads the file when it starts. Rows with mistakes (a missing column, a level that isn't 1–5) are skipped, not allowed to break the game.
   - A built-in backup copy of the list stays in the game, so it still works if the file can't load (e.g. opening `index.html` straight from your computer).
   - OPEN QUESTION: where the file lives, either a spreadsheet-style file (CSV) in the GitHub repo or a Google Sheet. Recommended: CSV on GitHub.
