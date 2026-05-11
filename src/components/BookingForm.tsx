import { useState } from "react";

export function BookingForm() {
  const [checkIn, setCheckIn] = useState<string>("");
  const [guests, setGuests] = useState<number>(1);

  return (
    <form className="booking-form">
      <label>
        Check-in
        <input
          type="date"
          value={checkIn}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setCheckIn(e.target.value)
          }
        />
      </label>

      <label>
        Guests
        <select
          value={guests}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            setGuests(Number(e.target.value))
          }
        >
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <option key={n} value={n}>
              {n} guest{n > 1 ? "s" : ""}
            </option>
          ))}
        </select>
      </label>

      <p>
        Check-in: {checkIn || "not set"} · Guests: {guests}
      </p>

      <button type="button">Reserve</button>
    </form>
  );
}
