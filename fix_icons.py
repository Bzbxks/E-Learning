import os
from bs4 import BeautifulSoup

# Icon mapping
ICON_MAP = {
    "ប្រវត្តិសាស្ត្រ": "history",
    "ភូមិសាស្ត្រ": "public",
    "សីលធម៌-ពលរដ្ឋ": "balance",
    "វិទ្យាសាស្ត្រផែនដី": "terrain",
    "ភាសាអង់គ្លេស": "abc",
    "ខ្មែរ": "font_download"
}

def fix_icons(file_path):
    print(f"Fixing icons in {file_path}...")
    with open(file_path, 'r', encoding='utf-8') as f:
        soup = BeautifulSoup(f, 'html.parser')

    # Find containers with w-10 h-10 and bg-primary/10 (or similar)
    # The structure is:
    # <a>
    #   <div>
    #      <span>icon</span>
    #   </div>
    #   <h4>Subject Name</h4>
    # </a>

    for link in soup.find_all('a', class_='group'):
        h4 = link.find('h4')
        if not h4:
            continue
            
        subject_name = h4.text.strip()
        icon_span = link.find('span', class_='material-symbols-outlined')
        
        if not icon_span or subject_name not in ICON_MAP:
            continue
            
        # Update icon
        new_icon = ICON_MAP[subject_name]
        icon_span.string = new_icon
        
        # Ensure icon is small (text-[20px] seems good)
        if 'text-[20px]' not in icon_span['class']:
             # Remove existing text-xx class
            for cls in icon_span.get('class', []):
                if cls.startswith('text-'):
                    icon_span['class'].remove(cls)
            icon_span['class'].append('text-[20px]')

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(str(soup))

html_dir = "stitch-screens/html"
for filename in os.listdir(html_dir):
    if filename.endswith(".html"):
        fix_icons(os.path.join(html_dir, filename))
print("Icons fixed.")
