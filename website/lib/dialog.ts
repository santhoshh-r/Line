let supportsDisplayTransition: boolean | undefined;

function supportsTopLayerExit(): boolean {
  if (!window.CSS?.supports?.("overlay", "auto")) return false;
  if (supportsDisplayTransition === undefined) {
    if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
      supportsDisplayTransition = false;
    } else {
      const probe = document.createElement("div");
      probe.style.cssText =
        "transition: display 1s allow-discrete !important; display: block;";
      document.body.appendChild(probe);
      void getComputedStyle(probe).display;
      probe.style.display = "none";
      supportsDisplayTransition = getComputedStyle(probe).display === "block";
      probe.remove();
    }
  }
  return supportsDisplayTransition;
}

export async function closeDialogSmoothly(dialog: HTMLDialogElement | null) {
  if (!dialog || !dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 400)),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }
  dialog.close();
}
