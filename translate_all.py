import os
from bs4 import BeautifulSoup, NavigableString
from deep_translator import GoogleTranslator
import time

# Configuration
FONT_LINK_URL = "https://fonts.googleapis.com/css2?family=Noto+Sans+Khmer&display=swap"
FONT_FAMILY = "'Noto Sans Khmer', sans-serif"

translator = GoogleTranslator(source='auto', target='km')

def translate_text(text):
    if not text.strip() or text.strip().isdigit():
        return text
    try:
        # Avoid translating very short strings that might be icons or IDs if they are not words
        if len(text.strip()) < 2 and not text.strip().isalpha():
            return text
        
        # Translation
        translated = translator.translate(text.strip())
        # Preserve leading/trailing whitespace
        prefix = text[:len(text) - len(text.lstrip())]
        suffix = text[len(text.rstrip()):]
        return prefix + translated + suffix
    except Exception as e:
        print(f"Error translating '{text}': {e}")
        return text

def process_html(file_path):
    print(f"Processing {file_path}...")
    with open(file_path, 'r', encoding='utf-8') as f:
        soup = BeautifulSoup(f, 'html.parser')

    # Update lang attribute
    html_tag = soup.find('html')
    if html_tag and html_tag.get('lang') == 'km':
        print(f"Skipping {file_path} (already translated)")
        # Still update fonts if needed
    
    if html_tag:
        html_tag['lang'] = 'km'

    # Update/Add Font Link
    head = soup.find('head')
    if head:
        # Look for existing font links and replace them or add new one
        font_links = head.find_all('link', rel='stylesheet')
        replaced = False
        for link in font_links:
            if 'fonts.googleapis.com' in link.get('href', ''):
                # Only replace if it is indeed Bayon or some other font, not if it's already Noto
                if 'Noto+Sans+Khmer' not in link.get('href', ''):
                    link['href'] = FONT_LINK_URL
                    replaced = True
        if not replaced:
            new_link = soup.new_tag('link', rel='stylesheet', href=FONT_LINK_URL)
            head.append(new_link)

    # Update CSS font-family in <style> or inline styles
    styles = soup.find_all('style')
    for style in styles:
        if style.string:
            style.string = style.string.replace("'Bayon'", FONT_FAMILY)
            style.string = style.string.replace('"Bayon"', FONT_FAMILY)
            style.string = style.string.replace("'Plus Jakarta Sans'", FONT_FAMILY)
            style.string = style.string.replace('"Plus Jakarta Sans"', FONT_FAMILY)
            style.string = style.string.replace('font-family: sans-serif;', f'font-family: {FONT_FAMILY};')

    # Update tailwind config if present in script
    scripts = soup.find_all('script')
    for script in scripts:
        if script.string and 'tailwind.config' in script.string:
            script.string = script.string.replace('"Bayon"', '"Noto Sans Khmer"')
            script.string = script.string.replace("'Bayon'", "'Noto Sans Khmer'")
            script.string = script.string.replace('"Plus Jakarta Sans"', '"Noto Sans Khmer"')
            script.string = script.string.replace("'Plus Jakarta Sans'", "'Noto Sans Khmer'")

    # Translate text nodes
    # We want to avoid translating content of <script> and <style>
    for element in soup.find_all(string=True):
        parent = element.parent
        if parent.name in ['script', 'style', 'title', 'meta']:
            # For <title>, we actually might want to translate it
            if parent.name == 'title':
                translated = translate_text(element)
                element.replace_with(translated)
            continue
        
        # Skip Material Icons
        if parent.has_attr('class') and 'material-symbols-outlined' in parent['class']:
            continue

        if isinstance(element, NavigableString):
            original_text = str(element)
            if original_text.strip():
                translated = translate_text(original_text)
                element.replace_with(translated)
                # Sleep a bit to avoid rate limiting
                time.sleep(0.1)

    # Specific updates for icons or other attributes if needed
    # (e.g. placeholders)
    for tag in soup.find_all(['input', 'textarea']):
        if tag.has_attr('placeholder'):
            tag['placeholder'] = translate_text(tag['placeholder'])

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(str(soup))

def main():
    html_dir = "stitch-screens/html"
    if not os.path.exists(html_dir):
        print(f"Directory {html_dir} not found.")
        return

    for filename in os.listdir(html_dir):
        if filename.endswith(".html"):
            file_path = os.path.join(html_dir, filename)
            process_html(file_path)

if __name__ == "__main__":
    main()
