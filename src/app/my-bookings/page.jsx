import { CancelAlart } from "@/components/CancelAlart";
import { auth } from "@/lib/auth";
import { Button } from "@heroui/react";
import { headers } from "next/headers";
import Image from "next/image";
import React from "react";

const MyBookingsPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const user = session?.user;
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/booking/${user.id}`);
  const bookings = await res.json();

  console.log(bookings, "dd");

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-center text-gray-900">
          My Bookings
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Your upcoming travel destinations
        </p>
      </div>

      <div className="flex flex-col gap-8">
        {bookings.map((booking) => (
          <div
            key={booking._id}
            className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden flex flex-col md:flex-row hover:shadow-2xl transition-all duration-300"
          >
            {/* Image */}
            <div className="md:w-[320px] w-full overflow-hidden">
              <Image
                src={booking?.imageurl || "/placeholder.jpg"}
                alt={booking?.destinationName || "Booking Image"}
                width={500}
                height={400}
                className="w-full h-full object-cover md:h-[280px] hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Content */}
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div className="space-y-4">
                {/* Title + Price */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900">
                      {booking.destinationName}
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                      Booking ID: {booking._id}
                    </p>
                  </div>

                  <div className="bg-black text-white px-4 py-2 rounded-2xl text-lg font-semibold shadow">
                    ${booking.price}
                  </div>
                </div>

                {/* Date */}
                <div className="bg-gray-50 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-400">Departure Date</p>

                    <p className="text-lg font-semibold text-gray-800">
                      {new Date(booking.departureDate).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "long",
                          day: "2-digit",
                        },
                      )}
                    </p>
                  </div>

                  <span className="bg-green-100 text-green-700 text-sm font-medium px-4 py-2 rounded-full">
                    Confirmed
                  </span>
                </div>
              </div>

              {/* Button */}
              <div className="mt-6">
                <CancelAlart bookingId={booking._id} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookingsPage;
