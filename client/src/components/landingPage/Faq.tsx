import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/Accordian";

import { accordionData } from "../../constants/faqs.constants";
export function Faqs() {
  return (
    <div className="w-full h-screen flex justify-center items-center bg-gradient-to-tr from-primary/60 to-primary/10">
      <Accordion
        type="single"
        collapsible
        className=" w-full md:w-8/12 bg-[#74a3c3dd] rounded-2xl p-8 "
        defaultValue="item-0"
      >
        {accordionData.map((item) => (
          <AccordionItem className="" key={item.id} value={item.id}>
            <AccordionTrigger>{item.title}</AccordionTrigger>
            <AccordionContent className="  text-balance">
              <p>{item.content} </p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
