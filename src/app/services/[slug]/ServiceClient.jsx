// app/services/[slug]/ServiceClient.jsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Breadcrumb from "@/components/_components/Breadcrumb";
import Sidebar from "@/components/sidebar/Sidebar";
import ServiceDetails from "@/components/sidebar/ServiceDetails";
import { getAllServices, getServiceBySlug } from "@/lib/api";

export default function ServiceClient({ slug }) {
  const router = useRouter();
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [prevService, setPrevService] = useState(null);
  const [nextService, setNextService] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [allServices, serviceDetails] = await Promise.all([
          getAllServices(),
          getServiceBySlug(slug),
        ]);

        setServices(allServices);
        setSelectedService(serviceDetails || null);

        // Determine previous and next services
        const currentIndex = allServices.findIndex(
          (service) => service.slug === slug
        );

        setPrevService(currentIndex > 0 ? allServices[currentIndex - 1] : null);
        setNextService(
          currentIndex < allServices.length - 1
            ? allServices[currentIndex + 1]
            : null
        );
      } catch (error) {
        console.error("Error loading service:", error);
        setSelectedService(null);
      }
    };

    fetchData();
  }, [slug]);

  const handleSelect = (selectedSlug) => {
    router.push(`/services/${selectedSlug}`);
  };

  return (
    <main>
      <Breadcrumb />
      <div className="container mx-auto px-4 md:px-6 xl:px-16 py-8 flex flex-col-reverse lg:flex-row gap-10">
        <div className="w-full lg:w-1/3">
          <Sidebar data={services} onSelect={handleSelect} selected={slug} />
        </div>
        <div className="w-full lg:w-2/3">
          {selectedService ? (
            <ServiceDetails
              category={selectedService}
              prevService={prevService}
              nextService={nextService}
            />
          ) : (
            <div className="text-center py-10 text-red-500">
              Service not found
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
