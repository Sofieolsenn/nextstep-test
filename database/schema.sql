-- NextStep - database schema
-- Creates all tables for the MVP.
-- The tables must be created in this order, because a foreign key
-- can only point to a table that already exists.
--
-- Docker runs this file automatically the first time the database is created
-- (see docker-compose.yml). To run it again, reset the database with "docker compose down -v".


-- users: one row per trainee or graduate account
CREATE TABLE users (
    user_pk           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_fullname     VARCHAR(255) NOT NULL,
    user_nickname     VARCHAR(255) NULL,
    user_email        VARCHAR(100) NOT NULL,
    user_password     VARCHAR(255) NOT NULL,
    -- Multi-factor authentication: the secret key the authenticator app uses to make the codes.
    -- NULL until the user turns MFA on
    user_mfa_secret   VARCHAR(32) NULL,
    -- 0 = MFA is off, 1 = MFA is on. It is only set to 1 when the user has typed the first code,
    -- so the user cannot lock themselves out with an app that was never set up
    user_mfa_enabled  TINYINT(1) NOT NULL DEFAULT 0,
    PRIMARY KEY (user_pk),
    UNIQUE (user_email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- steps: the numbered categories in the roadmap (Step 1, Step 2...)
CREATE TABLE steps (
    step_pk           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    step_number       INT NOT NULL,
    step_title        VARCHAR(255) NOT NULL,
    step_description  TEXT NOT NULL,
    PRIMARY KEY (step_pk),
    UNIQUE (step_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- tasks: belongs to one step (one-to-many: one step has many tasks)
CREATE TABLE tasks (
    task_pk           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    task_step_fk      BIGINT UNSIGNED NOT NULL,
    task_number       INT NOT NULL,
    task_title        VARCHAR(255) NOT NULL,
    task_description  TEXT NOT NULL,
    PRIMARY KEY (task_pk),
    UNIQUE (task_step_fk, task_number),
    FOREIGN KEY (task_step_fk) REFERENCES steps (step_pk) ON DELETE RESTRICT
)ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- user_task_progress: junction table between users and tasks (many-to-many)
-- A row exists = the user has completed the task.
CREATE TABLE user_task_progress (
    progress_user_fk       BIGINT UNSIGNED NOT NULL,
    progress_task_fk       BIGINT UNSIGNED NOT NULL,
    progress_completed_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (progress_user_fk, progress_task_fk),
    FOREIGN KEY (progress_user_fk) REFERENCES users (user_pk) ON DELETE CASCADE,
    FOREIGN KEY (progress_task_fk) REFERENCES tasks (task_pk) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- user_task_progress_history: a log of tasks that were unchecked.
-- A row is added automatically by the trigger below, never by Flask.
-- No foreign keys, so the history is kept even if a user or task is deleted.
CREATE TABLE user_task_progress_history (
    history_pk              BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    history_user_fk         BIGINT UNSIGNED NOT NULL,
    history_task_fk         BIGINT UNSIGNED NOT NULL,
    history_completed_at    DATETIME NOT NULL,
    history_uncompleted_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (history_pk)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- Trigger: runs automatically every time a row is deleted from user_task_progress.
-- OLD is the row that was just deleted. Its values are copied into the history table.
-- Note: MariaDB does not run triggers for rows deleted by ON DELETE CASCADE.
CREATE TRIGGER save_uncompleted_task
AFTER DELETE ON user_task_progress
FOR EACH ROW
INSERT INTO user_task_progress_history (history_user_fk, history_task_fk, history_completed_at)
VALUES (OLD.progress_user_fk, OLD.progress_task_fk, OLD.progress_completed_at);
