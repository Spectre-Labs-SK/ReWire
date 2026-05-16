# Night Build Protocol

These rules apply when the user explicitly starts or labels a session as Night
Build.

## Required Behavior

- Start and work on a new branch before implementation.
- Never push to git.
- Log meaningful work to Notion.
- Keep working until the prompt is done or a stop condition occurs.
- If a prompt is completed in under 15 minutes, accept the plan and continue
  into coding when the requested work implies implementation.

## Stop Conditions

End the session when any of these occurs:

- Hung or inactive for more than ten minutes.
- Screensaver turns on.
- Battery reaches 10 percent.
- The user explicitly ends or pauses the session.

## Permission Reality

The user requested dangerous permission skipping for Night Build, but Codex must
still obey the local sandbox and approval model. Request escalation when the
environment requires it.
