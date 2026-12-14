export interface Seat_Bar {
    seats: number,
    booked: number
}

export function SeatsBar(seatBar: Seat_Bar) {
    return (
        <div className="w-full bg-gray-200 rounded-md p-3 grid-cols-3 flex items-center justify-between">
            <div className="text-center">
                <p>{seatBar.seats}</p>
                <p>Total</p>
            </div>
            <div className="text-center">
                <p>{seatBar.booked}</p>
                <p>Booked</p>
            </div>
            <div className="text-center">
                <p>{seatBar.seats - seatBar.booked}</p>
                <p>Available</p>
            </div>
        </div>
    );
}