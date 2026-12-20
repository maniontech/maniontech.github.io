# Walter
## Automated market research and paper-trading simulation

**Status:** Independent experimental prototype; active development (December 2026 onward)  
**Role:** Project owner, research requirements, simulation design, AI-assisted implementation direction, local operation and evaluation  
**Stack:** Python, SQLite, JSON, public market quotes, locally hosted HTML reporting, macOS

## Problem

I wanted a reproducible way to observe market behavior, evaluate competing rule-based hypotheses, and understand how trade selection and modeled execution costs change simulation results. Manual observation alone made it difficult to capture consistent decisions, comparable metrics, and reasons for rejecting setups.

## Objectives

- Capture and inspect public market quote information.
- Evaluate rule-based market signals using completed historical intervals, avoiding future-data leakage.
- Simulate entries and exits without placing live orders in the documented paper-only module.
- Estimate costs and record rejected signals, simulated outcomes, and decision rationale.
- Compare historical observations with forward observations without conflating research samples and portfolio trades.

## Approach and architecture

```text
Public reference quotes + public quote requests
                      |
         Freshness / spread / integrity checks
                      |
      Completed-bar data + signal classification
                      |
           Paper-only position simulation
                      |
       Modeled fees / slippage / risk controls
                      |
          SQLite + JSON state + decision log
                      |
          Local HTML report / export package
```

The reviewed 0.25 extension adds a quote-only SOL/USDC paper experiment to an existing local research room. Reference quote history and earlier research observations are read from SQLite. The classifier uses only completed intervals to identify eligible rule-based setup categories. It rejects stale, incomplete, divergent, or excessively costly observations and records its reasoning.

The position model estimates execution friction and records simulated outcomes. It includes modeled exit conditions, cooldowns, a stale-data hold, and a loss lock. Concurrent workers use file locking; state is saved atomically. A separate reporting panel summarizes daily results, recent decisions, data gaps, and stress-test cost assumptions.

The application distinguishes earlier observations from forward observations. Fixed-horizon comparison samples can overlap and are separately labeled; they are not independent executed trades, and they should not be interpreted as evidence of achieved profitability.

## Implementation highlights

- SQLite-backed reference history and research observations.
- Completed-interval signal classification with explicit missing-data handling.
- Public quote-only simulated entry and exit measurements.
- Bid/ask-spread, time, divergence, and modeled execution-cost checks.
- Modeled fees and slippage, stress scenarios, risk controls, and cooldowns.
- Decision logging and reporting of outcomes, quote gaps, and stale state.
- File locks, timestamped state, and atomic JSON persistence.
- Reporting and export capabilities with methodology notes.

## My contribution

I defined the research problem and the performance questions the prototype should help answer, directed AI-assisted implementation of the data pipeline and simulations, operated local paper-trading trials, and used the reported behavior to identify areas for refinement, including execution friction, signal quality, and monitoring reliability. My focus is on producing transparent evidence rather than treating a performance target as a result.

## Verification approach

The reviewed extension source implements these mechanisms; the table is a proposed validation plan for an isolated, synthetic-data harness. It is not a claim that these tests were independently run for this portfolio.

| Scenario | Expected behavior |
| --- | --- |
| Missing or stale reference history | Entry is held or rejected with a reason. |
| Incomplete historical intervals | Signal classification reports insufficient history. |
| Divergent or stale quote | Candidate observation is rejected; no simulated entry is recorded. |
| Eligible paper entry and valid exit | Position state and modeled costs are persisted; the outcome is reported. |
| Simulated risk limit or interruption | Exit/lock/gap state is logged according to the model. |
| Concurrent worker attempted | File lock prevents competing writes to the same state. |
| Historical versus forward comparison | Cohorts are separated; overlapping samples and limitations are disclosed. |

## Current limitations and next steps

- This documented module uses paper quotes only and does not place wallet transactions or live orders.
- Modeled fees, slippage, and quote timing do not establish actual executable fills.
- Small samples and overlapping observations limit statistical interpretation.
- Market conditions, latency, connectivity, and endpoint availability can change.
- No achieved return, profitability guarantee, or production-readiness claim is made.
- Next: implement deterministic fixtures for invalid quotes and gap handling, independent out-of-sample validation, cost-model sensitivity tests, and a sanitized reporting demo.

## Implementation reference

Reviewed project artifact: `Walter_25.py`, extending an existing Walter 0.24 room with a dedicated SOL/USDC paper experiment. This case study covers that documented module, not every exploratory feature in earlier project versions. Original wallet data, account information, live records, and private installation code are excluded.
