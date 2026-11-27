const modelCallbacks: (() => void)[] = [];

export const pushModelCallback = (fn: () => void) => {
  modelCallbacks.push(fn);
}

export const runModelCallbacks = () => {
  modelCallbacks.forEach((fn) => fn());
}