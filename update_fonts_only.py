import os, re
FONT_LINK = '<link href="https://fonts.googleapis.com/css2?family=Battambang&display=swap" rel="stylesheet">'
FONT_FAMILY = "'Battambang', sans-serif"
html_dir = 'stitch-screens/html'
for filename in os.listdir(html_dir):
    if filename.endswith('.html'):
        path = os.path.join(html_dir, filename)
        with open(path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # 1. Update/Inject Font Link
        content = re.sub(r'<link href="https://fonts\.googleapis\.com/css2\?family=[^&]+&display=swap" rel="stylesheet[^>]*>', FONT_LINK, content)
        if FONT_LINK not in content:
             content = content.replace('</head>', f'{FONT_LINK}</head>')

        # 2. Update CSS font-family
        # Replace previous font families with Battambang
        for old_font in ["'Noto Sans Khmer'", "'Siemreap'", "'Bayon'", "'Plus Jakarta Sans'"]:
            content = content.replace(f"{old_font}, sans-serif", FONT_FAMILY)
        
        # 3. Apply Bold to Headers and Titles
        header_style = '<style>h1, h2, h3, h4, h5, h6, title { font-family: ' + FONT_FAMILY + '; font-weight: bold; }</style>'
        if '<style>h1, h2' not in content:
            content = content.replace('</head>', f'{header_style}</head>')
        
        # 4. Update Tailwind config
        content = re.sub(r'["\'](Noto Sans Khmer|Siemreap|Bayon|Plus Jakarta Sans)["\']', '"Battambang"', content)
        
        with open(path, 'w', encoding='utf-8') as f:
            f.write(content)
print("Fonts updated to Battambang.")
