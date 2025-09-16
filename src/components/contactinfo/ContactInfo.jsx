import { FaLocationDot } from "react-icons/fa6";
import { FaHeadset } from "react-icons/fa6";
import { IoMdMail } from "react-icons/io";
import Image from "next/image";


export default function ContactInfo() {
  return (
    <section className="bg-white py-12 text-center">
      <button className="bg-greeny text-black px-5 py-2 rounded-md font-semibold mb-4">
        CONTACT INFO
      </button>
      <h2 className="text-4xl font-bold mb-10">Our Contact Information</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {/* Location Card */}
        <div className="bg-gray-100 p-6 rounded-lg shadow-md">
          <div className="flex justify-center mb-4">
            <div className="bg-black text-white p-4 rounded-full text-3xl cursor-pointer hover:bg-greeny">
              <FaLocationDot/>
            </div>
          </div>
          <h3 className="text-2xl font-bold mb-2">Our Location</h3>
          <p>Coimbatore, Tamil Nadu</p>
          <p>India</p>
        </div>
 {/* Contact Card */}
      <div className="bg-gray-100 p-6 rounded-lg shadow-md">
  <div className="flex justify-center mb-4">
    <div className="bg-black text-white p-4 rounded-full text-3xl cursor-pointer hover:bg-greeny">
      <FaHeadset />
    </div>
  </div>
  <h3 className="text-2xl font-bold mb-2 text-center">Our Contact</h3>
  <div className="flex justify-center">
    <Image
      src="/image/phone.png"
      alt="Phone Number"
      className="align-middle"
      width={200}
      height={24}
    />
  </div>
</div>


        {/* Mail Card */}
        <div className="bg-gray-100 p-6 rounded-lg shadow-md">
          <div className="flex justify-center mb-4">
            <div className="bg-black text-white p-4 rounded-full text-3xl  cursor-pointer hover:bg-greeny">
              <IoMdMail />
            </div>
          </div>
          <h3 className="text-2xl font-bold mb-2">Mail US</h3>
          {/* <p>info@svrglobalsolutions.com</p> */}
           <div className="flex justify-center">
    <Image
      src="/image/email.png"
      alt="email Number"
      className="align-middle"
      width={300}
      height={24}
    />
  </div>
        </div>
       


      </div>
    </section>
  );
}