# Add Projects — Easy Portfolio Manager

This folder is your central place for adding all future portfolio samples without touching the website code.

## 1. Folder Structure

```text
Add Projects/
├── Videos/                   # Put all .mp4 / .webm video files here
├── Audios/                   # Put optional .mp3 / .wav / .m4a audio & voiceover files here
├── Images & Thumbnails/      # Put card thumbnail images (.webp / .jpg / .png) here
├── Documents & References/   # Put scripts, briefs, notes, or client references here
├── projects.json             # Register every new project here
└── README.md                 # This guide
```

> **Important:** Placing a file in a folder does **NOT** automatically publish it on your website. A project only appears when it is listed in `projects.json` AND its `"status"` is set to **`"Ready"`**.

---

## 2. Where to Place Your Files

1. **Videos** → `Add Projects/Videos/`  
   *(Example: `my-new-ad.mp4`)*
2. **Audio / Voiceovers (optional)** → `Add Projects/Audios/`  
   *(Example: `voiceover.mp3`)*
3. **Thumbnails** → `Add Projects/Images & Thumbnails/`  
   *(Use a sharp `.webp` or `.jpg` frame around 760px wide so the website stays fast.)*
4. **Briefs / Scripts / Notes** → `Add Projects/Documents & References/`  
   *(Stored for your own reference — never displayed publicly.)*

---

## 3. Supported Categories

Use **one** of these exact category names in `"category"`:

- `AI Storytelling` *(appears in Animated Storytelling folder)*
- `AI UGC Videos`
- `Product Advertisements` *(appears in Product Advertisements folder)*
- `AI Character Transformation` *(appears in AI Character Transformation folder)*
- `Client Projects`
- `Video Editing`
- `Cinematic Videos`
- `Social Media Content`
- `Audio & Voiceovers`
- `Other Creative Projects`

---

## 4. Field Reference for `projects.json`

| Field | Required? | Description |
| --- | :---: | --- |
| `id` | Yes | Unique short slug (e.g. `watch-ad-2026`). Prevents duplicates. |
| `title` | Yes | Project name shown on the card and video modal. |
| `category` | Yes | One of the 10 supported categories above. |
| `description` | Yes | Short description of what the video shows and how it was made. |
| `videoFilename` | Optional | Primary filename inside `Add Projects/Videos/`. |
| `additionalVideos` | Optional | Array of extra video filenames in `Add Projects/Videos/`. |
| `audioFilename` | Optional | Primary audio filename inside `Add Projects/Audios/`. |
| `additionalAudios` | Optional | Array of extra audio filenames in `Add Projects/Audios/`. |
| `thumbnailFilename` | Optional | Thumbnail filename inside `Add Projects/Images & Thumbnails/`. |
| `aiToolsUsed` | Optional | List of tools used (e.g. `["Higgsfield", "ElevenLabs"]`). |
| `projectType` | Optional | e.g. `"Commercial Sample"`, `"Client Work"`, `"Personal Project"`. |
| `projectUrl` | Optional | External link (YouTube, Instagram Reel, Behance, etc.). |
| `clientName` | Optional | Client name (leave `""` if personal or confidential). |
| `targetSection` | Yes | Keep `"work"` to display in the Project Folders section. |
| `aspect` | Optional | Exact ratio such as `"16:9"`, `"1:1"`, or `"9:16"`. |
| `duration` | Optional | Exact duration such as `"0:30"` or `"1:05"`. |
| `status` | Yes | `"Draft"` (hidden) or `"Ready"` (published on the website). |

---

## 5. Ready-to-Copy Example Project Entry

Copy this object inside the `"projects": [ ... ]` list in `projects.json` (remember a comma between entries):

```json
{
  "id": "watch-commercial-2026",
  "title": "Luxury Watch Commercial",
  "category": "Product Advertisements",
  "description": "A short dark-studio product ad combining macro reflections, slow-motion lighting sweeps, and crisp sound design.",
  "videoFilename": "watch-commercial.mp4",
  "additionalVideos": [],
  "audioFilename": "watch-voiceover.mp3",
  "additionalAudios": [],
  "thumbnailFilename": "watch-thumb.webp",
  "aiToolsUsed": ["Higgsfield", "Luma AI", "ElevenLabs"],
  "projectType": "Product Ad Sample",
  "projectUrl": "https://www.instagram.com/gullyboy0.01/",
  "clientName": "",
  "targetSection": "work",
  "aspect": "16:9",
  "duration": "0:20",
  "status": "Draft"
}
```

When you are ready to show it on your live site, change `"status": "Draft"` → **`"status": "Ready"`**.

---

## 6. How to Preview Locally

1. Save `projects.json` and ensure your filenames match exactly (case-sensitive on Vercel/Linux!).
2. Start the local server and open **http://127.0.0.1:4173**.
3. Hard-refresh (`Ctrl + Shift + R`).
4. Only `"Ready"` projects appear inside their matching category folder. Projects marked `"Draft"` stay hidden.

---

## 7. How to Publish Changes to GitHub & Vercel

1. **Before pushing**, check video sizes: GitHub rejects single files over **100 MB** (keep web videos under ~25–50 MB for fast mobile loading).
2. Commit and push your changes to your GitHub repository:
   ```bash
   git add .
   git commit -m "Add new portfolio project"
   git push origin main
   ```
3. **Vercel** automatically detects the push and redeploys your static site in seconds — no build command needed (`Output Directory: ./`).
4. Double-check exact uppercase/lowercase filenames in `projects.json` because Vercel runs on Linux (case-sensitive).
