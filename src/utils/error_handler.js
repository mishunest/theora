import { showToolips } from "../store/notes.helper.js";

export const safeRun = async (
  asyncFun,
  customMessage = "Something went wrong!",
  toolips = true,
) => {
  try {
    const data = await asyncFun();
    return [data, null];
  } catch (e) {
    console.error(e);
    if (toolips) showToolips(e.message || customMessage, "alert");

    return [null, e]; // error
  }
};
