import { Diamond, Dot } from 'lucide-react'


const RefundPolicey = () => {
  return (
 <div className="pt-22">
      <div className="min-h-screen  bg-gradient-to-b from-[#86a8e7] via-[#86a8e7] to-[#b8c9d2] text-gray-200 px-6 md:px-20 py-10">
        <header className="text-center mb-12">
          <h1 className="text-4xl text-black md:text-5xl font-bold">
            Refund <span className="text-black">Policy</span>
          </h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10  md:ps-40">


          <main className="md:col-span-3 w-4/5  space-y-10 text-sm md:text-base bg-aber-500 leading-relaxed">
            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-bold text-black">
                <span className="text-pink-900">1-</span>General Refund Rules
              </h2>
              <div className="text-black px-10">
                <p className="flex ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>{" "}
                 All refunds are processed based on the following conditions
                </p>
              </div>
            </section>

            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-bold text-black">
                <span className="text-pink-900">2-</span> Cancellation by User
              </h2>
              <div className="text-black px-10">
                <div className="">
                 <p className="flex  ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>{" "}
               Example 1

                </p>
                <p className="flex  px-9 items-center">
                  <span className="text-black me-2">
              {/* <Diamond className="w-4"  /> */}
                  </span>{" "}
                 <span className='font-bold mr-2 text-2xl'>-</span>  Session time: 3:00 PM - 4:00 PM

                </p>
                    <p className="flex  px-9 items-center">
                  <span className="text-black me-2">
              {/* <Diamond className="w-4 "  /> */}
                  </span>{" "}
                 <span className='font-bold mr-2 text-2xl'>-</span>  Cancel at 10:00 AM (3+ hours before)

                </p>

                   <p className="flex  px-11 items-center">
                  <span className="text-black me-2">
              <Diamond className="w-3"  />
                  </span>{" "}100% Refund

                </p>
               </div>

                <div className="">
                 <p className="flex  ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>{" "}
               Example 2

                </p>
                <p className="flex  px-9 items-center">
                  <span className="text-black me-2">
             
                  </span>{" "}
                 <span className='font-bold mr-2 text-2xl'>-</span> Session time: 3:00 PM - 4:00 PM


                </p>
                    <p className="flex  px-9 items-center">
                  <span className="text-black me-2">
          
                  </span>{" "}
                  <span className='font-bold mr-2 text-2xl'>-</span> Cancel at 2:00 PM (within 3 hours)

                </p>
                
                   <p className="flex  px-11 items-center">
                  <span className="text-black me-2">
              <Diamond className="w-3"  />
                  </span>{" "}100% Refund

                </p>
               </div>
              </div>
            </section>

            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-bold text-black">
                 <span className="text-pink-900">3-</span>Over View
              </h2>
              <div className="text-black px-10">

                   <div className="">
                 <p className="flex  ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>{" "}
               If mentor doesn't join:

                </p>
                <p className="flex  px-9 items-center">
                  <span className="text-black me-2">
             
                  </span>{" "}
                 <span className='font-bold mr-2 text-2xl'>-</span> 100% refund to user


                </p>

                  <p className="flex  ">
                  <span className="text-pink-900 me-2">
                    <Dot />
                  </span>{" "}
              If user doesn't join:

                </p>
                <p className="flex  px-9 items-center">
                  <span className="text-black me-2">
             
                  </span>{" "}
                 <span className='font-bold mr-2 text-2xl'>-</span>If user doesn't join:


                </p>
               </div>
              </div>
            </section>

            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-bold text-black">
               <span className="text-pink-900">4-</span>Completed Sessions
              </h2>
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

              <div className="text-black px-10"></div>
            </section>

            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-bold text-black">
              <span className="text-pink-900">5-</span> Refund Processing
              </h2>
          
                <div className="text-black px-10">
                <p className="flex ">
                      <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
     Refunds are processed within 24 hours and will be credited to the original payment method on the next business day.
                </p>
              </div>
            </section>

            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-bold text-black">
               <span className="text-pink-900">6-</span> Disputes
              </h2>


            <div className="text-black px-10">
                <p className="flex ">
                      <span className="text-pink-900 me-2">
                    <Dot />
                  </span>
            For any refund disputes, please contact us through the contact page with your booking details.
                </p>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  )
}

export default RefundPolicey
