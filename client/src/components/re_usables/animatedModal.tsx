
import type React from "react";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
} from "../ui/animatedModal";

type AnimatedModalDemoProps={
  title:string|React.ReactElement,
  btn1:string|React.ReactElement,
  btn2:string|React.ReactElement,
  children:React.ReactElement
  toggleColor?:string
  onSubmit?:()=>void
  onCancel?:()=>void

}

export function AnimatedModalDemo   ({title,btn1,btn2,children}:AnimatedModalDemoProps) {


  return (
    <div className=" flex items-center bg-white justify-center ">
      <Modal>
     {title}
        <ModalBody
       
        >
          <ModalContent  className="overflow-auto scrollbar-hide " >
            {children}
          </ModalContent>
          <ModalFooter className="gap-4">
           

           {btn1}
          
       {btn2}
          </ModalFooter>
        </ModalBody>
      </Modal>
    </div>
  );
}

