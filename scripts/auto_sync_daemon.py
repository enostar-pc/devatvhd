"""
DEVA TV - Background Auto-Sync Daemon
Runs periodically in the background to automatically sync new videos and live streams
from YouTube channel @devatvin into the website project.
"""

import time
import sys
import os

# Add parent directory
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from scripts.fetch_youtube import fetch_youtube_feed

INTERVAL_MINUTES = 10

def start_daemon():
    print(f"=====================================================")
    print(f" DEVA TV YouTube Auto-Sync Daemon Started")
    print(f" Monitoring channel @devatvin every {INTERVAL_MINUTES} minutes")
    print(f" Press Ctrl+C to stop.")
    print(f"=====================================================")
    
    while True:
        try:
            print(f"\n[{time.strftime('%Y-%m-%d %H:%M:%S')}] Checking YouTube for new programs...")
            fetch_youtube_feed()
        except Exception as e:
            print(f"Error during auto-sync: {e}")
        
        print(f"Next automatic check in {INTERVAL_MINUTES} minutes...")
        time.sleep(INTERVAL_MINUTES * 60)

if __name__ == "__main__":
    start_daemon()
