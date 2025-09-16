import Image from 'next/image';
 
const ClientLogo = ({ logo, id }) => (
<div className="w-full h-32 flex items-center justify-center mb-4 transition-opacity duration-500 group-hover:opacity-0">
<Image
      src={logo}
      alt={`client logo ${id}`}
      width={200}
      height={200}
      className="object-contain"
    />
</div>
);
 
export default ClientLogo;