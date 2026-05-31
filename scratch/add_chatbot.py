import os

workspace = r"c:\Users\SAHIL NALE\OneDrive\Pictures\shit\CureByDiet-main"

files = [
    "pages/about us.html",
    "pages/appointment.html",
    "pages/article.html",
    "pages/contact.html",
    "pages/dietplan.html",
    "pages/help.html",
    "pages/question.html",
    "pages/result.html"
]

chatbot_style = '    <link rel="stylesheet" href="../styles/chatbot.css">\n'

chatbot_html = """
    <!-- Chatbot -->
    <div id="chatbot">
        <div class="chat-header">
            <h3><i class="fas fa-robot"></i> Health Assistant</h3>
            <button class="close-chat" onclick="toggleChat()">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <div id="chatMessages"></div>
        <div class="chat-input">
            <input type="text" id="chatInput" placeholder="Ask me about health..." onkeypress="if(event.key==='Enter') sendMessage()">
            <button class="send-btn" onclick="sendMessage()">
                <i class="fas fa-paper-plane"></i>
            </button>
        </div>
    </div>
    
    <button class="chat-toggle" onclick="toggleChat()">
        <i class="fas fa-comments"></i>
    </button>
"""

chatbot_scripts = """    <script src="../config/api-keys.js"></script>
    <script src="../js/chatbot.js?v=2"></script>\n"""

for filename in files:
    filepath = os.path.join(workspace, filename.replace("/", "\\"))
    if not os.path.exists(filepath):
        print(f"File not found: {filename}")
        continue
        
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()
        
    modified = False
    
    # 1. Insert CSS
    if "chatbot.css" not in content:
        head_end = content.find("</head>")
        if head_end != -1:
            content = content[:head_end] + chatbot_style + content[head_end:]
            modified = True
            
    # 2. Insert HTML (after footer)
    if 'id="chatbot"' not in content:
        footer_end = content.find("</footer>")
        if footer_end != -1:
            # insert after footer
            insert_pos = footer_end + len("</footer>")
            content = content[:insert_pos] + chatbot_html + content[insert_pos:]
            modified = True
            
    # 3. Insert Scripts (before </body>)
    if "chatbot.js" not in content:
        body_end = content.find("</body>")
        if body_end != -1:
            content = content[:body_end] + chatbot_scripts + content[body_end:]
            modified = True
            
    if modified:
        with open(filepath, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Successfully integrated chatbot in {filename}")
    else:
        print(f"Chatbot already exists or head/footer/body not found in {filename}")
