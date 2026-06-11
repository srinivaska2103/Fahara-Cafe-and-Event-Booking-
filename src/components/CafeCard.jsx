import { Link } from "react-router-dom";
import pb from "../api/pocketbase";

export default function CafeCard({ cafe }) {
  const logo =
    cafe.logo
      ? pb.files.getURL(cafe, cafe.logo)
      : "https://placehold.co/600x400";

  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

      <img
        src={logo}
        alt={cafe.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">

        <h2 className="text-xl font-bold">
          {cafe.name}
        </h2>

        <p className="text-gray-600 mt-2">
          {cafe.address}
        </p>

        <div className="flex justify-between mt-4">

          <span>
             {cafe.capacity}
          </span>

          <span>
            ₹{cafe.pricePerHour}
          </span>

        </div>

        <Link
          to={`/cafe/${cafe.id}`}
          className="block mt-5 bg-primary text-white text-center py-3 rounded-xl"
        >
          View Cafe
        </Link>

      </div>
    </div>
  );
}