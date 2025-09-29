# ScriptKiddos Appforger

An AI-powered mobile app generator designed for script kiddos and aspiring developers. Transform your app ideas into fully functional React Native applications with clean source code and APK files.

## 🚀 Features

- 🤖 **AI-Powered Generation**: Describe your app and watch AI create a complete mobile application
- 📱 **React Native/Expo Output**: Modern, cross-platform mobile apps with clean code
- 🎨 **Template System**: Choose from professionally designed templates
- 📦 **Instant APK Build**: Download ready-to-install APK files
- 💾 **Local Storage**: No external databases - everything runs on local JSON storage
- 🔧 **Developer Friendly**: Perfect for learning and experimenting with mobile development

## 💻 Tech Stack

- **Frontend**: Next.js 14, TypeScript, React, Tailwind CSS
- **Backend**: FastAPI, Python
- **Storage**: Local JSON file system (no database required)
- **AI**: Emergent LLM Integration
- **Mobile**: React Native/Expo templates
- **Fonts**: JetBrains Mono for that authentic developer experience

## 🎨 Design Theme

ScriptKiddos Appforger features a dark, terminal-inspired design with:
- **Colors**: Black background with Matrix-green (#22c55e) accents
- **Typography**: JetBrains Mono for that authentic hacker aesthetic
- **Style**: Terminal/console inspired UI elements
- **Perfect for**: Developers, script kiddos, and anyone who loves clean code

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and Yarn
- Python 3.8+ and pip

### Installation

1. **Install Dependencies**
   ```bash
   # Backend dependencies
   cd backend
   pip install -r requirements.txt
   
   # Frontend dependencies  
   cd ../frontend
   yarn install
   ```

2. **Start Development Servers**
   ```bash
   # Start backend (from /app/backend)
   python server.py
   
   # Start frontend (from /app/frontend)
   yarn dev
   ```

3. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8001

## 💾 Storage System

ScriptKiddos Appforger uses a local JSON file storage system:

```
/app/backend/data/
├── apps/           # Generated app data
│   ├── {project_id}.json
│   └── ...
├── templates/      # App templates
│   ├── {template_id}.json
│   └── ...
└── builds/         # Build information
    ├── {build_id}.json
    └── ...
```

### Benefits:
- **No Database Setup**: Works out of the box
- **Version Control Friendly**: JSON files can be tracked in git
- **Easy Backup**: Simple file copying
- **Transparent**: Human-readable data format
- **Privacy**: All data stays local

## 🔥 API Endpoints

### Core Endpoints
- `GET /` - API health check
- `GET /api/templates` - Get available app templates
- `POST /api/generate` - Generate mobile app from prompt
- `POST /api/build/{project_id}` - Build APK from generated code
- `GET /api/project/{project_id}` - Get project details
- `GET /api/download/{project_id}/{filename}` - Download APK/source files
- `GET /api/stats` - Get storage and system statistics

### Request Examples

```bash
# Generate an app
curl -X POST "http://localhost:8001/api/generate" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "I want a fitness tracking app with workout logs",
    "app_name": "FitTracker Pro",
    "features": ["User Authentication", "Dark Mode"]
  }'

# Get templates
curl "http://localhost:8001/api/templates"

# Build APK
curl -X POST "http://localhost:8001/api/build/abc12345"
```

## 🎨 Available Templates

1. **Social Media App**
   - User profiles, posts, messaging
   - Perfect for social networking apps

2. **E-commerce App**
   - Product catalog, shopping cart, checkout
   - Great for online stores and marketplaces

3. **Productivity App**
   - Task management, calendar, notifications
   - Ideal for productivity and organization tools

## 🛠️ Development

### Project Structure

```
/app/
├── backend/
│   ├── server.py          # Main FastAPI application
│   ├── storage.py         # Local storage manager
│   ├── models.py          # Pydantic models
│   ├── requirements.txt   # Python dependencies
│   └── data/              # Local storage directory
├── frontend/
│   ├── app/
│   │   ├── page.tsx         # Homepage
│   │   ├── layout.tsx       # Root layout
│   │   └── generate/        # App generation flow
│   ├── package.json       # Node.js dependencies
│   └── tailwind.config.js # Tailwind configuration
└── README.md
```

### Storage Operations

```python
from storage import storage

# Insert a new app
app_data = {
    "project_id": "abc123",
    "app_name": "My App",
    "prompt": "A fitness app"
}
storage.insert_one('generated_apps', app_data)

# Find an app
app = storage.find_one('generated_apps', {'project_id': 'abc123'})

# Update an app
storage.update_one(
    'generated_apps',
    {'project_id': 'abc123'},
    {'$set': {'build_status': 'completed'}}
)

# Get storage stats
stats = storage.get_stats()
```

## 📊 Features in Detail

### AI-Powered App Generation
- Processes natural language descriptions
- Automatically selects appropriate templates
- Generates clean React Native/Expo code
- Includes proper project structure and dependencies

### Template System
- Pre-built app templates for common use cases
- Extensible template format
- Template auto-selection based on prompt analysis

### Local Storage Benefits
- **Zero Configuration**: No database setup required
- **Offline Capable**: Works without internet connection
- **Backup Friendly**: Easy to backup and restore
- **Development Friendly**: Easy to inspect and debug data

## 🚀 Deployment

For production deployment:

1. **Environment Variables**
   ```bash
   # Backend
   export EMERGENT_LLM_KEY="your-emergent-key"
   
   # Frontend
   export REACT_APP_BACKEND_URL="https://your-api-domain.com"
   ```

2. **Production Build**
   ```bash
   # Frontend
   cd frontend
   yarn build
   
   # Backend
   cd backend
   pip install -r requirements.txt
   ```

3. **Data Persistence**
   - Ensure `/app/backend/data/` directory is writable
   - Consider setting up regular backups of the data directory

## 🐛 Troubleshooting

### Common Issues

1. **Templates not loading**
   - Check if `/app/backend/data/templates/` directory exists
   - Restart the backend server to initialize default templates

2. **App generation fails**
   - Verify Emergent LLM key is configured
   - Check backend logs for AI processing errors

3. **Storage errors**
   - Ensure write permissions on `/app/backend/data/` directory
   - Check disk space availability

### Debug Commands

```bash
# Check storage stats
curl "http://localhost:8001/api/stats"

# View storage structure
ls -la /app/backend/data/

# Check backend logs
tail -f /app/backend/server.log
```

## 🤝 Contributing

We welcome contributions from the script kiddo community!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/awesome-feature`)
3. Commit your changes (`git commit -m 'Add some awesome feature'`)
4. Push to the branch (`git push origin feature/awesome-feature`)
5. Open a Pull Request

## 📜 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🚀 Roadmap

- [ ] More app templates (Gaming, Health, Education)
- [ ] Advanced AI code generation
- [ ] iOS build support
- [ ] Template marketplace
- [ ] Code export to GitHub
- [ ] Real-time collaboration

---

**Built with ♥ by ScriptKiddos for the developer community**

*Happy Coding! 🚀*
