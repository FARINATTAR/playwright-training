# Software Testing Basics

## What is Software Testing?
Software testing is the process of checking an application to make sure it works the way the user expects and does not have bugs or errors.

Why do we test?
- To find bugs before real users see them
- To make sure all features work properly
- To improve the quality and reliability of the software

## Manual Testing vs Automation Testing

### Manual Testing
In manual testing, a tester tests the application by hand, just like a normal user. We open the app, click buttons, fill forms, and check if the actual result matches the expected result.

When do we use manual testing?
- When a feature is new or still changing
- For exploratory testing (checking things without a fixed script)
- For checking UI look and feel (layout, colors, alignment)

### Automation Testing
In automation testing, we write code/scripts (using tools like Playwright, Selenium, etc.) to run tests automatically without clicking everything manually every time.

When do we use automation testing?
- For regression testing (running the same checks again after code changes)
- For repetitive tasks like login, form submissions, or testing with multiple data sets
- When we want fast feedback in CI/CD pipelines

## Summary
- Manual testing is best for understanding the app, finding UI/UX issues, and testing new features.
- Automation testing is best for saving time on repeated tests and catching regressions quickly.
