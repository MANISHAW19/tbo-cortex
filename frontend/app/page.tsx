"use client";

import { useState } from "react";
import { ChatInterface } from "@/components/chat-interface";
import { CortexCanvas } from "@/components/cortex-canvas";
import { GuardianMonitor } from "@/components/guardian-monitor";

export default function Home() {
  const [flightData, setFlightData] = useState(null);
  const [hotelData, setHotelData] = useState(null);
  const [guardianStats, setGuardianStats] = useState(null);
  const [balance, setBalance] = useState(1240.50);

  // 1. Handle Data from AI
  const handleAIAction = (action: string, payload: any) => {
    if (action === "SHOW_FLIGHT") {
      setFlightData(payload.data);
    }
    if (action === "SHOW_HOTEL") {
      setHotelData(payload.data);
    }
    if (payload.guardian_data) {
        setGuardianStats(payload.guardian_data);
    }
  };

  // 2. Handle Reset (Clear everything)
  const handleReset = () => {
      setFlightData(null);
      setHotelData(null);
      setGuardianStats(null);
      // Ideally, we should also clear the chat messages, 
      // but reloading the page is safer for a demo.
      window.location.reload(); 
  };

  // 3.Handle Payment
  const handlePayment = (amount: number) => {
  setBalance((prev) => prev - amount);
};

  return (
    <main className="h-screen w-screen p-3 md:p-4 flex gap-4 overflow-hidden bg-gray-50">
      
      {/* COL 1: CHAT */}
      <section className="w-[25%] h-full hidden md:block">
        <ChatInterface onActionReceived={handleAIAction} />
      </section>

      {/* COL 2: WORKSPACE */}
      <section className="flex-1 h-full min-w-0">
         <CortexCanvas 
            flightData={flightData} 
            hotelData={hotelData} 
            onReset={handleReset} 
         />
      </section>

      {/* COL 3: GUARDIAN */}
      <section className="w-[20%] h-full hidden lg:block">
        <GuardianMonitor stats={guardianStats} />
      </section>

    </main>
  );
}