# Rubric — release readiness

Human sign-off checklist to pair with `qacodes-ai-release-risk-agent`'s ranked risks.
The agent recommends; a human decides.

- [ ] All **high-severity** risks are resolved or explicitly accepted by an owner.
- [ ] Changed areas have adequate **test coverage** (or a documented exception).
- [ ] No **open high-severity defects** in changed areas.
- [ ] **CI is green** (or failures are understood and accepted).
- [ ] Rollback / mitigation plan exists for the riskiest change.
- [ ] Required **approvals** obtained (QA lead + area owners).

Decision: GO / GO-WITH-CONDITIONS / NO-GO — recorded with the approver's name and date.
