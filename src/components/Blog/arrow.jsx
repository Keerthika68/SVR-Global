import { SiTicktick } from "react-icons/si";

const features = [
  "Internet of Things Expansion",
  "5G Network Rollout The deployment",
  "Blockchain Technology Blockchain",
  "Cybersecurity Concerns",
];

export default function FeaturesList() {
  return (
    <div className="w-full flex justify-center bg-gray-100 py-8 px-4">
      <div className="w-full max-w-[728px] grid grid-cols-1 sm:grid-cols-2 gap-6">
        {[...Array(2)].map((_, colIndex) => (
          <ul key={colIndex} className="space-y-4">
            {features.map((feature, i) => (
              <li key={i} className="flex items-start space-x-2">
                <SiTicktick className="mt-1 text-black" />
                <span className="text-gray-800 text-base sm:text-lg">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
