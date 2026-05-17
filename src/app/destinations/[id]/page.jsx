import BookingCard from "@/components/BookingCard";
import { DeleteAlert } from "@/components/DelateAlert";
import { EditModal } from "@/components/EditModal";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

import Image from "next/image";
import React from "react";

import { LuSun, LuMapPin, LuClock, LuCalendar, LuTag } from "react-icons/lu";

const DestinationDetailsPage = async ({ params }) => {
  const { id } = await params;
const tokenData = await auth.api.getToken({
  headers: await headers(),
});

const token = tokenData?.token;

  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/destination/${id}`, {
    cache: "no-store",
    headers: {
      authorization: `Bearer ${token}`,
    },
    
  });
  

  const destination = await res.json();
  console.log(destination);
console.log(res.status);

  if (!destination) {
    return (
      <div className="h-screen flex items-center justify-center text-xl">
        Destination not found
      </div>
    );
  }

  const {
    imageUrl,
    destinationName,
    country,
    category,
    price,
    duration,
    departureDate,
    description,
  } = destination;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex justify-end gap-2 p-5">
        <EditModal destination={destination} />
        <DeleteAlert destination={destination} />
      </div>
      {/* Hero Section */}
      <div className="relative w-full h-[450px] rounded-2xl overflow-hidden shadow-lg">
        <Image
          src={imageUrl}
          alt={destinationName}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-end p-6">
          <div className="text-white">
            <h1 className="text-4xl font-bold">{destinationName}</h1>
            <p className="flex items-center gap-2 mt-2">
              <LuMapPin /> {country}
            </p>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
        {/* Left Content */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-3">About this trip</h2>
            <p className="text-gray-600 leading-relaxed">{description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 border rounded-xl">
              <p className="text-sm text-gray-500 flex items-center gap-2">
                <LuTag /> Category
              </p>
              <p className="font-semibold">{category}</p>
            </div>

            <div className="p-4 border rounded-xl">
              <p className="text-sm text-gray-500 flex items-center gap-2">
                <LuClock /> Duration
              </p>
              <p className="font-semibold">{duration}</p>
            </div>

            <div className="p-4 border rounded-xl">
              <p className="text-sm text-gray-500 flex items-center gap-2">
                <LuCalendar /> Departure
              </p>
              <p className="font-semibold">{departureDate}</p>
            </div>

            <div className="p-4 border rounded-xl">
              <p className="text-sm text-gray-500 flex items-center gap-2">
                <LuSun /> Country
              </p>
              <p className="font-semibold">{country}</p>
            </div>
          </div>
        </div>

        {/* Right Sidebar (Price Card) */}
        <BookingCard destination={destination} />
      </div>
    </div>
  );
};

export default DestinationDetailsPage;
