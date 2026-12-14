"use client";
import {events} from "@/app/techfest/data";
import {useState} from "react";
import {EventCard} from "@/app/techfest/components/EventCard";

export default function Events() {
    const event = events
    const [filteredEvents, setFilteredEvents] = useState(event)
    const [cat, setCat] = useState("")

    return (
        <div>
            <div className="flex justify-center mt-2">
                <input className="border-2 w-md rounded-sm mx-2 px-2" type="text"
                       placeholder="All / Coding / Workshop / Showcase" value={cat}
                       onChange={(e) => setCat(e.target.value)}/>
                <button className="bg-blue-500 text-white rounded-sm p-2" onClick={() => {
                    cat.toLowerCase() === "all" || cat.trim() === "" ?
                        setFilteredEvents(event) :
                        setFilteredEvents(event.filter(e => e.category.toLowerCase() === cat.toLowerCase()))
                }}>Filter
                </button>
            </div>
            <div className="sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid">
            {filteredEvents.length > 0 ? (
                filteredEvents.map((event, i) => (
                    <EventCard
                        key={event.id ?? i}
                        badge={{name: event.category, color: "blue"}}
                        title={event.title}
                        date={event.date}
                        venue={event.venue}
                        seats_bar={{seats: event.seats, booked: event.booked}}
                    />
                ))) : (
                <p>No events</p>
            )}
            </div>
        </div>
    )
}