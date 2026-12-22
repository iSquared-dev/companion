# i² Companion release flow

## Branching

- Build features on short-lived feature branches.
- Open pull requests into `main`.
- Require the `Companion Checks` workflow to pass before merging.
- Protect `main` so direct pushes are blocked and PR checks are required.

## Data

- Local dummy data is the starting point.
- This prototype does not use hosted secrets. If a hosted backend is added later, keep credentials out of git.
