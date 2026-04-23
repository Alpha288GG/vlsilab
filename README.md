# SSCode VLSI Lab - Setup Guide

## Folder Structure

```
/EDA TOOL Website
  ├── index.html        # Homepage
  ├── learn.html        # Learning Hub (Topic List)
  ├── topic.html        # Dynamic Topic Detail Page
  ├── playground.html   # Verilog Code Editor
  ├── ai.html           # AI Tutor Chat Interface
  ├── style.css         # Main Design System
  ├── app.js            # Main Logic (Router, Mock Sim, AI Fetch)
  ├── firebase.js       # Firebase Configuration
  └── README.md         # This file
```

## Setup Instructions

1. **Local Run**:
   - You can simply open `index.html` in your browser to view the site.
   - For proper functionality (ES Modules in firebase.js and clean URLs), it is recommended to use a local server.
   - Using VS Code? Install "Live Server" extension and click "Go Live".

2. **Gemini AI API Key**:
   - Open `app.js`.
   - Search for `YOUR_GEMINI_API_KEY`.
   - Replace it with your actual Google Gemini API Key.
   - You can get a key here: https://aistudio.google.com/app/apikey

3. **Firebase Configuration**:
   - Open `firebase.js`.
   - Replace the `firebaseConfig` object with your project details from the Firebase Console.
   - Ensure "Google Sign-in" is enabled in Firebase Authentication settings.

## Features

- **Responsive Design**: Works on Mobile and Desktop.
- **Mock Verilog Simulator**: The playground mocks compilation for "Hello World" examples without needing a backend server immediately.
- **Dynamic Content**: Topic pages are generated dynamically from the data in `app.js`.

## Future Upgrades (Phase 2)

To make the Verilog simulator real, you have two options:

1. **Server-Side**: Install **Icarus Verilog** on a backend server (Node.js/Python) and send code to it for execution.
2. **Client-Side (WASM)**: Use **Verilator** compiled to WebAssembly (WASM) to run Verilog simulation directly in the browser (fast and free hosting friendly).
