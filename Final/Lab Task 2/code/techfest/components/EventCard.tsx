import {Badge, CategoryBadge} from "@/app/techfest/components/CategoryBadge";
import {Seat_Bar, SeatsBar} from "@/app/techfest/components/SeatsBar";

interface Event {
    badge: Badge
    title: string,
    date: string,
    venue: string,
    seats_bar: Seat_Bar
}

export function EventCard(event: Event) {
    return (
        <div className="bg-white border m-1 border-gray-600 rounded-xl shadow hover:shadow-xl p-5">
            <CategoryBadge name={event.badge.name} color={event.badge.color} />
            <h3 className="text-lg font-bold">{event.title}</h3>
            <p className="text-sm text-gray-500">{event.date} | {event.venue}</p>
            <SeatsBar seats={event.seats_bar.seats} booked={event.seats_bar.booked} />
        </div>
    )
}