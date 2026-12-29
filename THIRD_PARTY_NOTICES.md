# Third-party notices

The browser client bundles Three.js 0.188.0, available under the MIT license.
The full license is retained in `third_party/three-LICENSE.txt`.

- Project: <https://threejs.org/>
- Source: <https://github.com/mrdoob/three.js>

The build uses esbuild 0.28.2, available under the MIT license.
Its license is retained in `third_party/esbuild-LICENSE.txt`.

- Project and source: <https://github.com/evanw/esbuild>

The cabin, avatars, objects and UI are procedural project code. No commercial game
models, textures, soundtracks or recordings are included.

The new browser client includes the user-provided Gemini game source under
`client/cabin3d/`, with the cloud integration maintained by GPT. Its standalone
development build uses Vite 6.4.6 (MIT); Vite and its development dependencies are
installed from the nested lockfile and are not included in the deployed Python
runtime. Dependency license texts remain in installed distributions. Both browser
builds use the pinned Three.js version stated above.

Python runtime dependencies retain their notices in their installed distributions;
they are referenced by requirements files rather than bundled as source here.
