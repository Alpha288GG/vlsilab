# 🔥 Firebase Setup Guide for SSCode VLSI Lab

Since you have already created a Firebase Project, follow these 3 simple steps to connect it to your website.

## Step 1: Get Your Configuration Code

1.  Go to the [Firebase Console](https://console.firebase.google.com/).
2.  Click on your **Project**.
3.  On the **Project Overview** page, you should see 3 circular icons (iOS, Android, Web `</>`).
4.  Click the **Web (`</>`)** icon.
5.  **Register app**: Enter a nickname (e.g., "vlsi-lab") and click **Register app**.
6.  **Add Firebase SDK**: You will see a code block with `const firebaseConfig = { ... }`.
    - **COPY only the content inside `{ ... }`**, or copy the whole distinct fields.

## Step 2: Enable Google Login

1.  In the left sidebar, click **Build** -> **Authentication**.
2.  Click **Get Started**.
3.  Click the **Sign-in method** tab.
4.  Click **Google**.
5.  Toggle the **Enable** switch to ON.
6.  Select your **Project Support Email** from the dropdown.
7.  Click **Save**.

## Step 3: Enable Database (Firestore)

1.  In the left sidebar, click **Build** -> **Firestore Database**.
2.  Click **Create Database**.
3.  **Choose Security Rules**: Select **Start in Test Mode** (Quickest for development).
    - _Note: Use "Production Mode" later when you launch publicly._
4.  Click **Next**, choose a Location (e.g., `nam5` or `asia-south1`), and click **Enable**.

## Step 4: Connect to Code

1.  Open your local file: **`firebase.js`**.
2.  Look for the `firebaseConfig` section (Lines 21-29).
3.  Replace the fake values (`apiKey: "AIzaSy..."`, etc.) with the real keys you copied in Step 1.

---

**Done!** Now refresh your website.

- Click **Login** in the Navbar -> Google Popup should appear.
- Go to **Playground** -> Click **Save Code** -> It will save to your Firestore Database.
