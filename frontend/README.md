# 🎵 Mood-Based Music Recommender

An interactive web application that picks the perfect music for your current vibe. By analyzing the sentiment of your text input, the app categorizes your mood and fetches top-rated music videos directly from YouTube.

## 🚀 Features
* **Sentiment Analysis:** Uses the `sentiment` library to evaluate text input.
* **Smart Categorization:** Automatically classifies moods into Happy, Sad, or Relaxed.
* **YouTube Integration:** Dynamically fetches and embeds video results using the YouTube Data API v3.
* **Responsive UI:** Built with React and Vite for a fast, modern user experience.

## 🛠️ Tech Stack
* **Frontend:** React.js, Axios, CSS3
* **Backend:** Node.js, Express.js
* **API:** YouTube Data API v3
* **NLP:** Sentiment.js

## 📦 Installation & Setup
1. **Clone the repo:** `git clone <your-repo-url>`
2. **Install dependencies:** - Run `npm install` in the `/frontend` folder.
   - Run `npm install` in the `/backend` folder.
3. **Environment Variables:** Create a `.env` file in the `/backend` directory and add your API key:
   `API_KEY=YOUR_YOUTUBE_API_KEY_HERE`
4. **Run the App:**
   - Start backend: `node server.js`
   - Start frontend: `npm run dev`