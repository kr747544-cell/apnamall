#!/usr/bin/env python3
"""
Apna Kishan Mall - Auto Start Server Script
Cross-platform Python script to automate Django server startup
"""

import os
import sys
import subprocess
import platform

def run_command(command, check=True):
    """Run a command and handle errors"""
    try:
        result = subprocess.run(command, shell=True, check=check, capture_output=True, text=True)
        return result.returncode == 0, result.stdout, result.stderr
    except subprocess.CalledProcessError as e:
        return False, e.stdout, e.stderr

def main():
    print("=" * 50)
    print("Apna Kishan Mall - Auto Start Server")
    print("=" * 50)
    print()
    
    # Set project directory
    project_dir = r"e:\apnaproject\apna_kishan_mall"
    
    # Navigate to project directory
    print(f"📁 Navigating to project directory: {project_dir}")
    os.chdir(project_dir)
    print("✅ In project directory")
    print()
    
    # Check if virtual environment exists
    venv_dir = "venv"
    if not os.path.exists(venv_dir):
        print("❌ Virtual environment not found. Creating one...")
        success, stdout, stderr = run_command(f"python -m venv {venv_dir}")
        if success:
            print("✅ Virtual environment created!")
        else:
            print(f"❌ Failed to create virtual environment: {stderr}")
            return
        print()
    
    # Activate virtual environment
    print("🔧 Activating virtual environment...")
    if platform.system() == "Windows":
        activate_script = os.path.join(venv_dir, "Scripts", "activate.bat")
        activate_cmd = f'call "{activate_script}"'
    else:
        activate_script = os.path.join(venv_dir, "bin", "activate")
        activate_cmd = f'source "{activate_script}"'
    
    # For Python, we'll modify the environment directly
    if platform.system() == "Windows":
        venv_python = os.path.join(venv_dir, "Scripts", "python.exe")
    else:
        venv_python = os.path.join(venv_dir, "bin", "python")
    
    if not os.path.exists(venv_python):
        print(f"❌ Python executable not found in virtual environment: {venv_python}")
        return
    
    print("✅ Virtual environment ready")
    print()
    
    # Check/install dependencies
    print("📦 Checking dependencies...")
    requirements_file = "requirements.txt"
    if os.path.exists(requirements_file):
        success, stdout, stderr = run_command(f'"{venv_python}" -m pip install -r {requirements_file}', check=False)
        if success or "already satisfied" in stdout.lower():
            print("✅ Dependencies installed/verified")
        else:
            print(f"❌ Failed to install dependencies: {stderr}")
            return
    else:
        print("⚠️  No requirements.txt found")
    print()
    
    # Optional: Run migrations
    print("🗄️ Running database migrations...")
    success, stdout, stderr = run_command(f'"{venv_python}" manage.py migrate', check=False)
    if success:
        print("✅ Migrations completed")
    else:
        print("⚠️  Migration completed with warnings or not needed")
    print()
    
    # Start the server
    print("🚀 Starting Django server...")
    print()
    print("=" * 50)
    print("Server is starting at:")
    print("  Website: http://127.0.0.1:8000/")
    print("  Admin:   http://127.0.0.1:8000/admin/")
    print("=" * 50)
    print()
    print("Press Ctrl+C to stop the server")
    print()
    
    # Open browser automatically
    import webbrowser
    print("🌐 Opening browser...")
    webbrowser.open("http://127.0.0.1:8000/")
    
    # Run the server (this will block until stopped)
    try:
        subprocess.run([venv_python, "manage.py", "runserver"], check=True)
    except KeyboardInterrupt:
        print("\n👋 Server stopped by user")
    except Exception as e:
        print(f"❌ Failed to start server: {e}")

if __name__ == "__main__":
    main()
