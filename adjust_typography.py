import os
from bs4 import BeautifulSoup

def adjust_typography(file_path):
    print(f"Adjusting typography in {file_path}...")
    with open(file_path, 'r', encoding='utf-8') as f:
        soup = BeautifulSoup(f, 'html.parser')

    # Elements to target:
    # 1. Reduce font sizes in [xxpx] classes
    # 2. Remove 'font-bold', 'font-extrabold', 'font-semibold'
    
    # Target specific size thresholds
    size_map = {
        "text-[28px]": "text-[22px]",
        "text-[24px]": "text-[20px]",
        "text-[20px]": "text-[18px]",
        "text-[18px]": "text-[16px]",
        "text-[16px]": "text-[14px]",
        "text-[14px]": "text-[13px]",
        "text-[12px]": "text-[11px]",
    }

    # Bold classes to remove
    bold_classes = ["font-bold", "font-extrabold", "font-semibold"]

    for tag in soup.find_all(True):
        if tag.has_attr('class'):
            classes = tag['class']
            new_classes = []
            for cls in classes:
                # Adjust size
                if cls in size_map:
                    new_classes.append(size_map[cls])
                # Remove bold
                elif cls in bold_classes:
                    continue
                else:
                    new_classes.append(cls)
            
            if new_classes != classes:
                tag['class'] = new_classes

    # Specific fix for <h1> and <h2> that might have inline-like bolding via classes
    # (handled by the loop above, but let's double check for 'font-bold' on headings)

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(str(soup))

def main():
    html_dir = "stitch-screens/html"
    if not os.path.exists(html_dir):
        print(f"Directory {html_dir} not found.")
        return

    for filename in os.listdir(html_dir):
        if filename.endswith(".html"):
            adjust_typography(os.path.join(html_dir, filename))

if __name__ == "__main__":
    main()
