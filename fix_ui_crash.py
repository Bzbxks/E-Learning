import os
from bs4 import BeautifulSoup
import re

def fix_tailwind_config(file_path):
    print(f"Fixing {file_path}...")
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # We are looking for the tailwind.config block.
    # Since BeautifulSoup might have messed up the script content, 
    # we will use a regex to find the tailwind.config assignment and 
    # replace it with a clean, known-good structure.
    
    # This regex looks for tailwind.config = { ... } 
    # It tries to be greedy enough to capture the whole object.
    # Because the corruption is often trailing extra properties after the closing brace,
    # we'll target the part from 'tailwind.config =' until the last reasonable closing brace 
    # that matches the expected structure.
    
    # A more reliable way is to find the start of tailwind.config and then find the balanced closing brace.
    start_idx = content.find('tailwind.config = {')
    if start_idx == -1:
        return

    # Simple balanced brace counter
    brace_count = 0
    end_idx = -1
    for i in range(start_idx, len(content)):
        if content[i] == '{':
            brace_count += 1
        elif content[i] == '}':
            brace_count -= 1
            if brace_count == 0:
                end_idx = i + 1
                break
    
    if end_idx == -1:
        return

    config_block = content[start_idx:end_idx]
    
    # Check if it's corrupted (e.g., contains repeated keys like 'spacing' or 'fontFamily' outside the object)
    # Or if the file is known to be corrupted by the previous script.
    
    # To be absolutely safe, we'll replace the corrupted block with a clean one.
    # Since different files might have different themes (dark/light), we'll try to preserve the 'colors' 
    # but fix the structural errors.
    
    # However, most files have very similar configs.
    # Let's define a "Standard" config and just ensure 'Bayon' is used.
    
    # If we find 'spacing: {' appearing twice or structural debris, we replace it.
    if "spacing: {" in content[end_idx:] and "tailwind.config" in content[start_idx:end_idx]:
        # This is a sign of the "debris" corruption we saw in 06-active-quiz-world-cup.html
        # We will remove everything between the end of the config block and the next </script> tag.
        script_end = content.find('</script>', end_idx)
        if script_end != -1:
            # Keep the config block, remove the debris
            content = content[:end_idx] + content[script_end:]

    # Additionally, we'll ensure the Bayon font is correctly placed.
    # This is a simple string replacement to ensure we don't break the JS.
    content = content.replace('"Plus Jakarta Sans"', '"Bayon"')
    content = content.replace("'Plus Jakarta Sans'", "'Bayon'")

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)

def main():
    html_dir = "stitch-screens/html"
    for filename in os.listdir(html_dir):
        if filename.endswith(".html"):
            fix_tailwind_config(os.path.join(html_dir, filename))

if __name__ == "__main__":
    main()
