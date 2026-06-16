# Reach Atlas Product Context

Reach Atlas is a task-focused map tool for exploring how far a person can plausibly travel from a selected US city by road, rail, and airport-enabled trips. The target user is curious, data-literate, and wants a fast visual read rather than a timetable-grade itinerary.

The interface should feel like a polished transport analysis tool: restrained, readable, map-forward, and trustworthy. It should avoid decorative color for its own sake, but the distance contours may use a distinctive topographic palette as long as the legend and map remain scannable.

Key principles:

- Keep city selection, mode selection, reach counts, and the map legible on desktop and mobile.
- Make mode semantics explicit: drive is road-only; rail and air include required local ground access and fall back to road when the modal itinerary would be slower or unavailable.
- Prefer transparent model notes over pretending the offline estimates are live routing data.
