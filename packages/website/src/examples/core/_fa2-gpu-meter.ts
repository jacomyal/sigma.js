import type { FA2GPUCompatibleSigma, ForceAtlas2GPULayout } from "@sigma/layout-fa2-gpu";

const UPDATE_INTERVAL = 500;

export function mountFPSMeter(renderer: FA2GPUCompatibleSigma, layout: ForceAtlas2GPULayout): void {
  const meter = document.createElement("div");
  meter.style.cssText = [
    "position: absolute",
    "top: 8px",
    "left: 8px",
    "padding: 4px 8px",
    "background: rgba(0, 0, 0, 0.65)",
    "color: #fff",
    "white-space: pre",
    "pointer-events: none",
  ].join(";");
  renderer.getContainer().appendChild(meter);

  let frames = 0;
  let renderTime = 0;
  let renderStart = 0;
  let periodStart = performance.now();
  let periodIterations = layout.getTotalIterations();

  // The layout hooks into render, so its CPU work is included:
  renderer.on("beforeRender", () => {
    renderStart = performance.now();
  });
  renderer.on("afterRender", () => {
    frames++;
    renderTime += performance.now() - renderStart;
  });

  const update = () => {
    const now = performance.now();
    const seconds = (now - periodStart) / 1000;
    const iterations = layout.getTotalIterations();
    meter.textContent = [
      `${(frames / seconds).toFixed(1)} fps`,
      `${frames ? (renderTime / frames).toFixed(1) : "-"} ms CPU / render`,
      `${Math.round((iterations - periodIterations) / seconds)} iterations/s`,
    ].join("\n");

    frames = 0;
    renderTime = 0;
    periodStart = now;
    periodIterations = iterations;
  };
  meter.textContent = "Measuring...";
  const interval = setInterval(update, UPDATE_INTERVAL);

  renderer.on("kill", () => {
    clearInterval(interval);
    meter.remove();
  });
}
