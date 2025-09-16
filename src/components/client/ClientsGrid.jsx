import Link from "next/link";
import ClientLogo from "../../components/client/ClientLogo";

const clients = [
  {
    id: 1,
    logo: "/image/vecan.png",
    link: "https://qodify.peacefulqode.co.in/contact-us/",
  },
  { id: 2, logo: "/image/ewire.png", link: "#" },
  { id: 3, logo: "/image/class.png", link: "#" },
  { id: 4, logo: "/image/bby.png", link: "#" },
  { id: 5, logo: "/image/air.png", link: "#" },
  { id: 6, logo: "/image/gat.png", link: "#" },
  { id: 7, logo: "/image/good.png", link: "#" },
  { id: 8, logo: "/image/ecwash.png", link: "#" },
  { id: 8, logo: "/image/arulmigu.png", link: "#" },
  { id: 8, logo: "/image/just.png", link: "#" },
  { id: 8, logo: "/image/pomona.png", link: "#" },
  { id: 8, logo: "/image/rcc.png", link: "#" },
  { id: 8, logo: "/image/sri.png", link: "#" },
  { id: 8, logo: "/image/tele.png", link: "#" },
  { id: 8, logo: "/image/valvesonly.png", link: "#" },
  { id: 8, logo: "/image/vkd.png", link: "#" },
];

const ClientsGrid = () => {
  return (
    <div className="flex flex-wrap justify-center bg-mediumgray gap-6 px-4 md:px-20 py-10 md:py-24 mt-[-100px]">
      {clients.map((client) => (
        <div
          key={client.id}
          className="relative group bg-white p-8 rounded-md shadow hover:shadow-lg transition overflow-hidden
                     w-full sm:w-[48%] lg:w-[48%] xl:w-[23%]">
          <ClientLogo logo={client.logo} id={client.id} />

          {/* Optional: Add name/tagline if needed */}
          {client.name && (
            <h3 className="text-lg font-semibold text-center">{client.name}</h3>
          )}
          {client.tagline && (
            <p className="text-xs text-center text-gray-500">
              {client.tagline}
            </p>
          )}

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-greeny flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 cursor-pointer">
            <h5 className="text-black text-lg font-bold">
              <Link href={client.link}>VISIT WEBSITE</Link>
            </h5>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ClientsGrid;
