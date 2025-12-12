import { FeatureProps } from "@/types/FeatureProps";
import FeatureCard from "./FeatureCard";

const feat: FeatureProps[] = [
  {
    id: 1,
    title: "Home Appliances",
    description: "",
    image: "/feature/home.jpg",
  },
  {
    id: 2,
    title: "Electronics",
    description: "",
    image: "/feature/electronics.jpeg",
  },
  {
    id: 3,
    title: "Lifestyle",
    description: "",
    image: "/feature/fashion.jpg",
  },
];

export default function FeatureGrid() {
  return (
    <div className="mb-6">
      <h2 className="text-center text-2xl font-extrabold">Categories</h2>

      <div className="max-w-6xl mx-auto mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 ">
        {feat.map((x) => (
          <FeatureCard key={x.id} feature={x} />
        ))}
      </div>
    </div>
  );
}
