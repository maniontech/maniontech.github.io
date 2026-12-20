# Nexus
## Unified dashboard and deployment workflow

**Status:** Independent prototype; active development (December 2026 onward)  
**Role:** Project owner, interface requirements, integration design, AI-assisted implementation direction, local testing  
**Stack:** Python, macOS, zsh, local web interfaces, SHA-256, filesystem operations

## Problem

As Cerberus grew, separate dashboard and terminal commands increased the effort required to navigate tools. I wanted a single entry point that brought the existing applications together without discarding their working functionality or local data.

## Objectives

- Launch the Nexus dashboard from a single memorable terminal command: `awaken`.
- Provide navigation to the existing CerbHD experience from Nexus.
- Retain prior shortcuts and avoid replacing user data.
- Make updates inspectable, reversible, and sensitive to version mismatches.

## Approach and architecture

```text
macOS Terminal / zsh
         |
      awaken
         |
    Nexus dashboard
         |
  CerbHD navigation

Update workflow:
Inspect files → Verify checksums → Dry run or back up
                                    |
                        Atomic replacement → rollback on error
```

Nexus acts as the primary dashboard entry point. The unification installer integrates shell configuration and existing application files. It checks expected source versions before making changes and validates the integrity of embedded upgrade payloads. The installer checks whether the target local services are running so that updates do not proceed while their files are in use.

A dry-run option reports the validated changes without writing them. Backups are created prior to applying updates. File replacement uses temporary files and atomic replacement; the installer attempts to restore previously changed files if a later operation fails. These mechanisms reduce, but do not eliminate, upgrade risk.

## Implementation highlights

- Single-entry shell alias with a bounded configuration block.
- Local dashboard-to-dashboard navigation and retained legacy shortcuts.
- SHA-256 integrity checks for existing and replacement files.
- Service-port availability checks before applying changes.
- Dry-run validation, backup creation, atomic file replacement, and rollback on partial failure.
- Explicit preservation of local cache and the separate Walter installation.

## My contribution

I requested the unified launch experience and identified inconsistencies with previous commands. I specified the desired navigation behavior, directed the integration through AI coding tools, and evaluated the new workflow on a local macOS installation. I also prioritized preserving existing application data and making installation changes recoverable.

## Demonstration walkthrough

For an already configured installation, reload the shell configuration and run `awaken`. Open the CerbHD view from the Nexus dashboard and check that existing navigation still works. A deployment walkthrough should demonstrate a successful dry run with no writes and show the backup and version-validation approach without changing a recruiter's machine.

## Verification approach

The integration installer source contains checksum validation, dry-run behavior, backup creation, and rollback logic. The cases below are proposed acceptance tests for a clean, isolated fixture; a new installation or failure-injection test is not represented as completed.

| Scenario | Expected behavior |
| --- | --- |
| Expected installed versions | Dry run identifies the files that would change but writes nothing. |
| Modified or missing application file | Installer stops before applying changes. |
| Running dashboard service | Installer declines to proceed until the relevant process is stopped. |
| Successful update | Shell alias redirects to the unified dashboard, with previous shortcuts retained. |
| Failure during a later file write | Installer attempts to restore earlier updated files from its backup. |
| Repeat installation of target version | Installer recognizes the existing target state instead of blindly rewriting files. |

## Current limitations and next steps

- The installer targets an existing macOS directory layout and specific application versions.
- It is not a general-purpose package manager or cross-platform deployment tool.
- Port checks cannot guarantee the absence of all concurrent file access.
- Recovery requires the backup to remain available; failure-injection tests should be added.
- Next: build isolated installer fixtures, extract configuration into a documented file, and create a sanitized demonstration package.

## Implementation reference

Reviewed project artifact: `Cerberus_Unify.py` (Nexus 2.1 integration installer). Local directory locations and embedded installation payloads are excluded from this document.
