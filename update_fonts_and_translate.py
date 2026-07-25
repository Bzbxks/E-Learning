import os
import re
from googletrans import Translator

# Initialize translator
translator = Translator()

# Configuration
FONT_LINK = '<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Khmer&display=swap" rel="stylesheet">'
FONT_FAMILY = "'Noto Sans Khmer', sans-serif"

def translate_text(text):
    if not text.strip():
        return text
    try:
        return translator.translate(text, dest='km').text
    except Exception:
        return text

def update_file(file_path):
    print(f"Updating {file_path}...")
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. Update Font Link
    content = re.sub(r'<link href="https://fonts.googleapis.com/css2\?family=Plus\+Jakarta\+Sans:.*?rel="stylesheet">', FONT_LINK, content)
    
    # 2. Update CSS font-family
    content = re.sub(r"font-family:\s*'Plus Jakarta Sans',\s*sans-serif;", f"font-family: {FONT_FAMILY};", content)
    
    # 3. Update tailwind.config fontFamily
    content = re.sub(r'"body-md": \["Plus Jakarta Sans"\]', '"body-md": ["Noto Sans Khmer"]', content)
    # (Need to update other font keys similarly if present)
    content = re.sub(r'\["Plus Jakarta Sans"\]', '["Noto Sans Khmer"]', content)

    # 4. Translate text (simplified approach: only translate visible text inside tags)
    # WARNING: This is a simplistic approach and might break some structures.
    # A more robust approach would parse the DOM.
    def replace_with_translation(match):
        tag_content = match.group(2)
        translated = translate_text(tag_content)
        return f"<{match.group(1)}>{translated}</{match.group(3)}>"

    # This regex is very brittle.
    # content = re.sub(r'<(h1|h2|h3|h4|p|span|a|button|label|li|td|th)([^>]*)>([^<]+)</\1>', replace_with_translation, content, flags=re.IGNORECASE)

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)

# Process all HTML files
html_dir = "stitch-screens/html"
for filename in os.listdir(html_dir):
    if filename.endswith(".html"):
        update_file(os.path.join(html_dir, filename))
