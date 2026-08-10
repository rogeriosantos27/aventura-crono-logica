import re

with open('src/utils/questionGenerator.ts', 'r') as f:
    content = f.read()

# Make Question interface accept explanation
content = content.replace("hash: string;\n}", "hash: string;\n  explanation: string;\n}")

# Add explanation variable
content = content.replace("let answer = 0;", "let answer = 0;\n    let explanation = '';")

# Now we need to add explanation to each case. We can just match `answer = ...;` and add `explanation = \`...\`;` after it.
# We'll use a dictionary of replacements or regex if it's simple.
# Actually, since there are 40 cases, let's just write a generic regex that creates an explanation if it's missing, or we can just replace the whole switch statement if we are not careful.
