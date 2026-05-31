import os

workspace = r"c:\Users\SAHIL NALE\OneDrive\Pictures\shit\CureByDiet-main"

# Clean dietplan.js
dietplan_path = os.path.join(workspace, "js", "dietplan.js")
with open(dietplan_path, "r", encoding="utf-8") as f:
    lines = f.readlines()

start_idx = -1
for i, line in enumerate(lines):
    if "document.addEventListener" in line:
        start_idx = i
        break

if start_idx != -1:
    new_content = "".join(lines[start_idx:])
    with open(dietplan_path, "w", encoding="utf-8") as f:
        f.write(new_content)
    print("dietplan.js database removed successfully!")
else:
    print("Error: Could not find DOMContentLoaded in dietplan.js")

# Clean result.js
result_path = os.path.join(workspace, "js", "result.js")
with open(result_path, "r", encoding="utf-8") as f:
    lines = f.readlines()

start_idx = -1
for i, line in enumerate(lines):
    if "document.addEventListener" in line:
        start_idx = i
        break

if start_idx != -1:
    new_content = "".join(lines[start_idx:])
    with open(result_path, "w", encoding="utf-8") as f:
        f.write(new_content)
    print("result.js database removed successfully!")
else:
    print("Error: Could not find DOMContentLoaded in result.js")
