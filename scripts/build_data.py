#!/usr/bin/env python3
"""Generate web/data/study.json for mattress-spring-foam-creep-decades."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "mattress-creep-v1",
  "warranty_mm": 38,
  "comfort_mm": 15,
  "materials": [
    {
      "id": "low_poly",
      "label": "Low-density polyfoam (25 kg/m³)",
      "k": 13.5,
      "note": "Budget boxed bed"
    },
    {
      "id": "mid_mem",
      "label": "Standard memory foam (40 kg/m³)",
      "k": 8.8,
      "note": "Mid-tier online bed"
    },
    {
      "id": "coil_hyb",
      "label": "Pocket coil + thin polyfoam",
      "k": 7.2,
      "note": "Comfort layer fails first"
    },
    {
      "id": "hi_mem",
      "label": "High-density memory (65 kg/m³)",
      "k": 4.9,
      "note": "Long-life visco"
    },
    {
      "id": "talalay",
      "label": "Natural latex (75 kg/m³)",
      "k": 3.1,
      "note": "High elastic recovery"
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
