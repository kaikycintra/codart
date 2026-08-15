Codart is a platform for making and sharing visual art through code.
Its initial goal is to support p5.js, GLSL, PureData and OpenGL/C++.

# Rendering
- p5.js and GLSL code is rendered natively on the browser.
- PureData is rendered with [webpd](https://github.com/sebpiq/webpd).
- OpenGL/C++ code should be adapted to our standard which is then rendered on an isolated docker environment using [emscripten](https://github.com/emscripten-core/emscripten).

# Sharing
Art is shared through user profiles and exhibitions (of a single user or group).