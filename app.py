from supabase import create_client, Client
import streamlit as st
import os
from dotenv import load_dotenv

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_ANON_KEY = os.getenv("SUPABASE_ANON_KEY")
supabase: Client = create_client(SUPABASE_URL, SUPABASE_ANON_KEY)

st.title("Intern Dashboard (Admin View)")

try:
    response = supabase.table("interns").select("*").execute()
    interns = response.data

    if interns:
        for intern in interns:
            st.subheader(intern["name"])
            st.write(f"Email: {intern['email']}")
            st.success("Intern data loaded successfully")
    else:
        st.warning("No intern data found.")
except Exception as e:
    st.error(f"Could not load intern data: {e}")
