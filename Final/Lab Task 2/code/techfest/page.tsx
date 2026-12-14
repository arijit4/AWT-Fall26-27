import {events} from "@/app/techfest/data";
import {EventCard} from "@/app/techfest/components/EventCard";
import {SeatsBar} from "@/app/techfest/components/SeatsBar";

export default function Home() {
    const te = events.slice(0, 3);

    return (
        <>
            <SeatsBar seats={100} booked={56}/>
            <div className="sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 grid">
                {te.map((event, i) => (
                    <EventCard
                        key={event.id ?? i}
                        badge={{name: event.category, color: "blue"}}
                        title={event.title}
                        date={event.date}
                        venue={event.venue}
                        seats_bar={{seats: event.seats, booked: event.booked}}
                    />
                    // <EventCard event={e} key={e.id ?? i} />
                ))}
            </div>
        </>
    );
}
