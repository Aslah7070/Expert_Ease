import { Dot } from "lucide-react";

const TermsConditions = () => {
  return (
    <div className="pt-22">
      <div className="min-h-screen  bg-gradient-to-b from-[#86a8e7] via-[#86a8e7] to-[#b8c9d2] text-gray-200 px-6 md:px-20 py-10">
        <header className="text-center mb-12">
          <h1 className="text-4xl text-black md:text-5xl font-bold">
            Privacy <span className="text-black">Policy</span>
          </h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10  md:ps-40">


          <main className="md:col-span-3 w-4/5  space-y-10 text-sm md:text-base bg-aber-500 leading-relaxed">
            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-bold text-black">
                <span className="text-pink-900">1-</span>Information We Collect
              </h2>
              <div className="text-black px-10">
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>{" "}
                  Name, email, phone number
                </p>
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>{" "}
                  Profile picture (stored in AWS S3)
                </p>
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
                  Encrypted passwords (not visible to anyone including admins)
                </p>
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
                  Session booking details
                </p>
              </div>
            </section>

            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-bold text-black">
                <span className="text-pink-900">2-</span> How We Use Your Information
              </h2>
              <div className="text-black px-10">
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>{" "}
                  Account creation and authentication
                </p>
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
                  Session coordination
                </p>
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
                  Payment processing
                </p>
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
                  Customer support
                </p>
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
                  Feedback support
                </p>
              </div>
            </section>

            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-bold text-black">
                 <span className="text-pink-900">3-</span>Data Storage & Security
              </h2>
              <div className="text-black px-10">
                <p className="flex ">
                      <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
                  All data is stored in MongoDB Atlas databases. Profile images
                  are stored in AWS S3 buckets. Passwords are encrypted using
                  industry-standard protocols.
                </p>
              </div>
            </section>

            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-bold text-black">
               <span className="text-pink-900">4-</span>  Third-party-services
              </h2>
              <div className="text-black px-10">
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>{" "}
                  Razorpay for payments (PCI-DSS compliant)
                </p>
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
                  Google Meet Support For Session
                </p>
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
                  AWS Cloud service
                </p>
              </div>

              <div className="text-black px-10"></div>
            </section>

            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-bold text-black">
              <span className="text-pink-900">5-</span>   Accound Deletion
              </h2>
          
                <div className="text-black px-10">
                <p className="flex ">
                      <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
              You can send a request for your account deletion by contacting
                  our support team.
                </p>
              </div>
            </section>

            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-bold text-black">
               <span className="text-pink-900">6-</span>  Children’s Privacy
              </h2>


            <div className="text-black px-10">
                <p className="flex ">
                      <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
                   Our services are not intended for individuals under 16 years
                old. We do not knowingly collect information from children.
                </p>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;
