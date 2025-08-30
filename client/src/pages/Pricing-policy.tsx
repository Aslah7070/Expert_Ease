import { Dot } from "lucide-react";

const PricingPolicy = () => {
  return (
    <div className="pt-22">
      <div className="min-h-screen  bg-gradient-to-b from-[#86a8e7] via-[#86a8e7] to-[#b8c9d2] text-gray-200 px-6 md:px-20 py-10">
        <header className="text-center mb-12">
          <h1 className="text-4xl text-black md:text-5xl font-semibold">
            Pricing <span className="text-black">Policy</span>
          </h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10  md:ps-40">
          <main className="md:col-span-3 w-4/5  space-y-10 text-sm md:text-base bg-aber-500 leading-relaxed">
            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-semibold text-black">
                <span className="text-pink-900">1-</span>Expert
                Pricing
              </h2>
              <div className="text-black px-10">
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>{" "}
                  Talk to Pro allows mentors to set their own session fees
                  within our platform guidelines:
                </p>
              </div>
            </section>

            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-semibold text-black">
                <span className="text-pink-900">2-</span>Pricing Guidelines
              </h2>
              <div className="text-black px-10">
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>{" "}
                  Mentors must set prices between ₹100 to ₹10,000 per session
                </p>
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
                  Consider your experience and expertise when setting prices
                </p>
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
                  Competitive pricing attracts more mentees
                </p>
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
                  You can adjust pricing at any time (changes apply only to
                  future sessions)
                </p>
              </div>
            </section>

            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-semibold text-black">
                <span className="text-pink-900">3-</span>PlatForm Fees
              </h2>
              <div className="text-black px-10">
                <div className="text-black px-10">
                  <p className="flex ">
                    <span className="text-pink-900 me-2">
                      <Dot />
                    </span>{" "}
                    90% to mentor
                  </p>
                  <p className="flex ">
                    <span className="text-pink-900 me-2">
                      <Dot />
                    </span>
                    10% platform fee
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-semibold text-black">
                <span className="text-pink-900">4-</span> Payment Processing
              </h2>
              <div className="text-black px-10">
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>{" "}
                  All payments are processed via Razorpay. Mentors receive payments after session completion.
                </p>
              
              </div>

              <div className="text-black px-10"></div>
            </section>

           
          </main>
        </div>
      </div>
    </div>
  );
};

export default PricingPolicy;
