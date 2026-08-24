# Social Media Analyzer

This is a web application that extracts text from PDFs or images and analyzes it to improve social media engagement.

## Features
- Upload PDF documents or images.
- Extracts text entirely in the browser using pdf.js and Tesseract.js.
- Sends the extracted text to a Python backend for analysis.
- Provides an engagement score, identifies strengths/weaknesses, and gives recommendations.

## Project Structure
- frontend/: A React Single Page Application built with Vite. It handles the UI, file uploads, and client-side text extraction.
- backend/: A FastAPI backend written in Python. It receives text from the frontend and uses the Groq API to analyze the content.

## Setup Instructions

### Backend
1. Navigate to the backend directory.
2. Install the requirements: `pip install -r requirements.txt`
3. Create a `.env` file and add your Groq API key (e.g. `GROQ_API_KEY=your_key_here`).
4. Run the server: `python -m uvicorn main:app --reload --port 3001`

### Frontend
1. Navigate to the frontend directory.
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev`
4. Open your browser to the URL provided by Vite.

## API Requirements
You will need a Groq API key to use the backend analysis features.
