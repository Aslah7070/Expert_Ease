import { handleApiError } from "../../lib/utils/errorHandling";
// import { ExpertService } from "../../services/expert/expert.service";
import type { IExpertSignUp } from "../../types/types";

export class ExpertController {
  static async expertAccount(
    values: IExpertSignUp,
    profileFile?: File | null,
    bannerFile?: File | null
  ) {
    const formData = new FormData();
Object.keys(values).forEach((key) => {
  const typedKey = key as keyof IExpertSignUp;
  const value = values[typedKey];

  if (Array.isArray(value)) {
    formData.append(typedKey, JSON.stringify(value));
  } else {
    formData.append(typedKey, value);
  }
});

    if(profileFile){
        formData.append("profileImage",profileFile)
    }
    if(bannerFile){
        formData.append("bannerImage",bannerFile)
    }

    try {
    //   const response = await ExpertService.registerAccount(formData );
    } catch (error) {
      handleApiError(error);
      console.log(error);
    }
  }
}
