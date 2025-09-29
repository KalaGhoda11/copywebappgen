import json
import os
import uuid
from datetime import datetime
from typing import Dict, List, Optional, Any
from pathlib import Path
import shutil

class LocalStorage:
    """Local file-based storage system using JSON files"""
    
    def __init__(self, base_path: str = "/app/backend/data"):
        self.base_path = Path(base_path)
        self.collections = {
            'generated_apps': self.base_path / 'apps',
            'templates': self.base_path / 'templates',
            'builds': self.base_path / 'builds'
        }
        self._ensure_directories()
    
    def _ensure_directories(self):
        """Create necessary directories if they don't exist"""
        for collection_path in self.collections.values():
            collection_path.mkdir(parents=True, exist_ok=True)
    
    def _get_file_path(self, collection: str, document_id: str) -> Path:
        """Get file path for a document"""
        if collection not in self.collections:
            raise ValueError(f"Unknown collection: {collection}")
        return self.collections[collection] / f"{document_id}.json"
    
    def _generate_id(self) -> str:
        """Generate a unique ID for documents"""
        return str(uuid.uuid4())
    
    def insert_one(self, collection: str, document: Dict[str, Any]) -> str:
        """Insert a single document"""
        # Generate ID if not present
        if 'id' not in document:
            document['id'] = self._generate_id()
        
        # Add created_at timestamp if not present
        if 'created_at' not in document:
            document['created_at'] = datetime.now().isoformat()
        
        document_id = document['id']
        file_path = self._get_file_path(collection, document_id)
        
        # Write document to file
        with open(file_path, 'w', encoding='utf-8') as f:
            json.dump(document, f, indent=2, default=str)
        
        return document_id
    
    def find_one(self, collection: str, query: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Find a single document matching the query"""
        collection_path = self.collections.get(collection)
        if not collection_path or not collection_path.exists():
            return None
        
        # If querying by ID, try direct file access first
        if len(query) == 1 and 'id' in query:
            file_path = self._get_file_path(collection, query['id'])
            if file_path.exists():
                with open(file_path, 'r', encoding='utf-8') as f:
                    return json.load(f)
            return None
        
        # For other queries, scan all files
        for file_path in collection_path.glob('*.json'):
            try:
                with open(file_path, 'r', encoding='utf-8') as f:
                    document = json.load(f)
                    if self._matches_query(document, query):
                        return document
            except (json.JSONDecodeError, FileNotFoundError):
                continue
        
        return None
    
    def find(self, collection: str, query: Dict[str, Any] = None) -> List[Dict[str, Any]]:
        """Find all documents matching the query"""
        collection_path = self.collections.get(collection)
        if not collection_path or not collection_path.exists():
            return []
        
        documents = []
        query = query or {}
        
        for file_path in collection_path.glob('*.json'):
            try:
                with open(file_path, 'r', encoding='utf-8') as f:
                    document = json.load(f)
                    if not query or self._matches_query(document, query):
                        documents.append(document)
            except (json.JSONDecodeError, FileNotFoundError):
                continue
        
        return documents
    
    def update_one(self, collection: str, query: Dict[str, Any], update: Dict[str, Any]) -> bool:
        """Update a single document"""
        document = self.find_one(collection, query)
        if not document:
            return False
        
        # Apply updates
        if '$set' in update:
            document.update(update['$set'])
        else:
            document.update(update)
        
        # Add updated_at timestamp
        document['updated_at'] = datetime.now().isoformat()
        
        # Write back to file
        file_path = self._get_file_path(collection, document['id'])
        with open(file_path, 'w', encoding='utf-8') as f:
            json.dump(document, f, indent=2, default=str)
        
        return True
    
    def delete_one(self, collection: str, query: Dict[str, Any]) -> bool:
        """Delete a single document"""
        document = self.find_one(collection, query)
        if not document:
            return False
        
        file_path = self._get_file_path(collection, document['id'])
        try:
            file_path.unlink()
            return True
        except FileNotFoundError:
            return False
    
    def count(self, collection: str, query: Dict[str, Any] = None) -> int:
        """Count documents matching the query"""
        return len(self.find(collection, query))
    
    def _matches_query(self, document: Dict[str, Any], query: Dict[str, Any]) -> bool:
        """Check if a document matches the query"""
        for key, value in query.items():
            if key not in document or document[key] != value:
                return False
        return True
    
    def backup_collection(self, collection: str, backup_path: str = None) -> str:
        """Create a backup of a collection"""
        if backup_path is None:
            timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
            backup_path = f"/app/backend/backups/{collection}_{timestamp}"
        
        backup_path = Path(backup_path)
        backup_path.mkdir(parents=True, exist_ok=True)
        
        collection_path = self.collections.get(collection)
        if collection_path and collection_path.exists():
            shutil.copytree(collection_path, backup_path / collection, dirs_exist_ok=True)
        
        return str(backup_path)
    
    def clear_collection(self, collection: str) -> bool:
        """Clear all documents from a collection"""
        collection_path = self.collections.get(collection)
        if not collection_path or not collection_path.exists():
            return True
        
        try:
            for file_path in collection_path.glob('*.json'):
                file_path.unlink()
            return True
        except Exception:
            return False
    
    def get_stats(self) -> Dict[str, Any]:
        """Get storage statistics"""
        stats = {
            'total_collections': len(self.collections),
            'collections': {}
        }
        
        for name, path in self.collections.items():
            if path.exists():
                file_count = len(list(path.glob('*.json')))
                total_size = sum(f.stat().st_size for f in path.glob('*.json'))
                stats['collections'][name] = {
                    'document_count': file_count,
                    'size_bytes': total_size,
                    'size_mb': round(total_size / (1024 * 1024), 2)
                }
            else:
                stats['collections'][name] = {
                    'document_count': 0,
                    'size_bytes': 0,
                    'size_mb': 0
                }
        
        return stats

# Global storage instance
storage = LocalStorage()
