from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime
import zipfile
import tempfile
import shutil
from fastapi.responses import FileResponse, StreamingResponse
import json
import asyncio
from emergentintegrations.llm.chat import LlmChat, UserMessage
import io

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="PWA Generator API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Models
class PWAGenerationRequest(BaseModel):
    prompt: str
    template_preference: Optional[str] = "auto"
    features: Optional[List[str]] = []
    color_scheme: Optional[str] = "blue"
    app_name: Optional[str] = None

class PWAGenerationResponse(BaseModel):
    id: str
    status: str
    preview_url: Optional[str] = None
    download_url: Optional[str] = None
    generated_files: Optional[List[str]] = []
    error: Optional[str] = None

class PWAProject(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    prompt: str
    app_name: str
    status: str = "pending"
    generated_files: List[str] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)
    preview_ready: bool = False
    download_ready: bool = False

# Initialize LLM Chat
async def get_llm_chat():
    return LlmChat(
        api_key=os.environ.get('EMERGENT_LLM_KEY'),
        session_id="pwa-generator",
        system_message="You are an expert Progressive Web App developer. Generate complete, functional PWA code including HTML, CSS, JavaScript, manifest.json, and service worker based on user requirements. Return well-structured, production-ready code that can be immediately packaged and installed."
    ).with_model("openai", "gpt-4o")

# PWA Templates and Generation Logic
class PWAGenerator:
    def __init__(self):
        self.base_templates = {
            "productivity": "todo app, notes app, task manager",
            "business": "dashboard, analytics, CRM, inventory",
            "entertainment": "quiz app, game, media player",
            "utility": "calculator, converter, weather app",
            "social": "chat app, forum, social network",
            "ecommerce": "online store, marketplace, catalog"
        }
    
    async def detect_template_type(self, prompt: str) -> str:
        """Use AI to detect the best template type for the prompt"""
        try:
            chat = await get_llm_chat()
            detection_prompt = f"""
            Analyze this app description and categorize it into one of these types:
            - productivity (todo apps, notes, task managers)
            - business (dashboards, analytics, CRM)
            - entertainment (games, quizzes, media)
            - utility (calculators, tools, converters)
            - social (chat, forums, social networks)
            - ecommerce (stores, marketplaces, catalogs)
            
            App description: "{prompt}"
            
            Return only the category name, nothing else.
            """
            
            message = UserMessage(text=detection_prompt)
            response = await chat.send_message(message)
            return response.strip().lower()
        except Exception:
            return "productivity"  # Default fallback
    
    async def generate_pwa_code(self, prompt: str, app_name: str, template_type: str) -> Dict[str, str]:
        """Generate complete PWA code using AI"""
        chat = await get_llm_chat()
        
        generation_prompt = f"""
        Generate a complete Progressive Web App based on this description:
        
        App Name: {app_name}
        Description: {prompt}
        Template Type: {template_type}
        
        Requirements:
        1. Generate complete, functional code
        2. Include proper PWA features (manifest, service worker)
        3. Make it mobile-responsive and touch-friendly
        4. Use modern CSS and JavaScript (no frameworks, vanilla JS)
        5. Include offline functionality
        6. Make it installable on mobile devices
        
        Return the response in this exact JSON format:
        {{
            "index.html": "complete HTML content",
            "style.css": "complete CSS content",
            "app.js": "complete JavaScript content",
            "manifest.json": "complete manifest content",
            "sw.js": "complete service worker content",
            "offline.html": "simple offline page HTML"
        }}
        
        Make sure each file is complete and functional. The app should work immediately after extraction.
        """
        
        try:
            message = UserMessage(text=generation_prompt)
            response = await chat.send_message(message)
            
            # Try to extract JSON from the response
            response_text = response.strip()
            
            # Find JSON in the response
            start = response_text.find('{')
            end = response_text.rfind('}') + 1
            
            if start != -1 and end != -1:
                json_str = response_text[start:end]
                files = json.loads(json_str)
                return files
            else:
                # Fallback: create basic template
                return self.create_basic_template(app_name, prompt)
                
        except Exception as e:
            logging.error(f"AI generation failed: {e}")
            return self.create_basic_template(app_name, prompt)
    
    def create_basic_template(self, app_name: str, description: str) -> Dict[str, str]:
        """Fallback basic PWA template"""
        return {
            "index.html": f"""
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{app_name}</title>
    <link rel="stylesheet" href="style.css">
    <link rel="manifest" href="manifest.json">
    <meta name="theme-color" content="#2196F3">
</head>
<body>
    <div class="app-container">
        <header class="app-header">
            <h1>{app_name}</h1>
            <p class="app-description">{description}</p>
        </header>
        
        <main class="app-main">
            <div class="welcome-card">
                <h2>Welcome to {app_name}!</h2>
                <p>This is your new Progressive Web App.</p>
                <button id="install-btn" class="install-button">Install App</button>
            </div>
        </main>
    </div>
    
    <script src="app.js"></script>
</body>
</html>
            """,
            "style.css": """
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    color: #333;
}

.app-container {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

.app-header {
    background: rgba(255, 255, 255, 0.95);
    padding: 2rem;
    text-align: center;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.app-header h1 {
    color: #2196F3;
    margin-bottom: 0.5rem;
    font-size: 2.5rem;
}

.app-description {
    color: #666;
    font-size: 1.1rem;
}

.app-main {
    flex: 1;
    padding: 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
}

.welcome-card {
    background: white;
    padding: 3rem;
    border-radius: 20px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    text-align: center;
    max-width: 400px;
    width: 100%;
}

.welcome-card h2 {
    color: #333;
    margin-bottom: 1rem;
    font-size: 1.8rem;
}

.welcome-card p {
    color: #666;
    margin-bottom: 2rem;
    line-height: 1.6;
}

.install-button {
    background: #2196F3;
    color: white;
    border: none;
    padding: 1rem 2rem;
    border-radius: 10px;
    font-size: 1.1rem;
    cursor: pointer;
    transition: transform 0.2s;
}

.install-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(33, 150, 243, 0.3);
}

.install-button:active {
    transform: translateY(0);
}

@media (max-width: 768px) {
    .app-header {
        padding: 1.5rem;
    }
    
    .app-header h1 {
        font-size: 2rem;
    }
    
    .app-main {
        padding: 1rem;
    }
    
    .welcome-card {
        padding: 2rem;
    }
}
            """,
            "app.js": """
// PWA Installation
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    const installBtn = document.getElementById('install-btn');
    if (installBtn) {
        installBtn.style.display = 'block';
        
        installBtn.addEventListener('click', async () => {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                const { outcome } = await deferredPrompt.userChoice;
                console.log(`User ${outcome} the install prompt`);
                deferredPrompt = null;
                installBtn.style.display = 'none';
            }
        });
    }
});

window.addEventListener('appinstalled', () => {
    console.log('PWA was installed');
    const installBtn = document.getElementById('install-btn');
    if (installBtn) {
        installBtn.style.display = 'none';
    }
});

// Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// App functionality
document.addEventListener('DOMContentLoaded', () => {
    console.log('App loaded successfully!');
    
    // Add app-specific functionality here
});
            """,
            "manifest.json": f"""
{{
    "name": "{app_name}",
    "short_name": "{app_name[:12]}",
    "description": "{description}",
    "start_url": "/",
    "display": "standalone",
    "background_color": "#ffffff",
    "theme_color": "#2196F3",
    "orientation": "portrait-primary",
    "icons": [
        {{
            "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
            "sizes": "192x192",
            "type": "image/png"
        }},
        {{
            "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==",
            "sizes": "512x512",
            "type": "image/png"
        }}
    ]
}}
            """,
            "sw.js": """
const CACHE_NAME = 'pwa-cache-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/style.css',
    '/app.js',
    '/manifest.json',
    '/offline.html'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                return cache.addAll(urlsToCache);
            })
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                if (response) {
                    return response;
                }
                return fetch(event.request)
                    .catch(() => {
                        return caches.match('/offline.html');
                    });
            }
        )
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});
            """,
            "offline.html": f"""
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{app_name} - Offline</title>
    <style>
        body {{
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            margin: 0;
            background: #f5f5f5;
        }}
        .offline-container {{
            text-align: center;
            padding: 2rem;
        }}
        h1 {{ color: #333; }}
        p {{ color: #666; }}
    </style>
</head>
<body>
    <div class="offline-container">
        <h1>{app_name}</h1>
        <p>You're currently offline. Please check your connection and try again.</p>
    </div>
</body>
</html>
            """
        }

