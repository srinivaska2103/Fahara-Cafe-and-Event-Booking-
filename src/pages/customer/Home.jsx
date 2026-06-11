import { useEffect, useState } from "react";
import pb from "../../api/pocketbase";
import Navbar from "../../components/Navbar";
import CafeCard from "../../components/CafeCard";

export default function Home() {
  const [cafes, setCafes] = useState([]);

  useEffect(() => {
    loadCafes();
  }, []);

  async function loadCafes() {
    const data =
      await pb
        .collection("cafes")
        .getFullList();

    setCafes(data);
  }

  return (
    <>
      <Navbar />

      <div className="container mx-auto px-4 py-10">

        <h1 className="text-4xl font-bold text-primary mb-10">
          Discover Amazing Cafes
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {cafes.map((cafe) => (
            <CafeCard
              key={cafe.id}
              cafe={cafe}
            />
          ))}

        </div>

      </div>
    </>
  );
}