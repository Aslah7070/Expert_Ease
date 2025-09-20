import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import dayjs from "dayjs";

export default function BasicDateCalendar() {
  const bookedDates = [
    dayjs("2025-09-02"),
    dayjs("2025-09-14"),
    dayjs("2025-09-20"),
    dayjs("2025-09-25"),
  ];

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DateCalendar
       sx={{
            width: "100%",             
            maxWidth: 400,            
            "& .MuiDayCalendar-root": {
              width: "100%",
            },
          }}
        slotProps={{
          day: (ownerState) => {
            const today = dayjs();
            const isBooked = bookedDates.some((d) =>
              d.isSame(ownerState.day, "day")
            );
            const isPast = ownerState.day.isBefore(today, "day");

            return {
              sx: {
                bgcolor: isBooked
                  ? isPast
                    ? "gray" 
                    : "green" 
                  : "inherit",
                color: isBooked ? "white" : "inherit",
                borderRadius: "50%",
                "&:hover": {
                  bgcolor: isBooked
                    ? isPast
                      ? "yellow"
                      : "darkgreen"
                    : "lightgray",
                  color: "white",
                },
              },
            };
          },
        }}
      />
    </LocalizationProvider>
  );
}
