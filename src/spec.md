# Specification

## Summary
**Goal:** Create a separate cloned project from today’s code and deploy it under a new URL/canister while leaving the existing deployment unchanged.

**Planned changes:**
- Clone the current codebase into a second, separate project representing today’s version.
- Deploy the cloned project to a new URL/canister distinct from the existing project.
- Keep the existing project deployed at its current URL with no behavior/content changes and no overwrite.

**User-visible outcome:** There are two independent URLs: the original site remains as-is at its current URL, and a cloned copy of today’s version is accessible at a new URL, with neither redirecting to the other.
