# Dev-Detective: GitHub Search Client

A professional-grade GitHub search application built as part of the "Sprint 3: The API Hunter" deliverable for Prodesk IT.

## About the Developer
Hi, I am **Naushad Ahmad**, a BCA student. Developing this project allowed me to bridge the gap between static front-end interfaces and dynamic, asynchronous server-side data communication.

## Core Features
- **Asynchronous Search:** Uses the native `fetch()` API to retrieve GitHub user data in real-time.
- **Battle Mode:** Compares two GitHub profiles side-by-side by calculating the "Total Stars" across their public repositories using `Promise.all` and array `reduce()` methods.
- **Dynamic Dark Mode:** A sleek, Dracula-themed interface with user preference persistence using `localStorage`.
- **Responsive Design:** A mobile-first, clean UI that adapts to any screen size.

## Technical Implementation
- **JavaScript (ES6+):** Utilized `async/await` patterns for clean asynchronous code.
- **DOM Manipulation:** Dynamically injects user data, repository lists, and error states into the browser.
- **Error Handling:** Robust handling for 404 "User Not Found" states and API rate limit scenarios.

## Challenges Overcome
- **API Rate Limiting:** Learned to handle the 60 requests/hour limit by understanding GitHub API status codes.
- **State Management:** Fixed UI flickering issues by ensuring the profile card stays hidden until data is successfully fetched.

## Roadmap
- **Sprint 1-2:** Architecture & Synchronous Logic (Completed).
- **Sprint 3-4:** Asynchronous Data & API Integration (Completed).