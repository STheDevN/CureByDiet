import os
import glob

workspace = r"c:\Users\SAHIL NALE\OneDrive\Pictures\shit\CureByDiet-main"

html_files = glob.glob(os.path.join(workspace, "*.html")) + glob.glob(os.path.join(workspace, "pages", "*.html"))

print(f"Found {len(html_files)} HTML files:")
for f in html_files:
    rel_path = os.path.relpath(f, workspace)
    print(f" - {rel_path}")

print("\n--- HTML Checks ---")
for f in html_files:
    rel_path = os.path.relpath(f, workspace)
    with open(f, 'r', encoding='utf-8', errors='ignore') as file:
        content = file.read()
        
    print(f"\nFile: {rel_path}")
    
    # Check chatbot
    has_chatbot = "chatbot.js" in content
    has_chatbot_div = 'id="chatbot"' in content
    print(f"  Chatbot Script: {'YES' if has_chatbot else 'NO'}, Chatbot Div: {'YES' if has_chatbot_div else 'NO'}")
    
    # Check username.js (header/session controller)
    has_username_js = "username.js" in content
    print(f"  username.js: {'YES' if has_username_js else 'NO'}")
    
    # Check api-keys.js
    has_api_keys = "api-keys.js" in content
    print(f"  api-keys.js: {'YES' if has_api_keys else 'NO'}")
    
    # Check Nav Links
    has_nav = "<nav>" in content
    print(f"  Nav tag: {'YES' if has_nav else 'NO'}")
    if has_nav:
        # Extract nav content or print lines
        nav_start = content.find("<nav>")
        nav_end = content.find("</nav>")
        print(f"  Nav content snippet: {content[nav_start:nav_end+6].replace(chr(10), ' ').replace(chr(13), '')[:120]}...")
        
    # Check footer
    has_footer = "<footer>" in content or '<footer id="about-section">' in content
    print(f"  Footer tag: {'YES' if has_footer else 'NO'}")
    
    # Check broken images or stylesheet paths
    # If the file is in pages/, relative paths to styles, js, assets should start with '../'
    # If the file is in root, relative paths should not start with '../'
    in_pages = "pages" in os.path.split(os.path.dirname(f))[1]
    
    # Simple check for static assets path
    hrefs = []
    import re
    urls = re.findall(r'(href|src)=["\']([^"\']+)["\']', content)
    broken_urls = []
    for attr, url in urls:
        if url.startswith("http") or url.startswith("mailto:") or url.startswith("tel:") or url.startswith("#"):
            continue
        # Check if the path makes sense
        if in_pages:
            if url.startswith("../"):
                # verify file exists
                clean_url = url[3:]
                test_path = os.path.join(workspace, clean_url.replace("/", "\\"))
                if not os.path.exists(test_path) and not "?" in clean_url:
                    # check if it has query params
                    base_url = clean_url.split("?")[0]
                    test_path_base = os.path.join(workspace, base_url.replace("/", "\\"))
                    if not os.path.exists(test_path_base):
                        broken_urls.append((attr, url, "missing"))
            elif url.endswith(".html") and not "/" in url:
                # refers to local html in same pages/ directory
                test_path = os.path.join(workspace, "pages", url)
                if not os.path.exists(test_path):
                    broken_urls.append((attr, url, "missing_local"))
            else:
                # relative path directly, probably wrong since it should go up
                broken_urls.append((attr, url, "should_start_with_dotdot"))
        else:
            # in root
            if url.startswith("../"):
                broken_urls.append((attr, url, "should_not_start_with_dotdot_in_root"))
            else:
                test_path = os.path.join(workspace, url.replace("/", "\\"))
                if not os.path.exists(test_path) and not "?" in url:
                    base_url = url.split("?")[0]
                    test_path_base = os.path.join(workspace, base_url.replace("/", "\\"))
                    if not os.path.exists(test_path_base):
                        broken_urls.append((attr, url, "missing_root"))
                        
    if broken_urls:
        print("  WARNING: Possible broken or suspicious URLs found:")
        for attr, url, reason in broken_urls:
            print(f"    - {attr}='{url}' ({reason})")
