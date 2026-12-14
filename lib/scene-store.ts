/**
 * Estado compartido entre la UI y la escena 3D, sin re-renders:
 * la escena lo lee en cada fotograma (useFrame) y la UI lo escribe al interactuar.
 */
export const sceneState = {
  /** Servicio activo en el índice (0, 1, 2): acelera los anillos del astrolabio. */
  mode: 0,
  /** Pulso breve al cambiar de plan o de servicio (0 → 1 → decae). */
  pulse: 0,
};

export function setSceneMode(mode: number) {
  if (sceneState.mode !== mode) sceneState.pulse = 1;
  sceneState.mode = mode;
}

export function pulseScene() {
  sceneState.pulse = 1;
}
