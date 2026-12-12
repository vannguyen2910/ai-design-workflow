import json
P = lambda n, t: {"part": n, "partTitle": t}
S = lambda i, t: {"id": i, "text": t}
items = [
    P("1", "Set up the project folder"),
    S("s01", "Download the project brief and context"),
    S("s02", "Create a new folder for your project"),
    S("s03", "Open that folder in your AI tool"),
    S("s04", "Attach the brief and context, then ask for a folder structure"),
    S("s05", "Read the proposal carefully before you accept it"),
    S("s06", "AI builds the folders. Open them and check"),
    S("s07", "Ask AI to write the README, then read it yourself"),
    S("s08", "Ask AI to draft the product notes and data rules"),
    S("s09", "Add a rules file that AI reads before it works"),
    P("2", "Push to GitHub"),
    S("s10", "Create a new GitHub repository with Add README off"),
    S("s11", "Paste the repo link, ask AI to push, then check GitHub"),
    P("3", "Turn on your live page"),
    S("s12", "Settings → Pages: choose branch main and folder / (root)"),
    S("s13", "Wait for the deploy, then open your live page"),
]
json.dump(items, open("src/captions.json", "w"), ensure_ascii=False, indent=1)
