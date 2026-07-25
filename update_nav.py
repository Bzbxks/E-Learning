import os
from bs4 import BeautifulSoup

def update_nav_icons(file_path):
    print(f"Updating nav icons in {file_path}...")
    with open(file_path, 'r', encoding='utf-8') as f:
        soup = BeautifulSoup(f, 'html.parser')

    # Find navigation links
    nav = soup.find('nav')
    if not nav:
        return

    # Find the link that goes to 02-study-quizzes.html
    quiz_link = nav.find('a', href='02-study-quizzes.html')
    if quiz_link:
        icon_span = quiz_link.find('span', class_='material-symbols-outlined')
        if icon_span:
            # Change icon to 'quiz'
            icon_span.string = 'quiz'

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(str(soup))

html_dir = "stitch-screens/html"
for filename in os.listdir(html_dir):
    if filename.endswith(".html"):
        update_nav_icons(os.path.join(html_dir, filename))
print("Nav icons updated.")
