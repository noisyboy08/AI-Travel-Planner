"""Simple backend server for the AI Travel Planner.

This serves the existing static site under the current directory and provides a
small rule-based "AI" itinerary endpoint for the frontend.

Run:
    python backend.py

Then open: http://127.0.0.1:8000/index.html
"""

from __future__ import annotations

from fastapi import FastAPI, Query, Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(
    title="AI Travel Planner Backend",
    description="Serves the static site and provides a simple itinerary planning API.",
    version="0.1.0",
)

@app.get("/trpwdg.com/content")
def serve_trpwdg_content():
    """Serve the local Travelpayouts widget content page, mapping to content.html."""
    try:
        with open("trpwdg.com/content.html", "r", encoding="utf-8") as f:
            content = f.read()
        return Response(content=content, media_type="text/html")
    except Exception as e:
        return Response(content=f"Error: {str(e)}", status_code=500)

# Serve the static site from the repo root.
app.mount("/", StaticFiles(directory=".", html=True), name="static")


class PlanRequest(BaseModel):
    destination: str
    days: int = 3
    interests: Optional[List[str]] = []


@app.get("/api/plan")
def plan_get(
    destination: str = Query(..., min_length=1, description="Destination name"),
    days: int = Query(3, ge=1, le=14, description="Number of days to plan"),
    interests: Optional[str] = Query(None, description="Comma-separated interests")
):
    """Generate a basic itinerary based on destination, duration, and interests."""

    parsed_interests = []
    if interests:
        parsed_interests = [i.strip() for i in interests.split(",") if i.strip()]

    return _make_plan(destination, days, parsed_interests)


@app.post("/api/plan")
def plan_post(req: PlanRequest):
    """Generate a basic itinerary from a JSON payload."""
    return _make_plan(req.destination, req.days, req.interests or [])


def _make_plan(destination: str, days: int, interests: List[str]) -> dict:
    dest = destination.strip().title()
    if not dest:
        return {"error": "destination is required"}

    normalized = [i.lower() for i in interests]
    suggestions = [
        f"Start your trip in {dest} by exploring the most iconic neighborhood or landmark.",
        f"Stay centrally to save transit time and be close to restaurants and attractions.",
    ]

    if any(i in normalized for i in ["food", "dining", "restaurants"]):
        suggestions.append(
            "Try at least one local specialty dish and ask a local for a hidden gem restaurant."
        )

    if any(i in normalized for i in ["adventure", "hiking", "nature"]):
        suggestions.append(
            "Reserve a half-day outdoor adventure or guided nature excursion."
        )

    if any(i in normalized for i in ["relax", "spa", "wellness"]):
        suggestions.append("Plan a slower day with a spa visit or leisurely walk in a peaceful park.")

    itinerary = []
    for day in range(1, days + 1):
        itinerary.append(
            {
                "day": day,
                "plan": (
                    f"Day {day}: Morning - explore a key sight in {dest}; "
                    "Afternoon - relax at a local cafe or park."
                ),
            }
        )

    return {
        "destination": dest,
        "days": days,
        "interests": interests,
        "suggestions": suggestions,
        "itinerary": itinerary,
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("backend:app", host="127.0.0.1", port=8000, log_level="info")
