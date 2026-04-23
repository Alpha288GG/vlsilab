# 🐙 GitHub Setup Guide for SSCode VLSI Lab

Since you are storing your learning notes on GitHub, here is the easiest way to set it up (No coding required, just Drag & Drop).

## Step 1: Create the Repository

1.  Log in to [GitHub.com](https://github.com).
2.  Click the **+** (plus icon) in the top-right corner -> **New repository**.
3.  **Repository name**: Type `vlsi-notes`.
4.  **Public/Private**: Select **Public** (so your website can read the notes).
5.  Scroll down and click **Create repository**.

## Step 2: Upload Your Notes

1.  On your new repository page, look for the link that says: **"uploading an existing file"**. Click it.
2.  Open your computer's File Explorer.
3.  Navigate to your project folder: `Documents > EDA TOOL Website > notes`.
4.  **Select all 8 files** inside that `notes` folder.
5.  **Drag and drop** them onto the GitHub website.
6.  Wait for the green progress bars.
7.  Click the green button **Commit changes**.

## Step 3: Get the "Raw" Link

Now your files are online! We need the "Raw" link so the website can read the text without the HTML page.

1.  In your GitHub repo, click on **`digital-basics.md`**.
2.  Look for a button named **Raw** (usually top right of the file content).
3.  Click it. The URL in your browser should look like this:
    `https://raw.githubusercontent.com/YourUsername/vlsi-notes/main/digital-basics.md`
4.  **Copy this URL** up to the last slash.
    - **COPY THIS PART**: `https://raw.githubusercontent.com/YourUsername/vlsi-notes/main/`
    - (Do not include the filename `digital-basics.md`)

## Step 4: Connect to Website

1.  Open VS Code (or your editor).
2.  Open **`app.js`**.
3.  Find line **~42** (Look for `const GITHUB_BASE_URL`).
4.  Paste your URL inside the quotes.
    ```javascript
    const GITHUB_BASE_URL =
      "https://raw.githubusercontent.com/SwapnilShinde/vlsi-notes/main/";
    ```
5.  Save the file.

---

**Done!** Now your website pulls content directly from GitHub. To add a new topic, just upload a new markdown file to GitHub!
