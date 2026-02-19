# PharmaGuard AI - Setup Instructions

## Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)
- A modern web browser

## 1. Backend Setup

1.  Navigate to the server directory:
    ```bash
    cd PharmaGuardAI/server
    ```

2.  Install dependencies:
    ```bash
    npm install
    # or if you don't have internet access during the hackathon, ensure the node_modules are pre-packaged.
    # We are using standard packages: express, multer, dotenv, cors, openai
    ```

3.  Configure OpenAI API Key:
    - Open the `.env` file in `PharmaGuardAI/server`.
    - Replace `your_openai_api_key_here` with your actual OpenAI API key.
    - *Note: If no key is provided, the system will use a fallback static explanation.*

4.  Start the server:
    ```bash
    npm start
    ```
    The server should run on `http://localhost:3000`.

## 2. Frontend Setup

1.  Navigate to the client directory:
    ```bash
    cd PharmaGuardAI/client
    ```

2.  Serve the files:
    - You can use standard `Live Server` extension in VS Code.
    - Or any simple HTTP server.
    - Ensure the frontend matches the backend URL (default is configured to `http://localhost:3000`).

3.  Open `index.html` in your browser.

## 3. Usage Guide

1.  **Landing Page**: Click "Start Analysis".
2.  **Analysis**:
    - Select a drug from the dropdown (e.g., Warfarin).
    - Upload a dummy `.vcf` or `.txt` file (any text file will work for the mock parser).
    - Click "Run Precision Analysis".
3.  **Results**:
    - View the Risk Score, Severity, and AI Explanation.
    - Click "Download PDF Report" to open the printable clinical report.
4.  **Dashboard**:
    - View population health analytics and trends.

## 4. Troubleshooting

- **Server Connection Refused**: Ensure the backend is running on port 3000.
- **Upload Failed**: Ensure the file is less than 5MB.
- **Charts not showing**: Ensure you have an internet connection to load Chart.js and Three.js from CDNs.

---
**PharmaGuard AI Team**
