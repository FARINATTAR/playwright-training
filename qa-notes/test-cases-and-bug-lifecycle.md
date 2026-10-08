# Testing Types, Bug Lifecycle, and Test Case Writing

## Common Types of Testing

### Functional Testing
Checking what the system does against the requirements:
- **Unit Testing** - Testing individual functions or small pieces of code.
- **Integration Testing** - Testing how different modules work together.
- **System Testing** - Testing the complete application end-to-end.
- **Smoke Testing** - Quick check on a new build to make sure basic features work.
- **Sanity Testing** - Quick check after a bug fix or small change to confirm that specific area works.
- **Regression Testing** - Re-testing existing features to make sure new changes did not break anything.

### Non-Functional Testing
Checking how well the system works (performance, load, security, usability).

---

## Bug / Defect Lifecycle
When a tester finds a bug, it goes through these common stages:
1. **New** - Tester logs the bug with steps, expected vs actual result, and screenshot/video.
2. **Assigned** - Team lead/manager assigns it to a developer.
3. **Open / In Progress** - Developer starts working on the fix.
4. **Fixed** - Developer fixes the issue and sends it back for testing.
5. **Retest** - Tester checks the fix in the new build.
6. **Closed** - If it works properly, tester closes the bug. (If it still fails, tester changes status to **Reopened**.)

### Severity vs Priority
- **Severity** - How badly the bug affects the application (Critical, High, Medium, Low).
- **Priority** - How urgently the bug needs to be fixed (P1/High, P2/Medium, P3/Low).

---

## How to Write a Manual Test Case
A good manual test case usually includes:
- **Test Case ID** (e.g., `TC_01`)
- **Module / Feature** (e.g., `Leave Module - Apply Leave`)
- **Test Title / Summary**
- **Preconditions** (e.g., User is logged in)
- **Test Steps** (Step 1, Step 2, Step 3...)
- **Test Data** (Inputs used)
- **Expected Result** (What should happen)
- **Actual Result** (What actually happened)
- **Status** (Pass / Fail)
