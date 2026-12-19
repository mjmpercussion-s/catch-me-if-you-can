# Copies words.csv into index.html's built-in backup word list (WORDS_BACKUP).
# Run from the repo folder after editing words.csv:  python3 tools/syncwords.py
# (The game always tries words.csv first; this backup is only used if that file can't load.)
import re, sys
csv = open('words.csv', encoding='utf-8').read()
if '`' in csv or '${' in csv or '\\' in csv:
    sys.exit('words.csv contains a ` or ${ or \\ character, which would break the game. Remove it first.')
html = open('index.html', encoding='utf-8').read()
new, n = re.subn(r'const WORDS_BACKUP = `.*?`;', lambda m: 'const WORDS_BACKUP = `' + csv + '`;', html, count=1, flags=re.S)
if n != 1: sys.exit('Could not find WORDS_BACKUP in index.html')
open('index.html', 'w', encoding='utf-8').write(new)
print('Backup word list updated:', csv.count('\n') - 1, 'rows')
