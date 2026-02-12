---
name: Automated Testing Skill
description: A skill to run automated API tests for the Pet Grooming System.
---

# Automated Testing Skill

This skill allows the agent to run automated integration tests against the running backend and frontend.

## Capabilities
- Run full API scenario tests (Customer -> Pet -> Appointment -> Coupon -> Notification)
- Verify backend health

## Usage
Run the python script located in `scripts/test_api_scenarios.py`.

```bash
python .agent/skills/automated_testing/scripts/test_api_scenarios.py
```

## Prerequisites
- Backend must be running on port 8081.
- Python `requests` library must be installed (`pip install requests`).
