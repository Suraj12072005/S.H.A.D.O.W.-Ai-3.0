import os
import subprocess
import time
import shutil
import warnings
import webbrowser
from pathlib import Path
import pyautogui
from pywinauto import Application  # type: ignore
from dotenv import dotenv_values
from groq import Groq

warnings.filterwarnings("ignore")

# ================== ENV / API KEY ================== #
env_vars = dotenv_values(".env")
GroqAPIKey = env_vars.get("GroqAPIKey")
client = Groq(api_key=GroqAPIKey) if GroqAPIKey else None

# ================== AI Code Writer ================== #
messages = []
SystemChatBot = [
    {"role": "system",
     "content": "You are a professional code generator. Write only clean code, without explanation."}
]

def generate_code_with_ai(prompt: str) -> str:
    """Generate code using Groq AI"""
    if not client:
        return "<!-- Error: Missing API key -->"

    try:
        messages.append({"role": "user", "content": prompt})
        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=SystemChatBot + messages,
            max_tokens=2048,
            temperature=0.7,
            stream=True
        )
        answer = ""
        for chunk in completion:
            if chunk.choices[0].delta.content:
                answer += chunk.choices[0].delta.content
        return answer.strip()
    except Exception as e:
        return f"<!-- Error generating code: {e} -->"

# ================== Clean AI Output ================== #
def clean_code_output(raw_code: str) -> str:
    """Remove markdown style code fences"""
    cleaned = raw_code.strip()
    if cleaned.startswith("```"):
        cleaned = "\n".join(cleaned.splitlines()[1:])
    if cleaned.endswith("```"):
        cleaned = "\n".join(cleaned.splitlines()[:-1])
    return cleaned.strip()

# ================== Project Creator with Typing ================== #
def create_project_with_files(project_name, prompt,
                              vscode_path=None,
                              typing_interval=0.03,
                              startup_wait=2.0):
    """
    Generate multi-file projects (HTML, CSS, JS, Python, Java) with typing animation.
    """

    base_folder = Path.cwd() / "ShadowProjects"
    project_path = base_folder / project_name
    project_path.mkdir(parents=True, exist_ok=True)

    # Detect which files to generate
    prompt_lower = prompt.lower()
    files_to_generate = []

    if "html" in prompt_lower:
        files_to_generate.append(("index.html", "Write only HTML code for: " + prompt))
    if "css" in prompt_lower:
        files_to_generate.append(("style.css", "Write only CSS code for: " + prompt))
    if "js" in prompt_lower or "javascript" in prompt_lower:
        files_to_generate.append(("script.js", "Write only JavaScript code for: " + prompt))
    if "python" in prompt_lower or "py " in prompt_lower:
        files_to_generate.append(("main.py", "Write only Python code for: " + prompt))
    if "java" in prompt_lower:
        files_to_generate.append(("Main.java", "Write only Java code for: " + prompt))

    if not files_to_generate:
        files_to_generate.append(("index.html", prompt))

    # Detect VS Code
    if vscode_path is None:
        code_cli = shutil.which("code")
        vscode_cmd = code_cli if code_cli else r"C:\Users\suraj\AppData\Local\Programs\Microsoft VS Code\Code.exe"
    else:
        vscode_cmd = vscode_path

    # Sequentially generate & type code into each file
    for filename, sub_prompt in files_to_generate:
        file_path = project_path / filename

        # Generate AI code
        code = generate_code_with_ai(sub_prompt)
        code = clean_code_output(code)

        # Open file in VS Code
        try:
            proc = subprocess.Popen([vscode_cmd, str(file_path)])
        except Exception:
            os.startfile(str(file_path))
            proc = None

        time.sleep(startup_wait)

        # Focus VS Code window
        try:
            if proc is not None:
                app = Application(backend="uia").connect(process=proc.pid, timeout=3)
                win = app.top_window()
                win.set_focus()
        except Exception:
            pass

        # Clear file & type animation
        try:
            pyautogui.hotkey('ctrl', 'a')
            time.sleep(0.2)
            pyautogui.press('backspace')
            time.sleep(0.2)

            for line in code.splitlines():
                pyautogui.typewrite(line, interval=typing_interval)
                pyautogui.press('enter')
                time.sleep(0.05)

            pyautogui.hotkey('ctrl', 's')
            print(f"✅ Finished typing {filename}")
        except Exception:
            file_path.write_text(code, encoding="utf-8")

        time.sleep(1)

    # Run project after all files complete
    if any(f.endswith(".html") for f, _ in files_to_generate):
        print("🌐 Opening project in browser...")
        webbrowser.open_new_tab(str(project_path / "index.html"))
    elif any(f.endswith(".py") for f, _ in files_to_generate):
        print("▶️ Running Python project...")
        subprocess.Popen(["python", str(project_path / "main.py")])
    elif any(f.endswith(".java") for f, _ in files_to_generate):
        print("☕ Compiling and running Java project...")
        os.system(f"cd {project_path} && javac Main.java && java Main")

# ================== Example ================== #
if __name__ == "__main__":
    create_project_with_files(
        project_name="LoginPage",
        prompt="Create a login page in HTML CSS JS",
        typing_interval=0.04,
        startup_wait=2.0
    )
