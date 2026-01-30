"use client";

import { useState } from "react";
import { Plane, Hotel, Wallet, CheckCircle, Mail } from "lucide-react";

interface CortexCanvasProps {
  flightData: any;
  hotelData: any;
  onReset: () => void; // New prop to reset the app
}

export function CortexCanvas({ flightData, hotelData, onReset }: CortexCanvasProps) {
  const [bookingStatus, setBookingStatus] = useState("IDLE"); // IDLE, BOOKING, SUCCESS

  const handleBook = () => {
    setBookingStatus("BOOKING");
    // Fake delay to look like it's processing
    setTimeout(() => {
      setBookingStatus("SUCCESS");
    }, 2000);
  };

  if (bookingStatus === "SUCCESS") {
    return (
      <div className="h-full w-full bg-green-50 rounded-2xl shadow-xl border border-green-200 flex flex-col items-center justify-center text-center p-8">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="text-green-600" size={40} />
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Trip Secured!</h2>
        <p className="text-gray-600 mb-8 max-w-md">
          Agent Umbra confirmed the seats. Agent Continuum secured the room. 
          <br/>
          <strong>Itinerary #TBO-9928 sent to client@tbo.com</strong>
        </p>
        <button 
          onClick={() => {
              setBookingStatus("IDLE");
              onReset();
          }}
          className="px-6 py-3 bg-white border border-gray-300 rounded-xl font-bold text-gray-700 hover:bg-gray-50 shadow-sm"
        >
          Start New Mission
        </button>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-white rounded-2xl shadow-xl border border-gray-200 flex flex-col overflow-hidden relative">
      
      {/* HEADER */}
      <div className="h-16 border-b bg-gray-50 flex items-center px-6 justify-between shrink-0">
        <h2 className="font-bold text-lg text-gray-700">Active Workspace</h2>
        <div className="flex items-center gap-2 text-green-600 bg-green-100 px-3 py-1 rounded-full text-xs font-bold">
          <Wallet size={14} />
          <span>USDC: $1,240.50</span>
        </div>
      </div>

      {/* CONTENT SCROLL AREA */}
      <div className="flex-1 overflow-y-auto">
        
        {/* ZONE 1: FLIGHTS */}
        <div className="p-4 border-b border-gray-100 bg-blue-50/30">
            <div className="flex items-center gap-2 text-blue-800 text-sm font-semibold mb-3">
                <Plane size={16} />
                <span>Agent Umbra Timeline</span>
            </div>
            {!flightData ? (
                <div className="h-24 border border-dashed border-blue-200 rounded-lg flex items-center justify-center text-gray-400 text-sm">
                No active flight timeline...
                </div>
            ) : (
                <div className="bg-white border border-blue-200 rounded-lg p-4 shadow-sm flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <div className="text-3xl font-bold text-gray-800">{flightData.departure.code}</div>
                        <div className="flex flex-col items-center px-4">
                            <span className="text-xs text-gray-400 font-mono">{flightData.flight_number}</span>
                            <div className="w-32 h-[1px] bg-gray-300 relative my-1">
                                <Plane size={12} className="absolute -top-1.5 left-1/2 -translate-x-1/2 text-blue-500 fill-current" />
                            </div>
                            <span className="text-xs text-green-600 font-bold">Direct • 4h 20m</span>
                        </div>
                        <div className="text-3xl font-bold text-gray-800">{flightData.arrival.code}</div>
                    </div>
                    <div className="text-right">
                        <div className="text-2xl font-bold text-blue-900">${flightData.price}</div>
                        <div className="text-xs text-gray-500">Includes Taxes</div>
                    </div>
                </div>
            )}
        </div>

        {/* ZONE 2: HOTELS */}
        <div className="p-4">
            <div className="flex items-center gap-2 text-orange-800 text-sm font-semibold mb-3">
                <Hotel size={16} />
                <span>Agent Continuum Recommendations</span>
            </div>
            {!hotelData ? (
                <div className="grid grid-cols-2 gap-4">
                    <div className="h-32 bg-gray-50 border border-gray-100 rounded-lg"></div>
                    <div className="h-32 bg-gray-50 border border-gray-100 rounded-lg"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-3">
                    {hotelData.map((hotel: any) => (
                        <div key={hotel.id} className="bg-white border border-gray-200 rounded-lg p-3 flex justify-between items-center shadow-sm">
                            <div>
                                <h3 className="font-bold text-gray-800">{hotel.name}</h3>
                                <p className="text-xs text-gray-500">{hotel.location}</p>
                            </div>
                            <div className="text-right">
                                <span className="block font-bold text-blue-900">${hotel.price}</span>
                                <span className="text-[10px] text-gray-400">per night</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>

      </div>

      {/* FOOTER ACTION */}
      {flightData && hotelData && (
          <div className="p-4 border-t bg-white shrink-0">
              <button 
                onClick={handleBook}
                disabled={bookingStatus === "BOOKING"}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all"
              >
                  {bookingStatus === "BOOKING" ? (
                      "Processing Blockchain Payment..."
                  ) : (
                      <>
                        <Mail size={18} />
                        Confirm & Email Itinerary ($ {flightData.price + 850})
                      </>
                  )}
              </button>
          </div>
      )}
    </div>
  );
}