

type BookingCardProps={
      userName:string
      service:string
      date:string
      time:string
      status:string
      photo:string
      
}


export const BookingCard = ({ userName, date, time, status, photo }:BookingCardProps) => {
  return (
    <div className="flex items-start gap-3 p-4 border-b hover:bg-gray-50 transition cursor-pointer">

      <div className="w-12 h-12 rounded-md overflow-hidden">
        <img src={photo} alt={userName} className="w-full h-full object-cover" />
      </div>


      <div className="flex-1">
       <div>
         <h2 className="text-black font-bold text-sm">{userName}</h2>
       
        <p className="text-gray-500 text-xs">
          <span className="font-semibold text-black">Date:</span> {date} <br />
           <span className="font-semibold text-black">Time:</span> {time}
        </p>
       </div>
      </div>

      <div>
         <span
          className={`mt-2 inline-block text-xs px-2 py-0.5 ${
            status === "Completed"
              ? "bg-green-100 text-green-600"
              : status === "Pending"
              ? "bg-yellow-100 text-yellow-600"
              : "bg-red-100 text-red-600"
          }`}
        >
          {status}
        </span>
      </div>

    

    </div>
  );
};