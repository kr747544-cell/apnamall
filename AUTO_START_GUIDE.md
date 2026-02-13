# Apna Kishan Mall - Quick Start Guide

## 🚀 Auto Start Options

You now have two easy ways to start your Django project automatically:

### Option 1: Windows Batch File (Recommended for Windows)
- **File**: `start_server.bat`
- **Usage**: Double-click the file or run from command line
- **Features**: 
  - Auto-creates virtual environment if missing
  - Activates virtual environment automatically
  - Installs dependencies if needed
  - Starts Django server
  - Shows server URLs

### Option 2: Python Script (Cross-platform)
- **File**: `start_server.py`
- **Usage**: `python start_server.py`
- **Features**:
  - Works on Windows, Mac, and Linux
  - More detailed output and error handling
  - Auto-runs database migrations
  - Cross-platform virtual environment handling

## 📁 File Locations
Both files are located in: `e:\apnaproject\`

## 🎯 What These Scripts Do Automatically
1. Navigate to the correct project directory (`apna_kishan_mall`)
2. Create virtual environment if it doesn't exist
3. Activate the virtual environment
4. Install required dependencies from `requirements.txt`
5. Run database migrations (Python script only)
6. Start the Django development server
7. **Automatically open the browser** with your project
8. Display the server URLs for easy access

## 🔧 Server URLs
Once started, your project will be available at:
- **Main Website**: http://127.0.0.1:8000/
- **Admin Panel**: http://127.0.0.1:8000/admin/

## ⚡ Quick Usage
### Windows Users:
```bash
# Method 1: Double-click
start_server.bat

# Method 2: From command line
./start_server.bat
```

### All Platforms:
```bash
python start_server.py
```

## 🛑 Stopping the Server
Press `Ctrl+C` in the terminal window to stop the server.

## 📝 Notes
- The batch file is simpler and recommended for Windows users
- The Python script provides more detailed feedback and works on all platforms
- Both scripts handle the virtual environment automatically
- Make sure Python is installed on your system before running these scripts
