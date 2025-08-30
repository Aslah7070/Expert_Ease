import { Diamond, Dot } from "lucide-react";

const TermsConditions = () => {
  return (
    <div className="pt-22">
      <div className="min-h-screen  bg-gradient-to-b from-[#86a8e7] via-[#86a8e7] to-[#b8c9d2] text-gray-200 px-6 md:px-20 py-10">
        <header className="text-center mb-12">
          <h2 className="text-4xl text-black md:text-5xl font-semibold">
            Terms&<span className="text-black">Conditions</span>
          </h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10  md:ps-40">


          <main className="md:col-span-3 w-4/5  space-y-10 text-sm md:text-base bg-aber-500 leading-relaxed">
            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-semibold text-black">
                <span className="text-pink-900">1-</span>Introduction
              </h2>
              <div className="text-black px-10">
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>{" "}
                Welcome to Expert Ease! By using our mentorship platform, where students connect with experienced professionals, you agree to the following terms and conditions.
                </p>
            
              
              </div>
            </section>

            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-semibold text-black">
                <span className="text-pink-900">2-</span> Booking Sessions
              </h2>
              <div className="text-black px-10">
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>{" "}
               Users can book 1-hour sessions with verified professionals. All professionals are manually vetted by our admin team before approval.
                </p>
               
              </div>
            </section>

            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-semibold text-black">
                 <span className="text-pink-900">3-</span>Session Conduct
              </h2>
              <div className="text-black px-10">
                <p className="flex ">
                      <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
             All sessions are conducted via Google Meet. The link will be provided to both parties after booking confirmation.
                </p>
              </div>
            </section>

            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-semibold text-black">
               <span className="text-pink-900">4-</span>  Cancellation Policy
              </h2>
              <div className="text-black px-10">
               <div className="">
                 <p className="flex  ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>{" "}
                 Users may cancel sessions under the following conditions:

                </p>
                <p className="flex  px-9 items-center">
                  <span className="text-black me-2">
              <Diamond className="w-4"  />
                  </span>{" "}
                   Cancel 3+ hours before session → 100% refund

                </p>
                    <p className="flex  px-9 items-center">
                  <span className="text-black me-2">
              <Diamond className="w-4 "  />
                  </span>{" "}
                 Cancel within 3 hours of session → 90% refund (10% compensation to mentor)

                </p>
               </div>
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
                  Expert cannot cancel sessions once booked.
                </p>
      
              </div>

              <div className="text-black px-10"></div>
            </section>

            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-semibold text-black">
              <span className="text-pink-900">5-</span> Refund Policy
              </h2>
          
                <div className="text-black px-10">
                <p className="flex ">
                      <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
            If the mentor doesn't join → 100% refund to user

                </p>
                 <p className="flex ">
                      <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
          If the user doesn't join → 90% refund (10% compensation to mentor)

                </p>
              </div>
            </section>

            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-semibold text-black">
               <span className="text-pink-900">6-</span>  Completed Sessions
              </h2>


            <div className="text-black px-10">
                <p className="flex ">
                      <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
                  For completed sessions: 90% goes to the mentor, 10% is retained as platform fee.
                </p>
              </div>
            </section>

               <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-semibold text-black">
               <span className="text-pink-900">6-</span> Payments
              </h2>


            <div className="text-black px-10">
                <p className="flex ">
                      <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
                  For completed sessions: 90% goes to the mentor, 10% is retained as platform fee.
                </p>
              </div>
            </section>

               <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-semibold text-black">
               <span className="text-pink-900">6-</span>  Pricing Policy
              </h2>


            <div className="text-black px-10">
                <p className="flex ">
                      <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
                Refer to our dedicated Pricing Policy page for details on mentor pricing and platform fees.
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
