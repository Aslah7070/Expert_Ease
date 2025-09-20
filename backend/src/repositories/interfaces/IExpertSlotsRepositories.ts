import {  IExpertSlots } from "../../interfaces/expert.interface"

export interface IExpertSlotsRepository {
    updateSlotsForDate(expertId: string, date: string, slots: any[]): Promise<IExpertSlots>


}