generator = PWAGenerator()

# API Routes
@api_router.post("/generate-pwa", response_model=PWAGenerationResponse)
async def generate_pwa(request: PWAGenerationRequest):
    """Generate a PWA based on user prompt"""
    try:
        # Create project record
        project_id = str(uuid.uuid4())
        app_name = request.app_name or f"App {project_id[:8]}"
        
        project = PWAProject(
            id=project_id,
            prompt=request.prompt,
            app_name=app_name,
            status="generating"
        )
        
        # Save to database
        await db.pwa_projects.insert_one(project.dict())
        
        # Detect template type
        template_type = await generator.detect_template_type(request.prompt)
        
        # Generate PWA code
        generated_files = await generator.generate_pwa_code(
            request.prompt, 
            app_name, 
            template_type
        )
        
        # Create ZIP file
        zip_path = await create_zip_file(project_id, generated_files)
        
        # Update project status
        await db.pwa_projects.update_one(
            {"id": project_id},
            {
                "$set": {
                    "status": "completed",
                    "generated_files": list(generated_files.keys()),
                    "preview_ready": True,
                    "download_ready": True
                }
            }
        )
        
        return PWAGenerationResponse(
            id=project_id,
            status="completed",
            preview_url=f"/api/preview/{project_id}",
            download_url=f"/api/download/{project_id}",
            generated_files=list(generated_files.keys())
        )
        
    except Exception as e:
        logging.error(f"PWA generation failed: {e}")
        return PWAGenerationResponse(
            id=project_id if 'project_id' in locals() else "error",
            status="error",
            error=str(e)
        )

async def create_zip_file(project_id: str, files: Dict[str, str]) -> str:
    """Create ZIP file with PWA files"""
    zip_dir = Path("/tmp/pwa_generator")
    zip_dir.mkdir(exist_ok=True)
    
    zip_path = zip_dir / f"{project_id}.zip"
    
    with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as zipf:
        for filename, content in files.items():
            zipf.writestr(filename, content)
    
    return str(zip_path)

@api_router.get("/download/{project_id}")
async def download_pwa(project_id: str):
    """Download PWA as ZIP file"""
    zip_path = Path(f"/tmp/pwa_generator/{project_id}.zip")
    
    if not zip_path.exists():
        raise HTTPException(status_code=404, detail="PWA not found")
    
    return FileResponse(
        path=str(zip_path),
        filename=f"pwa-{project_id}.zip",
        media_type="application/zip"
    )

@api_router.get("/preview/{project_id}")
async def preview_pwa(project_id: str):
    """Get PWA project details for preview"""
    project = await db.pwa_projects.find_one({"id": project_id}, {"_id": 0})
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    return project

@api_router.get("/projects", response_model=List[Dict[str, Any]])
async def list_projects():
    """List all PWA projects"""
    projects = await db.pwa_projects.find({}, {"_id": 0}).sort("created_at", -1).to_list(50)
    return projects

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()