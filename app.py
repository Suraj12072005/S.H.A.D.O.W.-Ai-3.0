import sys
import os
import json
import psutil
import datetime
import asyncio
import threading
import time
import requests

from flask import Flask, render_template, request, jsonify, send_from_directory
from flask_cors import CORS
from dotenv import load_dotenv
from bs4 import BeautifulSoup

# -----------------------------
# Debug Info
# -----------------------------
print("📂 Current working directory:", os.getcwd())
print("📁 Backend folder exists?:", os.path.exists('Backend'))
print("📄 Files in Backend:", os.listdir('Backend') if os.path.exists('Backend') else "Backend not found")

# -----------------------------
# Import Backend Modules
# -----------------------------
from Backend.RealtimeSearchEngine import RealtimeSearchEngine
from Backend.Chatbot import ChatBot
from Backend.Model import FirstLayerDMM
from Backend.Automation import Automation
from Backend import project_creator   # ✅ Added Project Creator

# -----------------------------
# Load Environment Variables
# -----------------------------
load_dotenv()

# -----------------------------
# Create Flask App
# -----------------------------
app = Flask(__name__, template_folder="Frontend", static_folder="Frontend/static")
CORS(app)

# -----------------------------
# System Monitoring Data
# -----------------------------
system_data = {
    'cpu': 0,
    'memory': {'used': 0, 'total': 0, 'percent': 0},
    'storage': {'used': 0, 'total': 0, 'percent': 0},
    'battery': {'charging': None, 'percent': 0},
    'network': {'ip': '192.168.1.4', 'bandwidth': '7.1 Mbps / 59.5 Mbps', 'connection': 'SHADOW_NET_5G - 89%'}
}

def update_system_data():
    """Background thread to monitor system stats."""
    while True:
        try:
            # CPU
            system_data['cpu'] = round(psutil.cpu_percent(interval=1), 1)

            # Memory
            memory = psutil.virtual_memory()
            system_data['memory'] = {
                'used': round(memory.used / (1024**3), 1),
                'total': round(memory.total / (1024**3), 1),
                'percent': round(memory.percent, 1)
            }

            # Storage
            disk = psutil.disk_usage('/')
            system_data['storage'] = {
                'used': round(disk.used / (1024**3), 1),
                'total': round(disk.total / (1024**3), 1),
                'percent': round((disk.used / disk.total) * 100, 1)
            }

            # Battery
            battery = psutil.sensors_battery()
            if battery:
                system_data['battery'] = {
                    'charging': battery.power_plugged,
                    'percent': round(battery.percent, 1)
                }
            else:
                system_data['battery'] = {'charging': True, 'percent': 100}

        except Exception as e:
            print(f"⚠️ Error updating system data: {e}")

        time.sleep(2)

# Start system monitoring thread
threading.Thread(target=update_system_data, daemon=True).start()

# -----------------------------
# Routes (Frontend Pages)
# -----------------------------
@app.route('/')
def index():
    return render_template("index.html")

@app.route('/about')
def about():
    return render_template("about.html")

@app.route('/versions')
def versions():
    return render_template("version.html")

@app.route('/admin')
def admin():
    return render_template("admin.html")

@app.route('/chat')
def chat():
    return render_template("chat.html")

@app.route('/login')
def login():
    return render_template("login.html")

@app.route('/static/<path:filename>')
def static_files(filename):
    return send_from_directory('Frontend/static', filename)

# -----------------------------
# API Endpoints
# -----------------------------
@app.route('/system-data')
def get_system_data():
    return jsonify(system_data)

@app.route('/api/chat', methods=['POST'])
def chat_endpoint():
    try:
        data = request.get_json()
        user_message = data.get('message', '')
        if not user_message:
            return jsonify({'error': 'No message provided'}), 400

        decision = FirstLayerDMM(user_message)
        response = ""

        for task in decision:
            if task.startswith('general'):
                response = ChatBot(task.replace('general', '').strip())
            elif task.startswith('realtime'):
                response = RealtimeSearchEngine(task.replace('realtime', '').strip())
            elif any(task.startswith(prefix) for prefix in 
                     ['open', 'close', 'play', 'content', 'google search', 'youtube search', 'system', 'create project']):
                asyncio.run(Automation([task]))
                response = f"Executing: {task}"
            else:
                response = ChatBot(user_message)

        return jsonify({
            'response': response,
            'decision': decision,
            'timestamp': datetime.datetime.now().isoformat()
        })

    except Exception as e:
        print(f"⚠️ Chat error: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/voice-recognition', methods=['POST'])
def voice_recognition():
    try:
        return jsonify({'status': 'listening', 'message': 'Voice recognition started'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/automation', methods=['POST'])
def automation_endpoint():
    try:
        data = request.get_json()
        commands = data.get('commands', [])
        if not commands:
            return jsonify({'error': 'No commands provided'}), 400

        result = asyncio.run(Automation(commands))
        return jsonify({'status': 'success', 'result': result, 'commands_executed': commands})

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/create-project', methods=['POST'])
def create_project():
    try:
        data = request.get_json()
        project_name = data.get('name', 'NewProject')
        prompt = data.get('prompt', 'Create a basic HTML project')

        project_creator.create_project_with_files(
            project_name=project_name,
            prompt=prompt
        )
        return jsonify({'status': 'success', 'project': project_name})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/weather')
def get_weather():
    try:
        api_key = os.getenv("WEATHER_API_KEY")
        city = "Yeola"

        url = f"http://api.openweathermap.org/data/2.5/weather?q={city}&appid={api_key}&units=metric"
        response = requests.get(url)
        data = response.json()

        if data.get("cod") != 200:
            return jsonify({'error': data.get("message", "Weather data not available")}), 400

        return jsonify({
            'city': city.upper() + " CITY",
            'temperature': f"{data['main']['temp']}°C",
            'condition': data['weather'][0]['description'].upper(),
            'humidity': f"{data['main']['humidity']}%",
            'wind': f"{data['wind']['speed']} km/h"
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/network-info')
def get_network_info():
    try:
        return jsonify(system_data['network'])
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# -----------------------------
# Start Server
# -----------------------------
if __name__ == "__main__":
    os.makedirs('Data', exist_ok=True)
    os.makedirs('Backend', exist_ok=True)
    os.makedirs('Frontend', exist_ok=True)
    os.makedirs('Frontend/static', exist_ok=True)

    print("\n🚀 SHADOW AI Server Starting...")
    print("📊 System monitoring active")
    print("🤖 AI modules loaded")
    print("✨ Server running on http://localhost:5000\n")

    app.run(debug=True, host='0.0.0.0', port=5000, use_reloader=False)



