import { inject, injectable } from "tsyringe";
import { ExpertService } from "../../services/implementation/expert.service";


@injectable()
export class ExpertController{
    constructor(
        @inject("ExpertService") private expertService:ExpertService
    ){}


}