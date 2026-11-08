import PyPDF2
import json
import re

def extract():
    reader = PyPDF2.PdfReader('C:/Users/Admin/Downloads/Training Course_Catalog.pdf')
    print("Total pages:", len(reader.pages))
    
    # We want to find course pages. Let's see what a typical course page looks like.
    # In page 5 we saw titles like: "RF and Radio Network Fundamentals", "Welcome to MIMO and Beamforming in 5G", etc.
    # Let's extract text page by page and search for structured course titles, outlines, objectives.
    
    courses = []
    current_course = None
    
    for i, page in enumerate(reader.pages):
        text = page.extract_text()
        lines = text.split('\n')
        
        # Let's see what's on this page
        # If the page has "Outline" or "Intended Audience" or course code like "LTE_132d", let's parse it
        for line in lines:
            line = line.strip()
            # simple heuristic check
            if any(k in line for k in ["ON-DEMAND", "EXPERT-LED", "WELCOME", "ESSENTIALS", "EXPLORING", "MASTERING"]):
                pass
                
    # Let's dump the first 30 pages of text to a file so we can inspect the exact structure of course entries in the PDF!
    with open("pdf_sample_dump.txt", "w", encoding="utf-8") as f:
        for i in range(len(reader.pages)):
            f.write(f"=== PAGE {i+1} ===\n")
            f.write(reader.pages[i].extract_text())
            f.write("\n\n")
            
    print("Dumped complete PDF text to pdf_sample_dump.txt")

if __name__ == "__main__":
    extract()
