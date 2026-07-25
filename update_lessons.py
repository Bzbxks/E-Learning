import os
import re

files = [
    "stitch-screens/html/03-subject-lessons-history.html",
    "stitch-screens/html/04-subject-lessons-geography.html",
    "stitch-screens/html/05-subject-lessons-moral-civic.html",
    "stitch-screens/html/07-subject-lessons-earth-science.html",
    "stitch-screens/html/08-subject-lessons-english.html",
    "stitch-screens/html/09-subject-lessons-khmer.html",
    "stitch-screens/html/template-lesson.html",
]

data = [
    (2025, "ថ្ងៃទី២៨ និង ២៩ ខែសីហា ឆ្នាំ២០២៥", "counter_1"),
    (2024, "ថ្ងៃទី២៥ និង ២៦ ខែសីហា ឆ្នាំ២០២៤", "counter_2"),
    (2023, "ថ្ងៃទី២០ និង ២១ ខែសីហា ឆ្នាំ២០២៣", "counter_3"),
    (2022, "ថ្ងៃទី១៥ និង ១៦ ខែសីហា ឆ្នាំ២០២២", "counter_4"),
    (2021, "ថ្ងៃទី១០ និង ១១ ខែសីហា ឆ្នាំ២០២១", "counter_5"),
    (2020, "ថ្ងៃទី៥ និង ៦ ខែសីហា ឆ្នាំ២០២០", "counter_6"),
    (2019, "ថ្ងៃទី៣០ និង ៣១ ខែសីហា ឆ្នាំ២០១៩", "counter_7"),
    (2018, "ថ្ងៃទី២២ និង ២៣ ខែសីហា ឆ្នាំ២០១៨", "counter_8"),
    (2017, "ថ្ងៃទី១២ និង ១៣ ខែសីហា ឆ្នាំ២០១៧", "counter_9"),
    (2016, "ថ្ងៃទី១ និង ២ ខែសីហា ឆ្នាំ២០១៦", "counter_10"),
]

template = """  <button onclick="showAnswer({year})" class="w-full p-4 bg-surface-container rounded-lg card-shadow border-l-4 border-tertiary flex items-center justify-between group active:scale-[0.98] transition-all">
    <div class="flex items-center gap-md">
      <div class="w-12 h-12 bg-tertiary/10 rounded-lg flex items-center justify-center text-tertiary">
        <span class="material-symbols-outlined text-2xl" style="font-variation-settings: &quot;FILL&quot; 1;">{icon}</span>
      </div>
      <div>
        <h4 class="font-body-lg text-body-lg font-bold text-on-surface">{year}</h4>
        <span class="font-label-md text-label-md text-on-surface-variant">{date}</span>
      </div>
    </div>
  </button>"""

replacement = "  <!-- BACII Exam Cards -->\n" + "\n".join([template.format(year=y, date=d, icon=i) for y, d, i in data])

for file_path in files:
    if os.path.exists(file_path):
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Use regex to find the block from BACII Exam Cards to Add other years similarly
        pattern = r"<!-- BACII Exam Cards -->.*?<!-- Add other years similarly -->"
        new_content = re.sub(pattern, replacement, content, flags=re.DOTALL)
        
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {file_path}")
