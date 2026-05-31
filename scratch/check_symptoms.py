import re
import os

workspace = r"c:\Users\SAHIL NALE\OneDrive\Pictures\shit\CureByDiet-main"

# Read dataset.js
dataset_path = os.path.join(workspace, "js", "dataset.js")
with open(dataset_path, "r", encoding="utf-8") as f:
    dataset_content = f.read()

# Extract symptoms from dataset.js using regex
# Look for: symptoms: [...]
symptom_lists = re.findall(r'symptoms:\s*\[([^\]]+)\]', dataset_content)
db_symptoms = set()
for sl in symptom_lists:
    # clean up and add
    symptoms = [s.strip().replace('"', '').replace("'", "") for s in sl.split(",")]
    db_symptoms.update(symptoms)

print(f"Total unique symptoms in database: {len(db_symptoms)}")
print(sorted(list(db_symptoms)))

# Read question.html
question_path = os.path.join(workspace, "pages", "question.html")
with open(question_path, "r", encoding="utf-8") as f:
    question_content = f.read()

# Extract option values from question.html
option_values = set(re.findall(r'<option\s+value=["\']([^"\']+)["\']', question_content))

print(f"\nTotal options in question.html: {len(option_values)}")
print(sorted(list(option_values)))

# Compare
missing_in_html = db_symptoms - option_values
print(f"\nSymptoms in DB but MISSING from HTML options ({len(missing_in_html)}):")
print(sorted(list(missing_in_html)))

# Check if there are any options in HTML that are not in the DB (which is fine, but good to know)
extra_in_html = option_values - db_symptoms
print(f"\nOptions in HTML but NOT used in any DB disease symptoms ({len(extra_in_html)}):")
print(sorted(list(extra_in_html)))
