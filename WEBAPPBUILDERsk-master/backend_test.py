#!/usr/bin/env python3
"""
Comprehensive Backend Testing for Mobile App Generator API
Tests all endpoints and functionality including AI integration and MongoDB
"""

import requests
import json
import time
import os
from datetime import datetime

# Configuration
BASE_URL = "http://localhost:8001"
API_BASE = f"{BASE_URL}/api"

class MobileAppGeneratorTester:
    def __init__(self):
        self.test_results = []
        self.project_id = None
        
    def log_result(self, test_name, success, message, details=None):
        """Log test result"""
        result = {
            "test": test_name,
            "success": success,
            "message": message,
            "timestamp": datetime.now().isoformat(),
            "details": details or {}
        }
        self.test_results.append(result)
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}: {message}")
        if details:
            print(f"   Details: {details}")
        print()
    
    def test_health_check(self):
        """Test GET / - Health check endpoint"""
        try:
            response = requests.get(BASE_URL, timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if "message" in data and "status" in data:
                    self.log_result(
                        "Health Check API", 
                        True, 
                        "API is running and responding correctly",
                        {"response": data, "status_code": response.status_code}
                    )
                else:
                    self.log_result(
                        "Health Check API", 
                        False, 
                        "Response missing required fields",
                        {"response": data, "status_code": response.status_code}
                    )
            else:
                self.log_result(
                    "Health Check API", 
                    False, 
                    f"Unexpected status code: {response.status_code}",
                    {"response": response.text, "status_code": response.status_code}
                )
                
        except requests.exceptions.RequestException as e:
            self.log_result(
                "Health Check API", 
                False, 
                f"Connection error: {str(e)}",
                {"error_type": type(e).__name__}
            )
    
    def test_templates_api(self):
        """Test GET /api/templates - Get available templates"""
        try:
            response = requests.get(f"{API_BASE}/templates", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if "templates" in data and isinstance(data["templates"], list):
                    templates = data["templates"]
                    expected_templates = ["social_media", "ecommerce", "productivity"]
                    template_ids = [t.get("id") for t in templates]
                    
                    if all(tid in template_ids for tid in expected_templates):
                        self.log_result(
                            "Templates API", 
                            True, 
                            f"All {len(templates)} templates retrieved successfully",
                            {"template_count": len(templates), "template_ids": template_ids}
                        )
                    else:
                        self.log_result(
                            "Templates API", 
                            False, 
                            "Missing expected templates",
                            {"expected": expected_templates, "found": template_ids}
                        )
                else:
                    self.log_result(
                        "Templates API", 
                        False, 
                        "Invalid response format",
                        {"response": data}
                    )
            else:
                self.log_result(
                    "Templates API", 
                    False, 
                    f"Unexpected status code: {response.status_code}",
                    {"response": response.text, "status_code": response.status_code}
                )
                
        except requests.exceptions.RequestException as e:
            self.log_result(
                "Templates API", 
                False, 
                f"Connection error: {str(e)}",
                {"error_type": type(e).__name__}
            )
    
    def test_app_generation(self):
        """Test POST /api/generate - Generate mobile app from prompt"""
        try:
            # Test data for fitness tracking app as requested
            test_payload = {
                "prompt": "I want to build a fitness tracking app with workout logs and progress sharing",
                "app_name": "FitTracker Pro",
                "features": ["workout_logging", "progress_tracking", "social_sharing", "analytics"],
                "template_id": "productivity",
                "style_preferences": {"theme": "modern", "color_scheme": "blue"}
            }
            
            response = requests.post(
                f"{API_BASE}/generate", 
                json=test_payload,
                timeout=30  # Longer timeout for AI processing
            )
            
            if response.status_code == 200:
                data = response.json()
                required_fields = ["success", "project_id", "app_name", "generated_code"]
                
                if all(field in data for field in required_fields):
                    self.project_id = data["project_id"]  # Store for later tests
                    
                    # Check if generated code has required files
                    generated_code = data.get("generated_code", {})
                    expected_files = ["app.json", "package.json", "app/index.tsx"]
                    
                    if all(file in generated_code for file in expected_files):
                        self.log_result(
                            "App Generation API", 
                            True, 
                            f"App generated successfully with project ID: {self.project_id}",
                            {
                                "project_id": self.project_id,
                                "app_name": data["app_name"],
                                "template_used": data.get("template_used"),
                                "files_generated": list(generated_code.keys()),
                                "ai_analysis_available": "ai_analysis" in data
                            }
                        )
                    else:
                        self.log_result(
                            "App Generation API", 
                            False, 
                            "Generated code missing required files",
                            {"expected": expected_files, "found": list(generated_code.keys())}
                        )
                else:
                    self.log_result(
                        "App Generation API", 
                        False, 
                        "Response missing required fields",
                        {"required": required_fields, "found": list(data.keys())}
                    )
            else:
                self.log_result(
                    "App Generation API", 
                    False, 
                    f"Unexpected status code: {response.status_code}",
                    {"response": response.text, "status_code": response.status_code}
                )
                
        except requests.exceptions.RequestException as e:
            self.log_result(
                "App Generation API", 
                False, 
                f"Connection error: {str(e)}",
                {"error_type": type(e).__name__}
            )
    
    def test_project_details(self):
        """Test GET /api/project/{project_id} - Get project details"""
        if not self.project_id:
            self.log_result(
                "Project Details API", 
                False, 
                "No project ID available from app generation test",
                {"note": "App generation must succeed first"}
            )
            return
            
        try:
            response = requests.get(f"{API_BASE}/project/{self.project_id}", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if "success" in data and "project" in data:
                    project = data["project"]
                    required_fields = ["project_id", "app_name", "prompt", "generated_code"]
                    
                    if all(field in project for field in required_fields):
                        self.log_result(
                            "Project Details API", 
                            True, 
                            "Project details retrieved successfully",
                            {
                                "project_id": project["project_id"],
                                "app_name": project["app_name"],
                                "build_status": project.get("build_status", "unknown")
                            }
                        )
                    else:
                        self.log_result(
                            "Project Details API", 
                            False, 
                            "Project data missing required fields",
                            {"required": required_fields, "found": list(project.keys())}
                        )
                else:
                    self.log_result(
                        "Project Details API", 
                        False, 
                        "Invalid response format",
                        {"response": data}
                    )
            elif response.status_code == 404:
                self.log_result(
                    "Project Details API", 
                    False, 
                    "Project not found in database",
                    {"project_id": self.project_id, "status_code": response.status_code}
                )
            else:
                self.log_result(
                    "Project Details API", 
                    False, 
                    f"Unexpected status code: {response.status_code}",
                    {"response": response.text, "status_code": response.status_code}
                )
                
        except requests.exceptions.RequestException as e:
            self.log_result(
                "Project Details API", 
                False, 
                f"Connection error: {str(e)}",
                {"error_type": type(e).__name__}
            )
    
    def test_apk_build(self):
        """Test POST /api/build/{project_id} - Build APK from generated code"""
        if not self.project_id:
            self.log_result(
                "APK Build API", 
                False, 
                "No project ID available from app generation test",
                {"note": "App generation must succeed first"}
            )
            return
            
        try:
            response = requests.post(f"{API_BASE}/build/{self.project_id}", timeout=30)
            
            if response.status_code == 200:
                data = response.json()
                required_fields = ["success", "project_id", "build_status"]
                
                if all(field in data for field in required_fields):
                    if data["build_status"] == "completed":
                        self.log_result(
                            "APK Build API", 
                            True, 
                            "APK build completed successfully",
                            {
                                "project_id": data["project_id"],
                                "build_status": data["build_status"],
                                "apk_url": data.get("apk_url")
                            }
                        )
                    else:
                        self.log_result(
                            "APK Build API", 
                            False, 
                            f"Build failed with status: {data['build_status']}",
                            {"build_status": data["build_status"], "error": data.get("build_error")}
                        )
                else:
                    self.log_result(
                        "APK Build API", 
                        False, 
                        "Response missing required fields",
                        {"required": required_fields, "found": list(data.keys())}
                    )
            elif response.status_code == 404:
                self.log_result(
                    "APK Build API", 
                    False, 
                    "Project not found for build",
                    {"project_id": self.project_id, "status_code": response.status_code}
                )
            else:
                self.log_result(
                    "APK Build API", 
                    False, 
                    f"Unexpected status code: {response.status_code}",
                    {"response": response.text, "status_code": response.status_code}
                )
                
        except requests.exceptions.RequestException as e:
            self.log_result(
                "APK Build API", 
                False, 
                f"Connection error: {str(e)}",
                {"error_type": type(e).__name__}
            )
    
    def test_file_download(self):
        """Test GET /api/download/{project_id}/{filename} - Download files"""
        if not self.project_id:
            self.log_result(
                "File Download API", 
                False, 
                "No project ID available from app generation test",
                {"note": "App generation must succeed first"}
            )
            return
            
        # Test APK download
        try:
            response = requests.get(f"{API_BASE}/download/{self.project_id}/app.apk", timeout=10)
            
            if response.status_code == 200:
                content_type = response.headers.get('content-type', '')
                if 'application/vnd.android.package-archive' in content_type or len(response.content) > 0:
                    apk_success = True
                    apk_message = "APK download successful"
                else:
                    apk_success = False
                    apk_message = "APK download returned invalid content"
            else:
                apk_success = False
                apk_message = f"APK download failed with status: {response.status_code}"
                
        except requests.exceptions.RequestException as e:
            apk_success = False
            apk_message = f"APK download connection error: {str(e)}"
        
        # Test source code ZIP download
        try:
            response = requests.get(f"{API_BASE}/download/{self.project_id}/source.zip", timeout=10)
            
            if response.status_code == 200:
                content_type = response.headers.get('content-type', '')
                if 'application/zip' in content_type or len(response.content) > 0:
                    zip_success = True
                    zip_message = "Source code ZIP download successful"
                else:
                    zip_success = False
                    zip_message = "ZIP download returned invalid content"
            else:
                zip_success = False
                zip_message = f"ZIP download failed with status: {response.status_code}"
                
        except requests.exceptions.RequestException as e:
            zip_success = False
            zip_message = f"ZIP download connection error: {str(e)}"
        
        # Log combined result
        overall_success = apk_success and zip_success
        self.log_result(
            "File Download API", 
            overall_success, 
            f"APK: {apk_message}, ZIP: {zip_message}",
            {
                "apk_download": {"success": apk_success, "message": apk_message},
                "zip_download": {"success": zip_success, "message": zip_message}
            }
        )
    
    def test_ai_integration(self):
        """Test AI Integration (Emergent LLM) functionality"""
        try:
            # Test with a simple prompt to check AI integration
            test_payload = {
                "prompt": "Create a simple todo app with basic task management",
                "app_name": "AI Test App",
                "features": ["task_management"]
            }
            
            response = requests.post(
                f"{API_BASE}/generate", 
                json=test_payload,
                timeout=30
            )
            
            if response.status_code == 200:
                data = response.json()
                ai_analysis = data.get("ai_analysis", "")
                
                if ai_analysis and ai_analysis != "AI processing temporarily unavailable":
                    self.log_result(
                        "AI Integration (Emergent LLM)", 
                        True, 
                        "AI integration working - received analysis from LLM",
                        {"ai_analysis_length": len(ai_analysis), "has_ai_response": True}
                    )
                else:
                    self.log_result(
                        "AI Integration (Emergent LLM)", 
                        False, 
                        "AI integration not working - no valid AI analysis received",
                        {"ai_analysis": ai_analysis, "has_ai_response": False}
                    )
            else:
                self.log_result(
                    "AI Integration (Emergent LLM)", 
                    False, 
                    f"Failed to test AI integration - API error: {response.status_code}",
                    {"status_code": response.status_code, "response": response.text}
                )
                
        except requests.exceptions.RequestException as e:
            self.log_result(
                "AI Integration (Emergent LLM)", 
                False, 
                f"Connection error during AI integration test: {str(e)}",
                {"error_type": type(e).__name__}
            )
    
    def test_mongodb_integration(self):
        """Test MongoDB Integration functionality"""
        # This is tested indirectly through other API calls
        # We'll check if data persistence is working
        
        if not self.project_id:
            self.log_result(
                "MongoDB Integration", 
                False, 
                "Cannot test MongoDB - no project created",
                {"note": "App generation must succeed first"}
            )
            return
        
        try:
            # Try to retrieve the project we created earlier
            response = requests.get(f"{API_BASE}/project/{self.project_id}", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if "project" in data and data["project"].get("project_id") == self.project_id:
                    self.log_result(
                        "MongoDB Integration", 
                        True, 
                        "MongoDB integration working - data persistence confirmed",
                        {"project_retrieved": True, "project_id": self.project_id}
                    )
                else:
                    self.log_result(
                        "MongoDB Integration", 
                        False, 
                        "MongoDB integration issue - data not properly stored/retrieved",
                        {"response": data}
                    )
            elif response.status_code == 500:
                # Check if it's a database connection issue
                response_text = response.text.lower()
                if "database" in response_text or "mongo" in response_text:
                    self.log_result(
                        "MongoDB Integration", 
                        False, 
                        "MongoDB connection error detected",
                        {"status_code": response.status_code, "response": response.text}
                    )
                else:
                    self.log_result(
                        "MongoDB Integration", 
                        False, 
                        "Server error during MongoDB test",
                        {"status_code": response.status_code, "response": response.text}
                    )
            else:
                self.log_result(
                    "MongoDB Integration", 
                    False, 
                    f"Unexpected response during MongoDB test: {response.status_code}",
                    {"status_code": response.status_code, "response": response.text}
                )
                
        except requests.exceptions.RequestException as e:
            self.log_result(
                "MongoDB Integration", 
                False, 
                f"Connection error during MongoDB test: {str(e)}",
                {"error_type": type(e).__name__}
            )
    
    def test_error_handling(self):
        """Test error handling for invalid requests"""
        print("\n=== Testing Error Handling ===")
        
        # Test invalid project ID
        try:
            response = requests.get(f"{API_BASE}/project/invalid_id", timeout=10)
            if response.status_code == 404:
                print("✅ Invalid project ID handling: Correct 404 response")
            else:
                print(f"❌ Invalid project ID handling: Expected 404, got {response.status_code}")
        except Exception as e:
            print(f"❌ Invalid project ID test failed: {e}")
        
        # Test invalid generation request
        try:
            response = requests.post(f"{API_BASE}/generate", json={}, timeout=10)
            if response.status_code in [400, 422]:  # FastAPI validation error
                print("✅ Invalid generation request handling: Correct validation error")
            else:
                print(f"❌ Invalid generation request handling: Expected 400/422, got {response.status_code}")
        except Exception as e:
            print(f"❌ Invalid generation request test failed: {e}")
        
        # Test unsupported file download
        if self.project_id:
            try:
                response = requests.get(f"{API_BASE}/download/{self.project_id}/unsupported.txt", timeout=10)
                if response.status_code == 400:
                    print("✅ Unsupported file type handling: Correct 400 response")
                else:
                    print(f"❌ Unsupported file type handling: Expected 400, got {response.status_code}")
            except Exception as e:
                print(f"❌ Unsupported file type test failed: {e}")
    
    def run_all_tests(self):
        """Run all backend tests"""
        print("\n" + "="*60)
        print("MOBILE APP GENERATOR BACKEND TESTING")
        print("="*60)
        
        # Core API tests
        self.test_health_check()
        self.test_templates_api()
        self.test_app_generation()
        self.test_project_details()
        self.test_apk_build()
        self.test_file_download()
        
        # Integration tests
        self.test_ai_integration()
        self.test_mongodb_integration()
        
        # Error handling tests
        self.test_error_handling()
        
        # Summary
        self.print_summary()
    
    def print_summary(self):
        """Print test summary"""
        print("\n" + "="*60)
        print("TEST SUMMARY")
        print("="*60)
        
        passed = sum(1 for result in self.test_results if result["success"])
        total = len(self.test_results)
        
        print(f"Total Tests: {total}")
        print(f"Passed: {passed}")
        print(f"Failed: {total - passed}")
        print(f"Success Rate: {(passed/total)*100:.1f}%" if total > 0 else "No tests run")
        
        print("\nFailed Tests:")
        failed_tests = [result for result in self.test_results if not result["success"]]
        if failed_tests:
            for result in failed_tests:
                print(f"  ❌ {result['test']}: {result['message']}")
        else:
            print("  None - All tests passed!")
        
        print("\nSuccessful Tests:")
        passed_tests = [result for result in self.test_results if result["success"]]
        for result in passed_tests:
            print(f"  ✅ {result['test']}: {result['message']}")

if __name__ == "__main__":
    tester = MobileAppGeneratorTester()
    tester.run_all_tests()
