
import DestinationCard from "@/components/DestinationCard";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import React from "react";

const DestinationPage = async () => {
  const tokenData = await auth.api.getToken({
    headers: await headers(),
  });
  
  const token = tokenData?.token;
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/destination`, {
    headers: {
      authorization: `Bearer ${token}`,
    },
  });
  const destinations = await res.json();

  return (
    <div className="max-w-7xl mx-auto">
      <h1>All Destinations {destinations.length}</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-5">
        {destinations.map((destination) => (
          <DestinationCard key={destination._id} destination={destination} />
        ))}
      </div>
    </div>
  );
};

export default DestinationPage;
