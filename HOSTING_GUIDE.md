# 🚀 How to Host Your Website on Firebase (Recommended)

Since your project uses Firebase Authentication and Database, **Firebase Hosting** is the perfect home for it. It is free, fast, and secure (`https`).

---

## **Step 1: Install Firebase Tools**

Open your terminal (Command Prompt) and run:

```sh
npm install -g firebase-tools
```

## **Step 2: Login to Firebase**

Run this command to connect your computer to your Google Account:

```sh
firebase login
```

- A browser window will open. Login with the **SAME Gmail** you used to create your database.

## **Step 3: Initialize Hosting**

Run this command inside your project folder:

```sh
firebase init hosting
```

**Answer the questions like this:**

1.  **"Are you ready to proceed?"** -> Type `y` and Enter.
2.  **"Please select an option"** -> Select **"Use an existing project"**.
3.  **"Select a default Firebase project"** -> Choose your **SSCode/VLSI** project from the list.
4.  **"What do you want to use as your public directory?"** -> Type `.` (just a dot!) and Enter.
    - _Why? Because your index.html is in the main folder, not a subfolder._
5.  **"Configure as a single-page app?"** -> Type `n` (No).
6.  **"Set up automatic builds and deploys with GitHub?"** -> Type `n` (No) for now.
7.  **"File index.html already exists. Overwrite?"** -> **NO!** Type `n`. (Crucial!)

## **Step 4: Deploy Live! 🌍**

Run the magic command:

```sh
firebase deploy --only hosting
```

---

## **🎉 Success!**

The terminal will show a **Hosting URL** (e.g., `https://vlsi-tool-app.web.app`).
Click it, and your website is now **LIVE on the internet**! You can share this link with anyone.

---

### **Alternative: Vercel (If you love GitHub)**

If you prefer Vercel:

1.  Push your code to GitHub.
2.  Go to Vercel.com -> "Add New Project".
3.  Select your Repository.
4.  Click "Deploy".

- _Note: You might need to add your Vercel URL to "Authorized Domains" in Firebase Authentication settings._
