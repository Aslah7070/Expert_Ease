
import type React from "react";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalTrigger,
} from "../ui/animatedModal";

type AnimatedModalDemoProps={
  title:string|React.ReactElement,
  btn1:string,
  btn2:string,
  children:React.ReactElement
  toggleColor?:string
  onSubmit?:()=>void
  onCancel?:()=>void
}

export function AnimatedModalDemo   ({title,btn1,btn2,children,onSubmit,onCancel,toggleColor}:AnimatedModalDemoProps) {

  return (
    <div className=" flex items-center justify-center ">
      <Modal>
        <ModalTrigger className={`py-2  ${toggleColor} dark:text-black text-white flex justify-center group/modal-btn`}>
          <span className=" text-center  text-white  transition duration-500">
           {title}
          </span>

        </ModalTrigger>
        <ModalBody
       
        >
          <ModalContent  className="overflow-auto scrollbar-hide " >
            {children}
          </ModalContent>
          <ModalFooter className="gap-4">
            <button 
            onClick={onCancel}
            className="px-2 py-1 bg-gray-200 text-black dark:bg-black dark:border-black dark:text-white border border-gray-300 rounded-md text-sm w-28">
           {btn1}
            </button>
            <button 
            onClick={onSubmit}
            className="bg-black text-white dark:bg-white dark:text-black text-sm px-2 py-1 rounded-md border border-black w-28">
              {btn2}
            </button>
          </ModalFooter>
        </ModalBody>
      </Modal>
    </div>
  );
}



