Draft reply to jstoobysmith on PR #1296 (human posts it, per AI-POLICY).

---

Done — I've split it: this PR is now just the four plain `erw → rw` swaps, with no statement changes.

Good catch on `map_tsum`: the change I'd made was a **restriction**, not a generalization — `→+*`
(`RingHom`, needs semiring structure) is *more* demanding than the original `→+` (`AddMonoidHom`), and
since the proof only uses additivity it bought nothing. So I've dropped it entirely; `map_tsum` is left
exactly as it was. The two remaining `erw`s in `exp_map_algebraMap` are left for a dedicated follow-up.

Removing the `awaiting-author` tag.
