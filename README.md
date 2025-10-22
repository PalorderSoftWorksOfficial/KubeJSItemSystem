# KubeJSItemSys

**KubeJSItemSys** is a lightweight library for **KubeJS** that streamlines item and block creation, event handling, and chat logging in Minecraft modpacks. It is designed to make KubeJS scripting faster and more organized.

---

## Features

- Create custom items and blocks with a single function call.
- Link events to items or blocks (e.g., right-click, step-on, block interactions).
- Advanced event handling with support for multiple triggers.
- Easy chat logging with color codes.
- Works seamlessly with KubeJS scripts.

---

## Installation

1. Place the `KubeJSItemSys.js` file in your KubeJS scripts folder (usually `kubejs/server_scripts/` or `kubejs/common_scripts/`).
2. In your script, import the library:
```js
// If using Node.js environment for testing
const KubeJSItemSys = require('./KubeJSItemSys.js');
