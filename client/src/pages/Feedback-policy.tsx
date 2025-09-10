import { Dot } from "lucide-react";

const FeedbackPolicy = () => {
  return (
    <div className="pt-22">
      <div className="min-h-screen bg-gradient-to-b from-[#86a8e7] via-[#86a8e7] to-[#b8c9d2] text-gray-200 px-6 md:px-20 py-10">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-semibold text-black">
            Feedback <span className="text-black">Policy</span>
          </h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:ps-40">
          <main className="md:col-span-3 w-4/5 space-y-10 text-sm md:text-base bg-aber-500 leading-relaxed">

           
            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-semibold text-black">
                <span className="text-pink-900">1-</span> Website Feedback
              </h2>
              <div className="text-black px-10 space-y-2">
                <p className="flex">
                  <span className="text-pink-900 me-2"><Dot /></span>
                  All website feedback will be reviewed by the admin team.
                </p>
                <p className="flex">
                  <span className="text-pink-900 me-2"><Dot /></span>
                  Verified feedback will be displayed publicly for all users and experts.
                </p>
                <p className="flex">
                  <span className="text-pink-900 me-2"><Dot /></span>
                  Feedback should be constructive, relevant, and respectful.
                </p>
              </div>
            </section>

           
            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-semibold text-black">
                <span className="text-pink-900">2-</span> Expert Feedback
              </h2>
              <div className="text-black px-10 space-y-2">
                <p className="flex">
                  <span className="text-pink-900 me-2"><Dot /></span>
                  Feedback about experts will be reviewed by admin before publishing.
                </p>
                <p className="flex">
                  <span className="text-pink-900 me-2"><Dot /></span>
                  Verified feedback will be publicly visible and associated with the expert.
                </p>
                <p className="flex">
                  <span className="text-pink-900 me-2"><Dot /></span>
                  Please provide honest and constructive feedback to help improve services.
                </p>
              </div>
            </section>

          
            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-semibold text-black">
                <span className="text-pink-900">3-</span> Privacy and Conduct
              </h2>
              <div className="text-black px-10 space-y-2">
                <p className="flex">
                  <span className="text-pink-900 me-2"><Dot /></span>
                  Do not include personal or sensitive information in feedback.
                </p>
                <p className="flex">
                  <span className="text-pink-900 me-2"><Dot /></span>
                  Offensive, abusive, or inappropriate content will not be published.
                </p>
                <p className="flex">
                  <span className="text-pink-900 me-2"><Dot /></span>
                  By submitting feedback, you consent to its use on our platform after verification.
                </p>
              </div>
            </section>

           
            <section className="space-y-5">
              <h2 className="text-lg md:text-2xl font-semibold text-black">
                <span className="text-pink-900">4-</span> Moderation
              </h2>
              <div className="text-black px-10 space-y-2">
                <p className="flex">
                  <span className="text-pink-900 me-2"><Dot /></span>
                  Admins may reject feedback that does not comply with guidelines.
                </p>
                <p className="flex">
                  <span className="text-pink-900 me-2"><Dot /></span>
                  Feedback is intended to improve our platform and help users make informed decisions.
                </p>
              </div>
            </section>

          </main>
        </div>
      </div>
    </div>
  );
};

export default FeedbackPolicy;
