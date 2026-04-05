# FashionVault — AI-Powered Virtual Try-On Platform

> Try clothes before you buy them — powered by AI diffusion models and real-time styling suggestions.

---

## Problem Statement

Online shoppers frequently return products because the item looks different on them than it does on a model or mannequin. This leads to high return rates, wasted logistics costs, and poor user experience. FashionVault solves this by letting users virtually try on clothing using their own photo, giving them realistic confidence before purchasing.

---

## Proposed Solution

FashionVault is a full-stack AI web application where users:
1. Browse a collection of Indian fashion items
2. Upload their own photo
3. Generate a realistic AI try-on result using diffusion models
4. Get accessory and styling recommendations from an AI stylist chatbot

---

## Features

- AI clothing try-on using IDM-VTON (state-of-the-art diffusion model)
- 20+ Indian fashion items — t-shirts, kurtis, shirts, pants, dresses
- Before and after result comparison
- AI stylist chatbot for accessories and outfit suggestions
- Direct buy links to Myntra, Flipkart and Amazon
- Download try-on result image

---

## System Architecture

```
User Browser (React.js)
        |
        | HTTP requests
        v
Node.js + Express Backend (port 4000)
        |
        | Internal API call
        v
Python Flask Service (port 5001)
        |
        | Gradio Client
        v
IDM-VTON Model on HuggingFace Space
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Axios |
| Backend | Node.js, Express.js |
| AI Try-On Service | Python, Flask, PIL |
| Try-On Model | IDM-VTON via HuggingFace Gradio |
| AI Chat | Groq API (Llama3-8b) |
| Image Processing | Pillow (PIL) |

---

## Project Structure

```
Virtual-Tryon/
├── backend/
│   ├── server.js            # Express API — routes, dress catalog, chat
│   ├── tryon_service.py     # Python Flask — connects to IDM-VTON model
│   ├── .env                 # API keys (not committed to git)
│   ├── package.json
│   └── probe.js
├── frontend/
│   ├── public/
│   └── src/
│       ├── pages/
│       │   ├── Home.js      # Landing page
│       │   ├── Gallery.js   # Browse clothing items
│       │   └── TryOn.js     # Try-on + chat UI
│       ├── components/
│       │   ├── Navbar.js
│       │   └── Footer.js
│       ├── App.js
│       └── index.css
└── README.md
```

---

## How to Run Locally

### Prerequisites
- Node.js v18+
- Python 3.10+
- A HuggingFace account and token
- A Groq account and API key (free at console.groq.com)

### Step 1 — Clone the repo
```bash
git clone https://github.com/Praveena-11/Virtual-Tryon.git
cd Virtual-Tryon
```

### Step 2 — Setup backend .env
Create a file `backend/.env`:
```
PORT=4000
HF_TOKEN=your_huggingface_token
GROQ_API_KEY=your_groq_api_key
```

### Step 3 — Install dependencies

Node:
```bash
cd backend
npm install
```

Python:
```bash
pip install flask gradio_client pillow requests python-dotenv
```

Frontend:
```bash
cd frontend
npm install
```

### Step 4 — Run all three services

Open 3 separate terminals:

**Terminal 1:**
```bash
cd backend
python tryon_service.py
```

**Terminal 2:**
```bash
cd backend
node server.js
```

**Terminal 3:**
```bash
cd frontend
npm start
```

Open http://localhost:3000 in your browser.

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Check if all services are running |
| GET | /api/dresses | Get all clothing items |
| GET | /api/dresses/:id | Get a single clothing item |
| POST | /api/tryon | Generate try-on result |
| POST | /api/chat/ask | Ask the AI stylist |
| POST | /api/chat/recommendations | Get accessory recommendations |

---

## AI Model — IDM-VTON

IDM-VTON (Improving Diffusion Models for Authentic Virtual Try-on in the Wild) is a research model published in 2024 that uses Stable Diffusion XL to realistically warp clothing onto a person's photo while preserving body shape, pose, and lighting.

Paper: https://arxiv.org/abs/2403.05139  
HuggingFace Space: https://huggingface.co/yisol/IDM-VTON

---

## Future Scope

- Glasses and accessories virtual try-on using facial landmark detection
- Furniture AR placement using depth estimation
- User accounts and saved try-on history
- Upload custom clothing images instead of preset catalog
- Mobile app version

---

## References

- IDM-VTON Paper — arxiv.org/abs/2403.05139
- HuggingFace Inference API — huggingface.co/docs
- Groq API — console.groq.com
- React Documentation — reactjs.org
- Express.js — expressjs.com