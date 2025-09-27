# ==============================================================
#                       Automation.py (VS Code Integrated Typing)
# ==============================================================

import asyncio
from AppOpener import close, open as appopen
from pywhatkit import search, playonyt
from dotenv import dotenv_values
from groq import Groq
import webbrowser
import subprocess
import requests
import keyboard
import os
import psutil
from ctypes import cast, POINTER
from comtypes import CLSCTX_ALL
from pycaw.pycaw import AudioUtilities, IAudioEndpointVolume
import time

# Import Project Creator
import Backend.project_creator as project_creator

# ================== ENV / API KEY ================== #
env_vars = dotenv_values(".env")
GroqAPIKey = env_vars.get("GroqAPIKey")
client = Groq(api_key=GroqAPIKey) if GroqAPIKey else None

# ================== WEB APPS MAPPING ================== #
WEB_APPS = {
    "whatsapp": "https://web.whatsapp.com",
    "linkedin": "https://www.linkedin.com",
    "youtube": "https://www.youtube.com",
}

# ================== GOOGLE SEARCH ================== #
def GoogleSearch(topic):
    search(topic)
    return True

# ================== CONTENT WRITER (VS Code) ================== #
def Content(topic: str):
    """Generate AI-written content using VS Code automation"""
    try:
        project_name = topic.replace("content", "").strip().replace(" ", "_") or "shadow_content"

        project_creator.create_project_with_files(
            project_name=project_name,
            prompt=topic,
            typing_interval=0.03,
            startup_wait=2.0
        )
        return True
    except Exception as e:
        print(f"Error creating content in VS Code: {e}")
        return False

# ================== YOUTUBE ================== #
def YouTubeSearch(topic):
    webbrowser.open(f"https://www.youtube.com/results?search_query={topic}")
    return True

def PlayYoutube(query):
    try:
        playonyt(query)
        return True
    except Exception as e:
        print(f"Error playing YouTube video: {e}")
        return False

# ================== OPEN APP / WEB ================== #
def OpenWeb(url: str):
    if not url.startswith("http"):
        url = "https://" + url
    try:
        webbrowser.open(url)
        return True
    except Exception as e:
        print(f"Error opening website {url}: {e}")
        return False

def OpenApp(app, sess=requests.session()):
    app = app.lower().strip()
    if not app.endswith(" app"):
        try:
            appopen(app, match_closest=True, output=True, throw_error=True)
            return True
        except:
            if app in WEB_APPS:
                webbrowser.open(WEB_APPS[app])
            else:
                webbrowser.open(f"https://{app}.com")
            return True
    else:
        base_app = app.replace(" app", "").strip()
        try:
            appopen(base_app, match_closest=True, output=True, throw_error=True)
            return True
        except:
            webbrowser.open(f"https://play.google.com/store/search?q={base_app}")
            return True

def CloseApp(app):
    if "chrome" in app.lower():
        try:
            subprocess.run(["taskkill", "/f", "/im", "chrome.exe"], check=True)
            return True
        except:
            pass
    try:
        close(app, match_closest=True, output=True, throw_error=True)
        return True
    except Exception as e:
        print(f"Error closing {app}: {e}")
        return False

# ================== SYSTEM COMMANDS ================== #
def System(command):
    try:
        if "volume" in command:
            if "%" in command:
                percent = int(command.replace("volume", "").replace("%", "").strip())
                percent = max(0, min(100, percent))
                devices = AudioUtilities.GetSpeakers()
                interface = devices.Activate(IAudioEndpointVolume._iid_, CLSCTX_ALL, None)
                volume = cast(interface, POINTER(IAudioEndpointVolume))
                volume.SetMasterVolumeLevelScalar(percent/100, None)
                return True
            elif "mute" in command:
                keyboard.press_and_release("volume mute")
            elif "up" in command:
                keyboard.press_and_release("volume up")
            elif "down" in command:
                keyboard.press_and_release("volume down")

        elif "brightness" in command:
            percent = int(command.replace("brightness", "").replace("%", "").strip())
            percent = max(0, min(100, percent))
            os.system(f"powershell (Get-WmiObject -Namespace root/WMI -Class WmiMonitorBrightnessMethods).WmiSetBrightness(1,{percent})")
            return True

        elif "battery" in command:
            battery = psutil.sensors_battery()
            if battery:
                return battery.percent
            else:
                return False
        return True
    except Exception as e:
        print(f"Error executing system command {command}: {e}")
        return False

# ================== PROJECT CREATION ================== #
def CreateProject(prompt):
    try:
        project_name = prompt.split("project")[-1].strip().replace(" ", "_") or "ShadowProject"
        project_creator.create_project_with_files(
            project_name=project_name,
            prompt=prompt
        )
        return True
    except Exception as e:
        print(f"Error creating project: {e}")
        return False

# ================== AUTOMATION ENGINE ================== #
async def TranslateAndExecute(commands: list[str]):
    funcs = []
    for command in commands:
        if command.startswith("open "):
            funcs.append(asyncio.to_thread(OpenApp, command.removeprefix("open ").strip()))
        elif command.startswith("close "):
            funcs.append(asyncio.to_thread(CloseApp, command.removeprefix("close ").strip()))
        elif command.startswith("play "):
            funcs.append(asyncio.to_thread(PlayYoutube, command.removeprefix("play ").strip()))
        elif command.startswith("content "):
            funcs.append(asyncio.to_thread(Content, command.removeprefix("content ").strip()))
        elif command.startswith("google search "):
            funcs.append(asyncio.to_thread(GoogleSearch, command.removeprefix("google search ").strip()))
        elif command.startswith("youtube search "):
            funcs.append(asyncio.to_thread(YouTubeSearch, command.removeprefix("youtube search ").strip()))
        elif command.startswith("system "):
            funcs.append(asyncio.to_thread(System, command.removeprefix("system ").strip()))
        elif command.startswith("create project"):
            funcs.append(asyncio.to_thread(CreateProject, command.removeprefix("create project").strip()))
        else:
            print(f"No function found for command: {command}")
    if funcs:
        results = await asyncio.gather(*funcs, return_exceptions=True)
        for result in results:
            yield result

async def Automation(commands: list[str]):
    results = []
    async for result in TranslateAndExecute(commands):
        results.append(result)
    return True

# ================== TEST ================== #
if __name__ == "__main__":
    test_commands = [
        "system volume 30%",
        "system brightness 40%",
        "system battery",
        "open notepad",
        "open github web",
        "open whatsapp",
        "play bollywood songs",
        "create project login page in html css js",
        "content write essay on ai future"
    ]
    asyncio.run(Automation(test_commands))
