import os
from bs4 import BeautifulSoup

def fix_nav_redesign(file_path):
    print(f"Redesigning nav in {file_path}...")
    with open(file_path, 'r', encoding='utf-8') as f:
        soup = BeautifulSoup(f, 'html.parser')

    nav = soup.find('nav')
    if not nav:
        return

    # Subject Mapping for the "Quiz" icon
    subject_mapping = {
        "03-subject-lessons-history.html": "history",
        "04-subject-lessons-geography.html": "public",
        "05-subject-lessons-moral-civic.html": "gavel",
        "07-subject-lessons-earth-science.html": "science",
        "08-subject-lessons-english.html": "language",
        "09-subject-lessons-khmer.html": "translate",
    }

    filename = os.path.basename(file_path)
    quiz_icon = subject_mapping.get(filename, "question")

    # Standardized Nav Item Structure
    # We'll rebuild the nav contents to ensure perfect symmetry
    links = nav.find_all('a')
    
    # We want to preserve the order: Home, Quiz, Profile
    # Let's define the target links and their properties
    targets = [
        {"href": "10-study-library-dashboard.html", "icon": "home", "text": "ផ្ទះ"},
        {"href": "02-study-quizzes.html", "icon": quiz_icon, "text": "កម្រងសំណួរ"},
        {"href": "01-student-profile.html", "icon": "person", "text": "ប្រវត្តិរូប"},
    ]

    # Clear existing nav content to rebuild
    nav.clear()
    
    for target in targets:
        # Determine if this link is the 'active' one for the current page
        is_active = filename == target["href"] or (filename.startswith("0") and target["href"] == "02-study-quizzes.html" and "quiz" in filename)
        
        # Special case for lesson pages: the quiz link might be a shortcut to the specific subject quiz
        # but for now we keep it simple.
        
        # Create the anchor tag
        a = soup.new_tag('a')
        
        # Active vs Inactive Styles
        if is_active:
            a['class'] = "flex flex-col items-center justify-center bg-primary-fixed/30 text-primary rounded-2xl px-4 py-1.5 scale-95 transition-all duration-200"
            bg_class = "bg-primary/10"
        else:
            a['class'] = "flex flex-col items-center justify-center text-on-surface-variant px-4 py-1.5 hover:bg-primary/5 rounded-2xl transition-all duration-200"
            bg_class = "bg-transparent"
        
        a['href'] = target["href"]
        
        # Icon Container for symmetry
        icon_container = soup.new_tag('div')
        icon_container['class'] = f"flex items-center justify-center w-10 h-10 rounded-full {bg_class} transition-all"
        
        icon_span = soup.new_tag('span')
        icon_span['class'] = "material-symbols-outlined text-[24px]"
        icon_span.string = target["icon"]
        
        icon_container.append(icon_span)
        
        # Text label
        text_span = soup.new_tag('span')
        text_span['class'] = "text-[11px] mt-1"
        text_span.string = target["text"]
        
        a.append(icon_container)
        a.append(text_span)
        nav.append(a)

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(str(soup))

def main():
    html_dir = "stitch-screens/html"
    if not os.path.exists(html_dir):
        print(f"Directory {html_dir} not found.")
        return

    for filename in os.listdir(html_dir):
        if filename.endswith(".html"):
            fix_nav_redesign(os.path.join(html_dir, filename))

if __name__ == "__main__":
    main()
