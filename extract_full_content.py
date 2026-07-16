#!/usr/bin/env python3
import re
from pathlib import Path
from html.parser import HTMLParser

class FullExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.skip_tags = {'script', 'style', 'nav', 'footer', 'head'}
        self.skip_depth = 0
        self.tag_stack = []
        self.h1 = []
        self.h2 = []
        self.h3 = []
        self.paragraphs = []
        self.lists = []
        self.current_list = None
        self.current_tag = None

    def handle_starttag(self, tag, attrs):
        self.tag_stack.append(tag)
        if tag in self.skip_tags:
            self.skip_depth += 1
        self.current_tag = tag
        if tag in ('ul', 'ol'):
            self.current_list = []

    def handle_endtag(self, tag):
        if self.tag_stack and self.tag_stack[-1] == tag:
            self.tag_stack.pop()
        if tag in self.skip_tags:
            self.skip_depth -= 1
        if tag in ('ul', 'ol') and self.current_list:
            self.lists.append(self.current_list)
            self.current_list = None
        self.current_tag = None

    def handle_data(self, data):
        if self.skip_depth > 0:
            return
        text = re.sub(r'\s+', ' ', data).strip()
        if not text:
            return
        if self.current_tag == 'h1':
            self.h1.append(text)
        elif self.current_tag == 'h2':
            self.h2.append(text)
        elif self.current_tag == 'h3':
            self.h3.append(text)
        elif self.current_tag == 'p' and len(text) > 15:
            self.paragraphs.append(text)
        elif self.current_tag == 'li' and self.current_list is not None:
            if len(text) > 10:
                self.current_list.append(text)

base = Path('/Users/sidneyandrews/Documents/projetos/kitbreak/site_kitbreak')
files = sorted(base.glob('*.html'))

for f in files:
    print(f"\n{'='*80}")
    print(f"ARQUIVO: {f.name}")
    print('='*80)
    parser = FullExtractor()
    parser.feed(f.read_text(encoding='utf-8', errors='ignore'))
    
    print("\n--- H1 ---")
    for h in parser.h1[:3]:
        print(h)
    
    print("\n--- H2 ---")
    for h in parser.h2[:20]:
        print(f"• {h}")
    
    print("\n--- H3 ---")
    for h in parser.h3[:20]:
        print(f"• {h}")
    
    print(f"\n--- PARÁGRAFOS ({len(parser.paragraphs)}) ---")
    for i, p in enumerate(parser.paragraphs[:40], 1):
        print(f"{i}. {p}")
    
    print(f"\n--- LISTAS ({len(parser.lists)}) ---")
    for i, lst in enumerate(parser.lists[:10], 1):
        print(f"Lista {i}:")
        for item in lst[:8]:
            print(f"  - {item}")
