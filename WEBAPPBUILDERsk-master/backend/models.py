from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime
import uuid

def generate_uuid() -> str:
    """Generate a UUID string"""
    return str(uuid.uuid4())

class AppGenerationRequest(BaseModel):
    prompt: str
    template_id: Optional[str] = None
    app_name: str
    features: List[str] = []
    style_preferences: Dict[str, Any] = {}

class Template(BaseModel):
    id: str = Field(default_factory=generate_uuid)
    template_id: str
    name: str
    description: str
    category: str
    features: List[str]
    preview_image: Optional[str] = None
    base_code: Dict[str, Any]
    created_at: datetime = Field(default_factory=datetime.now)
    
    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

class GeneratedApp(BaseModel):
    id: str = Field(default_factory=generate_uuid)
    project_id: str
    app_name: str
    prompt: str
    template_id: str
    features: List[str]
    generated_code: Dict[str, Any]
    ai_analysis: Optional[str] = None
    build_status: str = "generated"  # generated, building, completed, failed
    apk_url: Optional[str] = None
    build_error: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.now)
    build_started_at: Optional[datetime] = None
    build_completed_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
    
    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat() if v else None
        }

class BuildRequest(BaseModel):
    project_id: str
    build_type: str = "apk"  # apk, aab, ios
    
class APIResponse(BaseModel):
    success: bool
    message: str
    data: Optional[Dict[str, Any]] = None
    error: Optional[str] = None
