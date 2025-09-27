from fastapi import APIRouter, HTTPException, Cookie, Response, Header
from typing import Optional, Dict, Any
from pydantic import BaseModel
from services.auth_service import AuthService
import os
from motor.motor_asyncio import AsyncIOMotorClient

# MongoDB connection (temporary for auth routes)
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

router = APIRouter(prefix="/auth", tags=["auth"])
auth_service = AuthService(db)

class SessionRequest(BaseModel):
    session_id: str

class AuthResponse(BaseModel):
    success: bool
    user: Optional[Dict[str, Any]] = None
    session_token: Optional[str] = None
    message: Optional[str] = None

@router.post("/session", response_model=AuthResponse)
async def process_session(
    request: SessionRequest,
    response: Response
) -> AuthResponse:
    """Process session ID from Emergent Auth"""
    try:
        result = await auth_service.process_session_id(request.session_id)
        
        if not result:
            return AuthResponse(
                success=False,
                message="Invalid session ID or authentication failed"
            )
        
        # Set httpOnly cookie with session token
        response.set_cookie(
            key="session_token",
            value=result['session_token'],
            httponly=True,
            secure=True,
            samesite="none",
            path="/",
            max_age=7 * 24 * 60 * 60  # 7 days
        )
        
        return AuthResponse(
            success=True,
            user=result['user'],
            session_token=result['session_token']
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Authentication error: {str(e)}")

@router.get("/validate", response_model=AuthResponse)
async def validate_session(
    session_token: Optional[str] = Cookie(None),
    authorization: Optional[str] = Header(None)
) -> AuthResponse:
    """Validate existing session"""
    try:
        # Check cookie first, then authorization header
        token = session_token
        if not token and authorization:
            # Extract token from "Bearer token" format
            if authorization.startswith("Bearer "):
                token = authorization[7:]
            else:
                token = authorization
        
        if not token:
            return AuthResponse(
                success=False,
                message="No session token provided"
            )
        
        user_data = await auth_service.validate_session(token)
        
        if not user_data:
            return AuthResponse(
                success=False,
                message="Invalid or expired session"
            )
        
        return AuthResponse(
            success=True,
            user={
                'id': user_data['user_id'],
                'email': user_data['email'],
                'name': user_data['name'],
                'picture': user_data['picture'],
                'profiles': user_data['profiles']
            },
            session_token=token
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Session validation error: {str(e)}")

@router.post("/logout")
async def logout(
    response: Response,
    session_token: Optional[str] = Cookie(None),
    authorization: Optional[str] = Header(None)
) -> Dict[str, Any]:
    """Logout user"""
    try:
        # Check cookie first, then authorization header
        token = session_token
        if not token and authorization:
            if authorization.startswith("Bearer "):
                token = authorization[7:]
            else:
                token = authorization
        
        if token:
            await auth_service.logout_user(token)
        
        # Clear cookie
        response.delete_cookie(
            key="session_token",
            path="/",
            secure=True,
            samesite="none"
        )
        
        return {
            "success": True,
            "message": "Logged out successfully"
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Logout error: {str(e)}")

@router.get("/profile")
async def get_user_profile(
    session_token: Optional[str] = Cookie(None),
    authorization: Optional[str] = Header(None)
) -> Dict[str, Any]:
    """Get user profile data"""
    try:
        # Check cookie first, then authorization header
        token = session_token
        if not token and authorization:
            if authorization.startswith("Bearer "):
                token = authorization[7:]
            else:
                token = authorization
        
        if not token:
            raise HTTPException(status_code=401, detail="No session token provided")
        
        user_data = await auth_service.validate_session(token)
        
        if not user_data:
            raise HTTPException(status_code=401, detail="Invalid or expired session")
        
        return {
            "success": True,
            "user": {
                'id': user_data['user_id'],
                'email': user_data['email'],
                'name': user_data['name'],
                'picture': user_data['picture'],
                'profiles': user_data['profiles']
            }
        }
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Profile fetch error: {str(e)}")