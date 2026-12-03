const shortcutsFuns = new Map();

export const registerShortcut = (name, callback) => {
  if (callback) {
    shortcutsFuns.set(name, callback);
  }

  return name;
};

export const destroy = (name) => {
  return shortcutsFuns.clear(name);
};

export const getShortcut = (name) => {
  const callback = shortcutsFuns.get(name);

  if (callback) {
    return callback;
  } else {
    return null;
  }
};
