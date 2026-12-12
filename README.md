
# Test NextStep Locally

<br>

## About NextStep

NextStep was developed as part of my bachelor's project, based on my internship at Knowit and my collaboration with HackYourFuture (HYF).

<br>

The goal is to explore how a digital solution can help HYF trainees and graduates prepare for their first job in tech in Denmark.

<br>

The application provides a personal workspace with a career roadmap that helps users stay organized, track their progress, and see what they have completed. Users can access guidance and complete tasks at their own pace.

<br>

NextStep is an MVP (Minimum Viable Product) focused on testing the concept and its core features. The content in the roadmap steps and tasks is currently placeholder content and needs further research and improvement.

<br>

**This test focuses on whether the application works as expected, not on evaluating the roadmap content or visual design.**

<br>

---

<br>

## How to Start the Application

You need to have Docker installed and running on your computer.

<br>

**Step 1 – Set up the environment**

Open `.env.example` in the project folder and follow the instructions in the file.

You should end up with your own `.env` file next to `docker-compose.yml`.

<br>

**Step 2 – Start the application**

Open a terminal in the project folder and run:

```bash
docker compose up --build
```

<br>

**Step 3 – Open NextStep**

Once the application is running, open [http://localhost:5173](http://localhost:5173) in your browser.

<br>

---

<br>

## Test the Application

The concept has already received feedback from other companies. Your task is to test the core features provided by the MVP.

<br>

Please follow the steps below and check whether the features work as described.

The tasks are intentionally short because the application is designed to be simple and easy to use.

<br>

Feedback and suggestions are still very welcome!

<br>

---

<br>

### 1. Create an Account and Log In

Create an account using fictional test information.

Then navigate to the login page and log in with your new account.

<br>

**Expected result:** You should be taken to the dashboard.

<br>

---

<br>

### 2. Update Your Profile

Open **Profile** and change something, such as your nickname.

Save your changes and refresh the page.

<br>

**Expected result:** Your updated nickname should still be displayed.

<br>

---

<br>

### 3. Enable Two-Factor Authentication (Optional)

If you have an authenticator app, go to **Profile** and start the two-factor authentication setup.

<br>

Scan the QR code and enter the one-time code to confirm.

<br>

**Expected result:** Your profile should show that two-factor authentication is enabled.

<br>

You can skip this step if you don't have an authenticator app.

<br>

---

<br>

### 4. Save Your Roadmap Progress

Open **Roadmap → Details** and select **Step 3**.

<br>

Check off a few tasks.

<br>

Log out and then log back in.

If you enabled two-factor authentication, enter a new one-time code when prompted.

<br>

Return to **Step 3**.

<br>

**Expected result:** Your completed tasks should still be checked.

<br>

---

<br>

### If Something Goes Wrong

If something doesn't work or feels unclear, please note:

- Which step you were on.
- What you expected to happen.
- What actually happened.

<br>

You can share this information in the feedback form.

<br>

---

<br>

## How to Stop the Application

Press `Ctrl+C` in the terminal.

<br>

Then run:

```bash
docker compose down
```

