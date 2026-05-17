import { Button } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { LuMapPin } from "react-icons/lu";
import { SlCalender } from "react-icons/sl";

const DestinationCard = ({ destination }) => {
  const {
    imageUrl,
    _id,
    destinationName,
    country,
    category,
    price,
    duration,
    departureDate,
    description,
  } = destination;
  return (
    <div className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={imageUrl}
          alt={destinationName}
          height={400}
          width={400}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="p-4">
        <div className="flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-blue-600">
          <LuMapPin className="text-blue-500" />
          <span>{country}</span>
        </div>
        <h2 className="mt-1 text-xl font-bold text-slate-800 line-clamp-1">
          {destinationName}
        </h2>

        <div className=" text-sm font-semibold text-slate-800 backdrop-blur-sm">
          <h3>${price}</h3>
        </div>
        <div className="mt-4 flex items-center justify-between border-t pt-4 text-sm text-slate-500">
          <div className="flex items-center gap-1.5">
            <SlCalender className="text-slate-400" />
            <span>{duration}</span>
          </div>

          <Link href={`/destinations/${_id}`}>   <Button
            variant="gost"
            className=" text-lg font-semibold hover:text-blue-700"
          >
            View Details →
          </Button></Link>
       
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;
