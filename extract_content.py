#!/usr/bin/env python3
import os
import re
from html.parser import HTMLParser
from pathlib import Path

class TextExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.texts = []
        self.skip_tags = {'script', 'style', 'nav', 'footer', 'head'}
        self.skip_depth = 0
        self.current_tag = None
        self.h1 = []
        self.h2 = []
        self.paragraphs = []

    def handle_starttag(self, tag, attrs):
        if tag in self.skip_tags:
            self.skip_depth += 1
        self.current_tag = tag

    def handle_endtag(self, tag):
        if tag in self.skip_tags:
            self.skip_depth -= 1
        self.current_tag = None

    def handle_data(self, data):
        if self.skip_depth > 0:
            return
        text = re.sub(r'\s+', ' ', data).strip()
        if not text or text in {'}', '{', ';'}:
            return
        if self.current_tag == 'h1':
            self.h1.append(text)
        elif self.current_tag == 'h2':
            self.h2.append(text)
        elif self.current_tag == 'p':
            if len(text) > 20:
                self.paragraphs.append(text)
        self.texts.append(text)

def extract_file(path):
    with open(path, 'r', encoding='utf-8', errors='ignore') as f:
        html = f.read()
    parser = TextExtractor()
    parser.feed(html)
    return parser

base = Path('/Users/sidneyandrews/Documents/projetos/kitbreak/site_kitbreak')
files = sorted(base.glob('*.html'))

for f in files:
    print(f"\n{'='*80}")
    print(f"ARQUIVO: {f.name}")
    print('='*80)
    parser = extract_file(f)
    print("\n--- H1 ---")
    for h in parser.h1[:3]:
        print(h)
    print("\n--- H2 ---")
    for h in parser.h2[:15]:
        print(f"• {h}")
    print("\n--- PARÁGRAFOS (primeiros 20) ---")
    for i, p in enumerate(parser.paragraphs[:20], 1):
        print(f"{i}. {p[:300]}{'...' if len(p) > 300 else ''}")
