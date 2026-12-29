/**
 * Safe Three.js Object3D disposal helpers.
 * Disposes only owned geometries, materials, and textures while preserving:
 * - Any resource marked with `userData.shared === true` (e.g. cached clothing/face textures)
 * - `THREE.Sprite` geometry (Three.js shares a single internal quad BufferGeometry across all sprites)
 */

function disposeMaterial(mat, seenMats, seenTexs) {
  if (!mat || seenMats.has(mat)) return;
  seenMats.add(mat);
  if (mat.userData?.shared) return;

  for (const val of Object.values(mat)) {
    if (val && typeof val === "object" && val.isTexture && !seenTexs.has(val)) {
      seenTexs.add(val);
      if (!val.userData?.shared) {
        val.dispose();
      }
    }
  }
  mat.dispose();
}

export function disposeObject3D(
  root,
  seen = { geoms: new Set(), mats: new Set(), texs: new Set() }
) {
  if (!root) return;
  const { geoms: seenGeoms, mats: seenMats, texs: seenTexs } = seen;

  root.traverse((obj) => {
    // Never dispose THREE.Sprite's internal shared quad geometry
    if (!obj.isSprite && obj.geometry && !seenGeoms.has(obj.geometry)) {
      seenGeoms.add(obj.geometry);
      if (!obj.geometry.userData?.shared) {
        obj.geometry.dispose();
      }
    }

    if (obj.material) {
      if (Array.isArray(obj.material)) {
        for (const m of obj.material) {
          disposeMaterial(m, seenMats, seenTexs);
        }
      } else {
        disposeMaterial(obj.material, seenMats, seenTexs);
      }
    }
  });
}

export function disposeChildren(parent) {
  if (!parent) return;
  const seen = { geoms: new Set(), mats: new Set(), texs: new Set() };
  while (parent.children.length > 0) {
    const child = parent.children[parent.children.length - 1];
    parent.remove(child);
    disposeObject3D(child, seen);
  }
}
