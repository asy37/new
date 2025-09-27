import os
import requests
from datetime import datetime, timezone, timedelta
from typing import Optional, Dict, Any
from motor.motor_asyncio import AsyncIOMotorDatabase
from pydantic import BaseModel
import uuid

class UserSession(BaseModel):
    session_token: str
    user_id: str
    email: str
    name: str
    picture: str
    expires_at: datetime
    created_at: datetime

class AuthService:
    def __init__(self, database: AsyncIOMotorDatabase):
        self.db = database
        self.emergent_auth_url = "https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data"
    
    async def process_session_id(self, session_id: str) -> Optional[Dict[str, Any]]:
        """Process session ID from Emergent Auth and create user session"""
        try:
            # Call Emergent Auth API to get user data
            headers = {"X-Session-ID": session_id}
            response = requests.get(self.emergent_auth_url, headers=headers, timeout=10)
            response.raise_for_status()
            
            user_data = response.json()
            
            # Extract user information
            user_id = user_data.get('id')
            email = user_data.get('email')
            name = user_data.get('name')
            picture = user_data.get('picture')
            session_token = user_data.get('session_token')
            
            if not all([user_id, email, name, session_token]):
                return None
            
            # Create or update user in database
            await self._create_or_update_user(user_id, email, name, picture)
            
            # Store session in database
            expires_at = datetime.now(timezone.utc) + timedelta(days=7)
            session_data = {
                'session_token': session_token,
                'user_id': user_id,
                'email': email,
                'name': name,
                'picture': picture,
                'expires_at': expires_at,
                'created_at': datetime.now(timezone.utc)
            }
            
            await self.db.user_sessions.insert_one(session_data)
            
            return {
                'session_token': session_token,
                'user': {
                    'id': user_id,
                    'email': email,
                    'name': name,
                    'picture': picture
                }
            }
            
        except requests.exceptions.RequestException as e:
            print(f"Auth API Error: {e}")
            return None
        except Exception as e:
            print(f"Session processing error: {e}")
            return None
    
    async def _create_or_update_user(self, user_id: str, email: str, name: str, picture: str) -> None:
        """Create or update user in database"""
        # Check if user exists
        existing_user = await self.db.users.find_one({"email": email})
        
        if not existing_user:
            # Create new user with default profile
            user_data = {
                'firebase_uid': user_id,
                'email': email,
                'name': name,
                'picture': picture,
                'profiles': [
                    {
                        'id': str(uuid.uuid4()),
                        'name': name.split()[0] if name else 'User',  # First name
                        'avatar': picture,
                        'is_kid': False,
                        'my_list': [],
                        'continue_watching': []
                    }
                ],
                'created_at': datetime.now(timezone.utc),
                'updated_at': datetime.now(timezone.utc)
            }
            
            await self.db.users.insert_one(user_data)
    
    async def validate_session(self, session_token: str) -> Optional[Dict[str, Any]]:
        """Validate session token and return user data"""
        try:
            # Find session in database
            session = await self.db.user_sessions.find_one({
                'session_token': session_token,
                'expires_at': {'$gt': datetime.now(timezone.utc)}
            })
            
            if not session:
                return None
            
            # Get user data
            user = await self.db.users.find_one({'firebase_uid': session['user_id']})
            
            if not user:
                return None
            
            return {
                'user_id': session['user_id'],
                'email': session['email'],
                'name': session['name'],
                'picture': session['picture'],
                'profiles': user.get('profiles', []),
                'session_token': session_token
            }
            
        except Exception as e:
            print(f"Session validation error: {e}")
            return None
    
    async def logout_user(self, session_token: str) -> bool:
        """Logout user by removing session"""
        try:
            result = await self.db.user_sessions.delete_one({'session_token': session_token})
            return result.deleted_count > 0
        except Exception as e:
            print(f"Logout error: {e}")
            return False
    
    async def get_user_data(self, user_id: str) -> Optional[Dict[str, Any]]:
        """Get user data by user ID"""
        try:
            user = await self.db.users.find_one({'firebase_uid': user_id})
            if user:
                # Remove sensitive data
                user.pop('_id', None)
                return user
            return None
        except Exception as e:
            print(f"Get user data error: {e}")
            return None
    
    async def update_user_profile(self, user_id: str, profile_data: Dict[str, Any]) -> bool:
        """Update user profile data"""
        try:
            result = await self.db.users.update_one(
                {'firebase_uid': user_id},
                {
                    '$set': {
                        'profiles': profile_data.get('profiles', []),
                        'updated_at': datetime.now(timezone.utc)
                    }
                }
            )
            return result.modified_count > 0
        except Exception as e:
            print(f"Update profile error: {e}")
            return False