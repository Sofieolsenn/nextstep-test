-- NextStep - test data (seed)
-- Fills the tables from schema.sql with example data for development and testing.
--
-- Run schema.sql first, so the tables exist.
-- The data must be inserted in this order, because a foreign key
-- can only point to a row that already exists:
-- first the parent tables (users and steps), then tasks, and last user_task_progress.
--
-- The IDs are written explicitly, so the foreign keys always point to the right rows.
-- The passwords of users 1 to 3 are not real hashes, so they cannot log in.
-- User 4 is a test user that can log in, for testing the platform locally:
--   email: test@example.com
--   password: testpassword123
-- It is only test data. Never use this password anywhere else.


-- users
INSERT INTO users (user_pk, user_fullname, user_nickname, user_email, user_password)
VALUES
    (1, 'Amina Hassan', 'Amina', 'amina@example.com', 'hashed_password'),
    (2, 'Jonas Berg', NULL, 'jonas@example.com', 'hashed_password'),
    (3, 'Mariam Al-Sayed', 'Mimi', 'mariam@example.com', 'hashed_password'),
    (4, 'Test User', 'Test', 'test@example.com', 'scrypt:32768:8:1$VbAvtGLPuGwxyOth$23e6119eae45a98403b7e6eb83ce5aa1cb4e2c2582431daaa588c46ac527f34966fc7531c3ced773890d21f277331199d460d83cd777f1823003b75221a83f6a');


-- steps (8 steps with dummy text)
INSERT INTO steps (step_pk, step_number, step_title, step_description)
VALUES
    (1, 1, 'Personal info', 'Get clear on who you are, what you can do and what kind of job you are looking for.'),
    (2, 2, 'CV', 'Make your experience easy to understand in a CV that fits on one or two pages.'),
    (3, 3, 'LinkedIn profile', 'Set up a profile that shows your skills and projects, so companies can find you.'),
    (4, 4, 'Job application', 'Find the right jobs and write applications that show why you fit the role.'),
    (5, 5, 'Danish work culture', 'Learn how people work together in Danish workplaces, so you know what to expect.'),
    (6, 6, 'Job interview', 'Prepare your story and your questions, so you feel ready when you meet the company.'),
    (7, 7, 'Portfolio and GitHub', 'Show your code and projects in a way that is easy for others to look through.'),
    (8, 8, 'Networking', 'Meet people in tech, learn from them and let them know you are looking for a job.');


-- tasks (5 tasks per step, task_step_fk points to steps.step_pk)
INSERT INTO tasks (task_pk, task_step_fk, task_number, task_title, task_description)
VALUES
    -- Step 1: Personal info
    (1, 1, 1, 'Write a short introduction', 'Guidance text for the task.'),
    (2, 1, 2, 'List your technical skills', 'Guidance text for the task.'),
    (3, 1, 3, 'List your soft skills', 'Guidance text for the task.'),
    (4, 1, 4, 'Describe the job you are aiming for', 'Guidance text for the task.'),
    (5, 1, 5, 'Choose your preferred work location', 'Guidance text for the task.'),
    -- Step 2: CV
    (6, 2, 1, 'About you', 'Guidance text for the task.'),
    (7, 2, 2, 'Relevant experience', 'Guidance text for the task.'),
    (8, 2, 3, 'A clear first impression', 'Guidance text for the task.'),
    (9, 2, 4, 'Projects and education', 'Guidance text for the task.'),
    (10, 2, 5, 'Review your CV', 'Guidance text for the task.'),
    -- Step 3: LinkedIn profile
    (11, 3, 1, 'Profile photo', 'Guidance text for the task.'),
    (12, 3, 2, 'Headline', 'Guidance text for the task.'),
    (13, 3, 3, 'About section', 'Guidance text for the task.'),
    (14, 3, 4, 'Add your projects', 'Guidance text for the task.'),
    (15, 3, 5, 'Connect with people in tech', 'Guidance text for the task.'),
    -- Step 4: Job application
    (16, 4, 1, 'Find relevant job posts', 'Guidance text for the task.'),
    (17, 4, 2, 'Understand the job description', 'Guidance text for the task.'),
    (18, 4, 3, 'Write a cover letter', 'Guidance text for the task.'),
    (19, 4, 4, 'Adapt your CV to the job', 'Guidance text for the task.'),
    (20, 4, 5, 'Send and follow up', 'Guidance text for the task.'),
    -- Step 5: Danish work culture
    (21, 5, 1, 'Flat hierarchy', 'Guidance text for the task.'),
    (22, 5, 2, 'Work-life balance', 'Guidance text for the task.'),
    (23, 5, 3, 'Communication style', 'Guidance text for the task.'),
    (24, 5, 4, 'Teamwork and trust', 'Guidance text for the task.'),
    (25, 5, 5, 'Unwritten rules', 'Guidance text for the task.'),
    -- Step 6: Job interview
    (26, 6, 1, 'Prepare your story', 'Guidance text for the task.'),
    (27, 6, 2, 'Practise common questions', 'Guidance text for the task.'),
    (28, 6, 3, 'Prepare a technical task', 'Guidance text for the task.'),
    (29, 6, 4, 'Ask your own questions', 'Guidance text for the task.'),
    (30, 6, 5, 'Follow up after the interview', 'Guidance text for the task.'),
    -- Step 7: Portfolio and GitHub
    (31, 7, 1, 'Clean up your GitHub profile', 'Guidance text for the task.'),
    (32, 7, 2, 'Write good README files', 'Guidance text for the task.'),
    (33, 7, 3, 'Choose your best projects', 'Guidance text for the task.'),
    (34, 7, 4, 'Deploy a project online', 'Guidance text for the task.'),
    (35, 7, 5, 'Share your portfolio', 'Guidance text for the task.'),
    -- Step 8: Networking
    (36, 8, 1, 'Join tech communities', 'Guidance text for the task.'),
    (37, 8, 2, 'Attend a meetup', 'Guidance text for the task.'),
    (38, 8, 3, 'Reach out to a mentor', 'Guidance text for the task.'),
    (39, 8, 4, 'Ask for an informational interview', 'Guidance text for the task.'),
    (40, 8, 5, 'Keep in touch with your network', 'Guidance text for the task.');


-- user_task_progress (a row = the user has completed the task)
-- progress_completed_at is filled in automatically by the database.
INSERT INTO user_task_progress (progress_user_fk, progress_task_fk)
VALUES
    (1, 1),
    (1, 2),
    (1, 3),
    (3, 1);


-- user_task_progress_history (a row = the user completed a task and later unchecked it)
-- In the app these rows are created by the trigger. Here they are inserted directly as test data.
-- Amina's task 3 shows that a task can be unchecked and then completed again,
-- because it is both in the history and in user_task_progress above.
INSERT INTO user_task_progress_history (history_pk, history_user_fk, history_task_fk, history_completed_at, history_uncompleted_at)
VALUES
    (1, 1, 3, '2026-11-02 10:15:00', '2026-11-02 10:20:00'),
    (2, 1, 6, '2026-11-05 14:00:00', '2026-11-09 09:30:00'),
    (3, 2, 1, '2026-11-03 18:45:00', '2026-11-04 08:10:00'),
    (4, 3, 2, '2026-11-08 12:00:00', '2026-11-10 16:25:00');
