
import * as React from "react"

import { Calendar } from "../ui/calender"

export function BookingCalendar() {
 
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      className="rounded-md border h-full shadow-sm"
      captionLayout="dropdown"
    />
  )
}
