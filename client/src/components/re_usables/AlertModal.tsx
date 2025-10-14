import type React from "react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../ui/alert-dialogue"
import { Button } from "../ui/Button"

interface AlertDialogBoxProps {
  triggerLabel: React.ReactElement
  title: string
  description: string|React.ReactElement
  cancelText?: string
  actionText?: string
  onAction?: () => void
  onCancel?: () => void
  triggerVariant?: "default" | "outline" | "destructive"
  modalWidth?:string
   disabled?: boolean;
}

export function AlertDialogBox({
  triggerLabel,
  title,
  description,
  cancelText = "Cancel",
  actionText = "Continue",
  disabled,
  onAction,
  onCancel,
  triggerVariant = "outline",
  modalWidth="w-82"
}: AlertDialogBoxProps) {
  console.log("disableddisabled",disabled)
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button   disabled={disabled} variant={triggerVariant}>{triggerLabel}</Button>
      </AlertDialogTrigger>
      <AlertDialogContent className={`bg-black text-white flex flex-col  items-center ${modalWidth}`}>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-center">{title}</AlertDialogTitle>
          <AlertDialogDescription className="text-gray-300 text-xs">{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="rounded-md text-red-700" onClick={onCancel}>{cancelText}</AlertDialogCancel>
          <AlertDialogAction className="rounded-md text-green-700"    onClick={onAction}>{actionText}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
