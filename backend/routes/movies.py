from fastapi import APIRouter, HTTPException, Query, Depends
from typing import List, Dict, Any, Optional
from services.tmdb_service import TMDBService
from services.auth_service import AuthService
from motor.motor_asyncio import AsyncIOMotorDatabase
import os

# Get database from main app
from server import db

router = APIRouter(prefix="/movies", tags=["movies"])
tmdb_service = TMDBService()
auth_service = AuthService(db)

@router.get("/popular")
async def get_popular_movies(
    page: int = Query(1, ge=1, le=1000, description="Page number")
) -> Dict[str, Any]:
    """Get popular movies from TMDB"""
    try:
        movies = tmdb_service.get_popular_movies(page)
        return {
            "success": True,
            "data": movies,
            "page": page,
            "total_results": len(movies)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching popular movies: {str(e)}")

@router.get("/trending")
async def get_trending_movies(
    media_type: str = Query("all", regex="^(all|movie|tv)$", description="Media type"),
    time_window: str = Query("day", regex="^(day|week)$", description="Time window")
) -> Dict[str, Any]:
    """Get trending content from TMDB"""
    try:
        content = tmdb_service.get_trending_content(media_type, time_window)
        return {
            "success": True,
            "data": content,
            "total_results": len(content)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching trending content: {str(e)}")

@router.get("/search")
async def search_content(
    q: str = Query(..., min_length=1, description="Search query"),
    page: int = Query(1, ge=1, le=1000, description="Page number")
) -> Dict[str, Any]:
    """Search for movies and TV shows"""
    try:
        results = tmdb_service.search_content(q, page)
        return {
            "success": True,
            "data": results,
            "query": q,
            "page": page,
            "total_results": len(results)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error searching content: {str(e)}")

@router.get("/{content_id}")
async def get_content_details(
    content_id: int,
    media_type: str = Query("movie", regex="^(movie|tv)$", description="Media type")
) -> Dict[str, Any]:
    """Get detailed information about a movie or TV show"""
    try:
        content = tmdb_service.get_content_details(content_id, media_type)
        if not content:
            raise HTTPException(status_code=404, detail="Content not found")
        
        return {
            "success": True,
            "data": content
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching content details: {str(e)}")

@router.get("/category/netflix-originals")
async def get_netflix_originals() -> Dict[str, Any]:
    """Get Netflix-like original content"""
    try:
        content = tmdb_service.get_netflix_originals()
        return {
            "success": True,
            "data": content,
            "category": "Netflix Originals",
            "total_results": len(content)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching Netflix originals: {str(e)}")

@router.get("/category/action-adventure")
async def get_action_adventure() -> Dict[str, Any]:
    """Get Action & Adventure content"""
    try:
        content = tmdb_service.get_action_adventure_content()
        return {
            "success": True,
            "data": content,
            "category": "Action & Adventure",
            "total_results": len(content)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching action & adventure content: {str(e)}")

@router.get("/category/sci-fi-fantasy")
async def get_sci_fi_fantasy() -> Dict[str, Any]:
    """Get Sci-Fi & Fantasy content"""
    try:
        content = tmdb_service.get_sci_fi_fantasy_content()
        return {
            "success": True,
            "data": content,
            "category": "Sci-Fi & Fantasy",
            "total_results": len(content)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching sci-fi & fantasy content: {str(e)}")

@router.get("/category/horror")
async def get_horror_movies() -> Dict[str, Any]:
    """Get Horror movies"""
    try:
        content = tmdb_service.get_horror_content()
        return {
            "success": True,
            "data": content,
            "category": "Horror Movies",
            "total_results": len(content)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching horror content: {str(e)}")

@router.get("/category/drama-series")
async def get_drama_series() -> Dict[str, Any]:
    """Get Drama TV series"""
    try:
        content = tmdb_service.get_drama_series()
        return {
            "success": True,
            "data": content,
            "category": "Drama Series",
            "total_results": len(content)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching drama series: {str(e)}")