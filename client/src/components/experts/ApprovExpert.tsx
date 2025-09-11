
import { CheckCircle, ShieldAlert, Loader2 } from "lucide-react";

const ApprovalPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-primary/10 to-primary/30 pt-22 pb-22 px-6">
      <div className="w-full max-w-2xl  rounded-2xl  p-8 text-black">
        <h1 className="text-2xl font-semibold text-center mb-6">
          Thank you for submitting your professional profile to{" "}
     <span className="bg-gradient-to-r from-[#0b45b1] via-[#3b70d3] to-green-600 bg-clip-text text-md font-bold text-transparent">
  TalkExperts
</span>
        </h1>
        <div className="border p-4 rounded-xl mb-6 flex items-start gap-3">
          <Loader2 className="w-6 h-6 text-indigo-400 animate-spin" />
          <p>
            Our admin team is carefully reviewing your application to ensure you
            meet our professional standards. <br />
            <span className="text-gray-400">This process typically takes up to 24 hours.</span>
          </p>
        </div>
        <div className="border border-gray-700 rounded-xl p-4 mb-6">
          <h2 className="font-medium text-lg mb-2">Application Details</h2>
          <div className="flex justify-between text-sm">
            <p>
              <span className="font-semibold">Application ID:</span> 68c27b27e1c1d062d455249a
            </p>
            <p>
              <span className="font-semibold">Contact Email:</span>{" "}
              arshad@gmail.com
            </p>
          </div>
        </div>
        <div className="mb-6">
          <h2 className="font-medium text-lg mb-2">What happens next?</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <CheckCircle className="w-7 h-7 text-green-800 mt-0.5" />
              <p>
                <span className="font-semibold">Approval:</span> Once approved,
                you'll receive an email notification and can start your Talk to
                Pro professional journey immediately.
              </p>
            </li>
            <li className="flex items-start gap-2">
              <ShieldAlert className="w-7 h-7 text-yellow-600 mt-0.5" />
              <p>
                <span className="font-semibold">Additional Information:</span>{" "}
                If we need more details, we'll contact you at the email address
                provided.
              </p>
            </li>
          </ul>
        </div>
        <div className="bg-gray-800 p-4 rounded-xl text-sm text-gray-400 text-center">
          Need help? Contact our support team at{" "}
          <a
            href="mailto:admin@talktopro.in"
            className="text-indigo-400 hover:underline"
          >
            talkexpert@gmail.com
          </a>
        </div>
      </div>
    </div>
  );
};

export default ApprovalPage;
