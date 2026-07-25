import os
from bs4 import BeautifulSoup

def fix_nav_icons(file_path):
    print(f"Checking nav icons in {file_path}...")
    with open(file_path, 'r', encoding='utf-8') as f:
        soup = BeautifulSoup(f, 'html.parser')

    nav = soup.find('nav')
    if not nav:
        return

    # We want to ensure:
    # 1. Home icon is 'home'
    # 2. Quiz icon is 'question' (or 'quiz' if preferred, but 'question' is used here)
    # 3. Profile icon is 'person'
    
    # Find all links in nav
    links = nav.find_all('a')
    changed = False
    
    for link in links:
        href = link.get('href', '')
        icon = link.find('span', class_='material-symbols-outlined')
        
        if icon:
            # Home
            if '10-study-library-dashboard.html' in href:
                if icon.text.strip() != 'home':
                    icon.string = 'home'
                    changed = True
            # Quizzes
            elif '02-study-quizzes.html' in href:
                if icon.text.strip() != 'question':
                    icon.string = 'question'
                    changed = True
            # Profile
            elif '01-student-profile.html' in href:
                if icon.text.strip() != 'person':
                    icon.string = 'person'
                    changed = True

    if changed:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(str(soup))
        print(f"Fixed nav icons in {file_path}")

def main():
    html_dir = "stitch-screens/html"
    if not os.path.exists(html_dir):
        print(f"Directory {html_dir} not found.")
        return

    for filename in os.listdir(html_dir):
        if filename.endswith(".html"):
            fix_nav_icons(os.path.join(html_dir, filename))

if __name__ == "__main__":
    main()
