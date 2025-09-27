from fastapi import APIRouter, HTTPException, Query
from typing import List, Dict, Any
from services.tmdb_service import TMDBService

router = APIRouter(prefix="/tv", tags=["tv"])
tmdb_service = TMDBService()

@router.get("/popular")
async def get_popular_tv_shows(
    page: int = Query(1, ge=1, le=1000, description="Page number")
) -> Dict[str, Any]:
    """Get popular TV shows from TMDB"""
    try:
        shows = tmdb_service.get_popular_tv_shows(page)
        return {
            "success": True,
            "data": shows,
            "page": page,
            "total_results": len(shows)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching popular TV shows: {str(e)}")

@router.get("/{show_id}")
async def get_tv_show_details(show_id: int) -> Dict[str, Any]:
    """Get detailed information about a TV show"""
    try:
        show = tmdb_service.get_content_details(show_id, "tv")
        if not show:
            raise HTTPException(status_code=404, detail="TV show not found")
        
        return {
            "success": True,
            "data": show
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching TV show details: {str(e)}")