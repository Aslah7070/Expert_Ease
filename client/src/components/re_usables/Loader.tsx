import { ThreeDot } from "react-loading-indicators";

export default function Loader() {
  return (
    <div className="flex justify-center text-white items-center h-screen">
      <ThreeDot
        variant="bounce"    
        color="#fff"      
        size="medium"        
        text="Loading..."   
        textColor="#fff"    

      />
    </div>
  );
}
