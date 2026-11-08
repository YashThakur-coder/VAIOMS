import json
import re

def parse_all():
    with open('pdf_sample_dump.txt', 'r', encoding='utf-8', errors='ignore') as f:
        text = f.read()
        
    pages = text.split('=== PAGE ')
    
    courses = []
    
    for idx, p in enumerate(pages):
        if idx == 0: continue
        p_clean = p.replace('\u25a0', '-').replace('\u2022', '-').replace('\uf0b7', '-')
        lines = [l.strip() for l in p_clean.split('\n') if l.strip()]
        
        if len(lines) < 3: continue
        
        # Check if first line or second line looks like a course code
        # e.g. "6 ===" is line 0. Let's remove line 0 if it starts with number and ===
        if re.match(r'^\d+\s*===', lines[0]):
            lines = lines[1:]
            
        if not lines: continue
        
        first_line = lines[0]
        second_line = lines[1] if len(lines) > 1 else ""
        
        # Course codes usually match something like 5G_105d, LTE_132d, TPR1041d, etc., or first/second line has ON-DEMAND / EXPERT-LED
        if "ON-DEMAND" in first_line or "EXPERT-LED" in first_line or "ON-DEMAND" in second_line or "EXPERT-LED" in second_line or re.search(r'^[A-Z0-9_]+[a-z]?$', first_line.split()[0]):
            # Let's extract title, duration, outline, audience, etc.
            # In page 6, let's see where the Course Title is located!
            # Let's store the whole lines array for inspection
            courses.append({
                "page": idx,
                "first_line": first_line,
                "second_line": second_line,
                "all_lines": lines[:15]
            })
            
    with open("sample_courses_inspect.json", "w", encoding="utf-8") as f:
        json.dump(courses[:15], f, indent=2)
        
    print(f"Extracted {len(courses)} potential course pages. Saved 15 samples to sample_courses_inspect.json.")

if __name__ == "__main__":
    parse_all()
