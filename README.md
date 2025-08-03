## Intern Referral Portal
A full-stack intern dashboard portal built with:
Frontend: HTML + JavaScript + TailwindCSS
Backend: Node.js + Express + Supabase
Dashboard Viewer: Streamlit (Python)

## Features
Referral dashboard showing intern details
Total donations progress tracking
Rewards and referrals section
QR code for referral sharing
Streamlit dashboard viewer
Supabase database integration (read-only)
Leaderboard support (optional)

## Tech Stack
| Layer	    | Tech                          | 
|-----------|-------------------------------|
| Frontend	| HTML, JavaScript, TailwindCSS |
| Backend	| Node.js, Express.js, Supabase |
| Analytics	| Streamlit (Python)            |
| Database	| Supabase (PostgreSQL)         |

## Setup Instructions
1.  Supabase Setup
Go to https://supabase.com, create a project.
Create tables:
interns with fields: name, email, referralCode, totalDonations
(Optional) referrals, rewards if required
From Project → Settings → API:
Copy the Supabase URL
Copy the Anon Key

2.  Backend (Node.js + Supabase)
# Prerequisites:
Node.js (v18+)
Supabase project URL & Anon Key
Steps:
cd backend
npm install
Create .env file:
env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
PORT=5000
Run backend server:
npm run dev
Server runs at: http://localhost:5000
Test API:
http://localhost:5000/dashboard-data

3.  Frontend
Steps:
cd frontend
Open index.html in your browser or serve using VSCode Live Server.
Ensure this line exists in index.js to fetch from backend:
fetch("http://localhost:5000/dashboard-data")

4.  Streamlit Dashboard (Optional)
## Prerequisites:
Python 3.8+
Virtual environment recommended
# Setup:
python -m venv venv
venv\Scripts\activate        #On Windows
#source venv/bin/activate    #On Linux/macOS
pip install -r requirements.txt
If not already added:
pip install streamlit supabase-py
Run Streamlit app:
python -m streamlit run app.py
Streamlit runs at: http://localhost:8501

## Author
Kartik Sharma