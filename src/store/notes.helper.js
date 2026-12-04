import { toolipsData, dialogData, inputBoxData } from "./notes.store.js";

// helper functions for signals.
export const showToolips = (message, type = "info") => {
  if (message.trim().length === 0) return;

  toolipsData.value = { type, message };

  setTimeout(() => {
    toolipsData.value = { type: "", message: "" };
  }, 3000);
};

export let dialogValue = null;
export const showDialog = (title, desc, close) => {
  dialogData.value = { isOpen: true, title, desc };

  return new Promise((resolve) => {
    if (!dialogValue) dialogValue = resolve;
  });
};

export let inputResult = null;
export const askInput = (title, fields) => {
  inputBoxData.value = { isOpen: true, title, fields };

  return new Promise((resolve) => {
    if (!inputResult) inputResult = resolve;
  });
};
