
# Test NextStep Locally

## About NextStep

NextStep was developed as part of my bachelor's project, based on my internship at Knowit and my collaboration with HackYourFuture (HYF).

The goal is to explore how a digital solution can help HYF trainees and graduates prepare for their first job in tech in Denmark.

The application provides a personal workspace with a career roadmap that helps users stay organized, track their progress, and see what they have completed. Users can access guidance and complete tasks at their own pace.

NextStep is an MVP (Minimum Viable Product) focused on testing the concept and its core features. The content in the roadmap steps and tasks is currently placeholder content and needs further research and improvement.

**This test focuses on whether the application works as expected, not on evaluating the roadmap content or visual design.**

## How to Start the Application

You need to have Docker installed and running on your computer.

1. Open `.env.example` in the project folder and follow the instructions in the file. You should end up with your own `.env` file next to `docker-compose.yml`.

2. Open a terminal in the project folder and run:

   ```bash
   docker compose up --build
   ```

3. Once the application is running, open [http://localhost:5173](http://localhost:5173) in your browser.

## Test the Application

The concept has already received feedback from other companies.

Please follow the steps below and check whether the features work as described. The tasks are intentionally short because the application is designed to be simple and easy to use.

Feedback and suggestions are still very welcome!

### 1. Create an Account and Log In

Create an account using fictional test information, then log in with your new account.

You should be taken to the dashboard.

### 2. Update Your Profile

Open **Profile**, change something such as your nickname, and save your changes.

Refresh the page and check that your updated nickname is still displayed.

### 3. Enable Two-Factor Authentication (Optional)

If you have an authenticator app, go to **Profile** and start the two-factor authentication setup.

Scan the QR code and enter the one-time code to confirm.

Check that your profile shows that two-factor authentication is enabled.

Skip this step if you don't have an authenticator app.

### 4. Save Your Roadmap Progress

Open **Roadmap → Details**, select **Step 3**, and check off a few tasks.

Log out and then log back in. If you enabled two-factor authentication, enter a new one-time code when prompted.

Return to Step 3 and check that your completed tasks are still checked.

If something goes wrong or is unclear, please note which step you were on, what you expected to happen, and what actually happened.

## How to Stop the Application

Press `Ctrl+C` in the terminal, then run:

```bash
docker compose down
```
