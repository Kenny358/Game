import test from "node:test";
import assert from "node:assert/strict";
import { Group, Mesh, BoxGeometry, MeshBasicMaterial, Texture, Sprite, SpriteMaterial } from "three";
import { disposeChildren, disposeObject3D } from "../cabin3d/src/render/dispose.js";

function disposed(resource) {
  const counter = { count: 0 };
  resource.addEventListener("dispose", () => counter.count++);
  return counter;
}

test("owned resources shared within a removed subtree are released once", () => {
  const parent = new Group(), geometry = new BoxGeometry(), texture = new Texture();
  const material = new MeshBasicMaterial({ map: texture });
  const counts = [geometry, material, texture].map(disposed);
  parent.add(new Mesh(geometry, material), new Mesh(geometry, material));
  disposeChildren(parent);
  disposeChildren(parent);
  assert.equal(parent.children.length, 0);
  assert.deepEqual(counts.map((c) => c.count), [1, 1, 1]);
});

test("disposing one owner preserves explicitly shared resources used by a survivor", () => {
  const geometry = new BoxGeometry(), texture = new Texture();
  const material = new MeshBasicMaterial({ map: texture });
  for (const resource of [geometry, texture, material]) resource.userData.shared = true;
  const counts = [geometry, material, texture].map(disposed);
  const removed = new Group(), survivor = new Mesh(geometry, material);
  removed.add(new Mesh(geometry, material));
  disposeObject3D(removed);
  assert.deepEqual(counts.map((c) => c.count), [0, 0, 0]);
  assert.equal(survivor.geometry, geometry);
  assert.equal(survivor.material.map, texture);
});

test("a private material releases while its cached shared texture remains available", () => {
  const texture = new Texture(); texture.userData.shared = true;
  const material = new MeshBasicMaterial({ map: texture });
  const geometry = new BoxGeometry();
  const counts = [geometry, material, texture].map(disposed);
  disposeObject3D(new Mesh(geometry, material));
  assert.deepEqual(counts.map((c) => c.count), [1, 1, 0]);
});

test("Sprite's shared quad survives removal; its private material and map release", () => {
  const texture = new Texture(), material = new SpriteMaterial({ map: texture });
  const removed = new Sprite(material), survivor = new Sprite(new SpriteMaterial());
  assert.equal(removed.geometry, survivor.geometry);
  const counts = [removed.geometry, material, texture].map(disposed);
  disposeObject3D(removed);
  assert.deepEqual(counts.map((c) => c.count), [0, 1, 1]);
});
