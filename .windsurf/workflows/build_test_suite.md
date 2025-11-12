---
description: Build Comprehensive Test Suite
auto_execution_mode: 1
---

## Objective
Build a rigorous, comprehensive test suite for all features and their associated functions. Ensure that the tests can run continously without external input. this means writing scripts that auto-terminate when they are completed to automate clean up to preserve computer resources. This includes writing scripts that will run to their end without the developer having to sit there and run commands manually. everything should run on its own. 

## Requirements
- Write only honest, meaningful tests that verify actual functionality (no mock tests or placeholder assertions)
- Include unit tests for all functions and edge cases
- Include Playwright end-to-end tests for all user-facing features and interactions
- Test every user-accessible feature and workflow
- Add comprehensive, descriptive logging for all errors and state transitions
- Do not use shortcuts, hacks, or tests that artificially inflate pass rates

## Success Criteria
If all tests pass with 100% coverage, the entire application is production-ready and all features work correctly from both technical and user perspectives.do not include tests that pass if the function fails. test passage only ever means full functionality.