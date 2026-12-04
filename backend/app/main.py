from typing import Any

import httpx
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

from .config import settings

app = FastAPI(title="Sarvadnya Portfolio", version="1.1.0")

origins = [x.strip().rstrip("/") for x in settings.cors_origins.split(",") if x.strip().rstrip("/")]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def level(count: int) -> int:
    if count <= 0:
        return 0
    if count < 2:
        return 1
    if count < 4:
        return 2
    if count < 7:
        return 3
    return 4

@app.get("/")
async def greet():
    return "Backend Sarvadnya Portfolio"
    
@app.get("/api/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/github/repos")
async def repos(
    username: str = Query("SVyeole08", min_length=1),
    limit: int = Query(4, ge=1, le=10),
) -> list[dict[str, Any]]:
    headers = {"Accept": "application/vnd.github+json"}
    if settings.github_token:
        headers["Authorization"] = f"Bearer {settings.github_token}"

    try:
        async with httpx.AsyncClient(timeout=10) as client:
            response = await client.get(
                f"https://api.github.com/users/{username}/repos",
                params={"sort": "updated", "per_page": limit},
                headers=headers,
            )
        response.raise_for_status()
        return response.json()
    except httpx.HTTPError as exc:
        raise HTTPException(status_code=502, detail=f"GitHub repository request failed: {exc}") from exc


@app.get("/api/github/contributions")
async def contributions(username: str = Query("SVyeole08", min_length=1)) -> dict[str, Any]:
    """Return the real GitHub contribution calendar. No fabricated fallback data is returned."""
    if not settings.github_token:
        raise HTTPException(
            status_code=503,
            detail="GITHUB_TOKEN is not configured. Add it to backend/.env and restart FastAPI.",
        )

    query = """
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                contributionCount
                date
              }
            }
          }
        }
      }
    }
    """
    headers = {
        "Authorization": f"Bearer {settings.github_token}",
        "Content-Type": "application/json",
        "Accept": "application/json",
    }

    try:
        async with httpx.AsyncClient(timeout=15) as client:
            response = await client.post(
                "https://api.github.com/graphql",
                json={"query": query, "variables": {"login": username}},
                headers=headers,
            )
        response.raise_for_status()
        payload = response.json()
    except httpx.HTTPError as exc:
        raise HTTPException(status_code=502, detail=f"GitHub GraphQL request failed: {exc}") from exc

    if payload.get("errors"):
        message = payload["errors"][0].get("message", "GitHub GraphQL request failed")
        raise HTTPException(status_code=502, detail=message)

    user = payload.get("data", {}).get("user")
    if not user:
        raise HTTPException(status_code=404, detail=f"GitHub user '{username}' was not found.")

    calendar = user["contributionsCollection"]["contributionCalendar"]
    days: list[dict[str, Any]] = []
    for week in calendar["weeks"]:
        for day in week["contributionDays"]:
            count = day["contributionCount"]
            days.append({"date": day["date"], "count": count, "level": level(count)})

    return {
        "total": calendar["totalContributions"],
        "days": days,
        "source": "github",
    }
