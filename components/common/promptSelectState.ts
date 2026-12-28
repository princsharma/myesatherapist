export function promptSelectState() {
  // alert() freezes the page, so let the tap paint first (INP).
  requestAnimationFrame(() => {
    window.setTimeout(() => window.alert("Please select your state first."), 0);
  });
}
