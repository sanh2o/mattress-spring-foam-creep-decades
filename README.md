# Mattress Warranty Sagging Trap

**Question:** Why do 10-year mattress warranties reject 85% of uncomfortable sagging beds?

> Logarithmic creep deflection ε(t) comparing perceived comfort failure (~15 mm) vs. ASTM unloaded sag threshold (38 mm / 1.5 in).

Part of the open-calculation Tier 3 series (`#309`, `Everyday physics & domestic math`). Parent scaffold: `ExecutableStandards`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/mattress-spring-foam-creep-decades/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Foam stiffness (ILD) softens faster than unloaded visible sag, which this scalar deflection only approximates.
- Does not model coil breakage, humidity, or dual-sleeper body heat effects.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
