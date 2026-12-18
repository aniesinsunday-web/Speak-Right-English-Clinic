# SpeakRight English Clinic

A clean, mobile-friendly React website for **SpeakRight English Clinic** — *Learn to Speak and Write Better English in 30 Days.*

- **Created by:** Favour Peter Inyang
- **Course:** English Unit Assignment
- **Submitted to:** Miss Victoria

## What's Inside

1. **Home Page** — Introduces SpeakRight English Clinic, why students struggle with English, and how the 30-day clinic uses **WhatsApp**, **CapCut**, and **Google Forms**.
2. **Word of the Day Page** — Features **Reticent** with phonetics, meaning, example sentence, usage tip, synonyms/antonyms, and a custom **Voice Note Audio Player** with a toggleable transcript.
3. **Practice Page** — Interactive sentence practice studio with instant grammar/usage feedback, sentence starters, a 1-tap comprehension check, and a Practice Board.
4. **About / Contact Page** — Information about Favour Peter Inyang, the SpeakRight English Clinic system, and a message/feedback form.

## Adding Your Voice Note Recording

To replace the built-in voice playback with your own recorded voice note for **Reticent**:

1. Export or convert your WhatsApp voice note to `.mp3` and name it `reticent.mp3`.
2. Place it inside `public/audio/reticent.mp3`.
3. Rebuild or refresh — the audio player automatically detects and plays your recording!

## Running Locally

In PowerShell:

```powershell
npm.cmd install
npm.cmd run dev
```

## Sharing One Link on WhatsApp (Free Hosting)

1. Run `npm.cmd run build` to create the production `dist/` folder.
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag-and-drop the `dist` folder.
3. Copy the live link and send it directly to **Miss Victoria** on WhatsApp — it opens right in her phone's browser with nothing to download.
