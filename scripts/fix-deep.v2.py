"""
Replace /deep/ with :deep() in Vue SFC <style> blocks.

Handles three patterns:
1. /deep/ .foo {              -> :deep(.foo) {
2. .bar /deep/ .foo {         -> .bar :deep(.foo) {
3. /deep/ .foo, /deep/ .bar { -> :deep(.foo), :deep(.bar) {

Also handles non-root .foo:not(/deep/) patterns where /deep/ is
NOT a combinator (these should be left alone).
"""
import re
import glob
import sys

VUE_FILES = glob.glob('src/**/*.vue', recursive=True)

def fix_style_block(style_content):
    """Replace /deep/ with :deep() in a <style> block."""
    # Match /deep/ followed by a space, then capture the selector up to { or ,
    # We need to find the selector boundary correctly
    result = []
    lines = style_content.split('\n')
    
    for line in lines:
        if '/deep/' not in line:
            result.append(line)
            continue
        
        original = line
        # Process multiple /deep/ on the same line
        while '/deep/' in line:
            idx = line.index('/deep/')
            # Check this is a combinator (surrounded by whitespace or start of line)
            # Not part of a class name like foo/deep/bar
            prefix_ok = idx == 0 or line[idx-1] in (' ', '\t')
            
            if not prefix_ok:
                break
            
            # Find where this selector piece ends - after the selector up to {, }, or ,
            # The pattern is: /deep/ <selector>
            # Replace with :deep(<selector>)
            after_slash = idx + 6  # len('/deep/')
            
            if after_slash < len(line) and line[after_slash] in (' ', '\t'):
                # Skip whitespace
                after_slash += 1
                while after_slash < len(line) and line[after_slash] in (' ', '\t'):
                    after_slash += 1
            
            if after_slash >= len(line) or line[after_slash] in ('{', '}', ',', ';'):
                # /deep/ with nothing after (unlikely)
                line = line[:idx] + line[idx+6:]
                continue
            
            # Find the end of this selector segment
            # A selector ends at { (block start), , (comma-separated), or end
            selector_start = after_slash
            selector_end = selector_start
            paren_depth = 0
            
            while selector_end < len(line):
                ch = line[selector_end]
                if ch == '(':
                    paren_depth += 1
                elif ch == ')':
                    paren_depth -= 1
                elif ch in ('{', ',', ';') and paren_depth == 0:
                    break
                selector_end += 1
            
            # The selector is from selector_start to selector_end (trim trailing space)
            selector = line[selector_start:selector_end].rstrip()
            
            # Build the replacement
            # Before /deep/:      prefix
            # /deep/ selector:   :deep(selector)
            # After selector:    suffix
            prefix = line[:idx]
            suffix = line[selector_end:]
            
            line = prefix + ':deep(' + selector + ')' + suffix
        
        result.append(line)
    
    return '\n'.join(result)


def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    original = content
    
    # Only process <style> blocks with lang=scss
    def replace_style(match):
        full = match.group(0)
        body = match.group(1)
        fixed_body = fix_style_block(body)
        return full.replace(body, fixed_body)
    
    # Match <style ...>...</style>
    style_pattern = re.compile(
        r'(<style\b[^>]*>)(.*?)</style>',
        re.DOTALL
    )
    
    content = style_pattern.sub(
        lambda m: m.group(1) + fix_style_block(m.group(2)) + '</style>',
        content
    )
    
    if content != original:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        return True
    return False


def main():
    count = 0
    changed = 0
    for filepath in VUE_FILES:
        try:
            if process_file(filepath):
                print(f'  FIXED: {filepath}')
                changed += 1
            count += 1
        except Exception as e:
            print(f'  ERROR: {filepath}: {e}')
    
    print(f'\nProcessed {count} Vue files, changed {changed}')


if __name__ == '__main__':
    main()
