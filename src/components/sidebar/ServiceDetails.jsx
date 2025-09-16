// app/services/[slug]/ServiceDetails.jsx
import Link from "next/link";
import Image from "next/image";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const ServiceDetails = ({ category, prevService, nextService }) => {
  if (!category) return null;

  return (
    <section className="bg-white rounded-xl space-y-10 transition-all duration-300">
      {/* Top Image */}
      <div className="w-full aspect-video relative rounded-lg overflow-hidden">
        <Image
          src={"/services/s1.png" || category.featured_image}
          alt={category.title}
          fill
          className="object-cover rounded-lg"
          sizes="(min-width: 1024px) 700px, 100vw"
          priority
        />
      </div>

      {/* Title and Description */}
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          {category.title}
        </h2>
        <p className="text-gray-600 text-base leading-relaxed">
          {category.description}
        </p>
      </div>

      {/* Related Services */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
        {category.related?.map((item, i) => (
          <div
            key={i}
            className="flex flex-col items-center text-center md:flex-row md:items-start md:text-left gap-4">
            <div className="bg-greeny p-3 rounded-md shrink-0">
              <Image src={item.icon} alt={item.title} width={40} height={40} />
            </div>
            <div>
              <h4 className="font-bold text-xl text-black">{item.title}</h4>
              <p className="text-gray-600 text-base">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Links */}
      <div className="flex justify-between mt-8 gap-6">
        {prevService ? (
          <Link
            href={`/services/${prevService.slug}`}
            className="flex items-center text-greeny hover:underline">
            <FaArrowLeft className="mr-2" />
            <span>{prevService.title}</span>
          </Link>
        ) : (
          <div />
        )}
        {nextService ? (
          <Link
            href={`/services/${nextService.slug}`}
            className="flex items-center justify-end text-greeny hover:underline">
            <span>{nextService.title}</span>
            <FaArrowRight className="ml-2" />
          </Link>
        ) : (
          <div />
        )}
      </div>
    </section>
  );
};

export default ServiceDetails;
