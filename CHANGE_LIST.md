# Change list (batch in progress)

The owner is collecting changes here. **Nothing is built until the owner says "go".**
Then: build everything, run the tests (syntax, load check, fairness sim), push to `main` once, and report item by item.

## Items

1. **Pause menu: add a "MAIN MENU" button.** Takes you back to the main menu from the pause screen. Works in every mode.
   - Today the pause screen has no buttons; tapping anywhere resumes. The new button must not also trigger a resume.
   - OPEN QUESTION: if you quit mid-run, should that run's score count toward your best?
