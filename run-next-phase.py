#!/usr/bin/env python3
"""
Manual phase runner for QT Course Platform
Run this script to execute the next phase
"""

import subprocess
import sys
import os

def run_next_phase():
    """Execute the next phase of course building"""
    script_path = "/data/.openclaw/workspace/qc-knowledge-base/products/qt/interactive-course-platform/build-automation.py"
    
    if not os.path.exists(script_path):
        print("❌ Build automation script not found!")
        return False
    
    try:
        result = subprocess.run([sys.executable, script_path], 
                              cwd=os.path.dirname(script_path),
                              capture_output=True, 
                              text=True)
        
        print("STDOUT:", result.stdout)
        if result.stderr:
            print("STDERR:", result.stderr)
            
        return result.returncode == 0
        
    except Exception as e:
        print(f"❌ Error running build script: {e}")
        return False

if __name__ == "__main__":
    print("🔄 Running next phase of QT Interactive Course Platform...")
    success = run_next_phase()
    
    if success:
        print("✅ Phase completed successfully!")
    else:
        print("❌ Phase execution failed!")