import json
import os
import random
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="TBO Cortex API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatInput(BaseModel):
    message: str

def load_data(filename):
    file_path = os.path.join("data", filename)
    with open(file_path, "r") as f:
        return json.load(f)

@app.post("/chat")
def chat_with_cortex(input: ChatInput):
    text = input.message.lower()
    
    # --- LOGIC 1: AGENT UMBRA (FLIGHTS) ---
    if "flight" in text:
        all_flights = load_data("flights.json")
        selected_flight = all_flights[1] # Default Dubai
        if "london" in text:
            selected_flight = all_flights[0] # London
            
        return {
            "response": f"Agent Umbra found a flight to {selected_flight['arrival']['city']}. Shadow Hold applied.",
            "action": "SHOW_FLIGHT",
            "data": selected_flight,
            # NEW: Financial & Green Analysis
            "guardian_data": {
                "savings": random.randint(120, 350), # Fake savings
                "co2_score": "A+" if selected_flight['co2_emissions'] < 200 else "B",
                "policy_check": True
            }
        }

    # --- LOGIC 2: AGENT CONTINUUM (HOTELS) ---
    elif "hotel" in text:
        data = load_data("hotels.json")
        return {
            "response": "Agent Continuum found top-rated hotels. Corporate rates applied.",
            "action": "SHOW_HOTEL",
            "data": data,
            "guardian_data": {
                "savings": random.randint(50, 150),
                "co2_score": "Green Certified",
                "policy_check": True
            }
        }

    else:
        return {
            "response": "Cortex Core online. Systems ready.",
            "action": "NONE",
            "data": None
        }

# Run: uvicorn main:app --reload