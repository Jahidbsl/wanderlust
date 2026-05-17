"use client";
import { authClient } from "@/lib/auth-client";
import { DateField, Label } from "@heroui/react";
import { redirect } from "next/navigation";

import React, { useState } from "react";
import { LuPlay } from "react-icons/lu";
import { toast } from "react-toastify";

const BookingCard = ({ destination }) => {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const { price, _id, destinationName, imageUrl, country } = destination;
  const [departureDate, setDepartureDate] = useState(null);

  const handelBooking = async () => {
    const bookingData = {
      userId: user?.id,
      userImg: user?.image,
      username: user?.name,
      destinationId: _id,
      destinationName,
      price,
      imageurl: imageUrl || "",
      country,
      departureDate: new Date(departureDate),
    };

   const {data: tokenData} = await authClient.token();
    console.log(tokenData);
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/booking`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: `Bearer ${tokenData?.token}`,
      },
      body: JSON.stringify(bookingData),
    });

    const data = await res.json();

    toast.success("You Booked successfully !");
    redirect('/my-bookings')
  };
  return (
    <div className="border rounded-2xl p-6 shadow-md h-fit sticky top-10">
      <p className="text-gray-500">Starting from</p>

      <h2 className="text-3xl font-bold text-green-600 mb-4">${price}</h2>

      <div className="flex flex-col gap-2">
        <DateField
          onChange={setDepartureDate}
          className="w-[256px]"
          name="date"
        >
          <Label> Departure Date</Label>
          <DateField.Group>
            <DateField.Input>
              {(segment) => <DateField.Segment segment={segment} />}
            </DateField.Input>
          </DateField.Group>
        </DateField>

        <button
          onClick={handelBooking}
          className="w-full bg-black text-white py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-800 transition"
        >
          <LuPlay /> Book Now
        </button>
      </div>

      <p className="text-xs text-gray-400 mt-3 text-center">
        Secure booking & instant confirmation
      </p>
    </div>
  );
};

export default BookingCard;
