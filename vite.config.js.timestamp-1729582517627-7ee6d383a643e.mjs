var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined")
    return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// postcss.config.cjs
var require_postcss_config = __commonJS({
  "postcss.config.cjs"(exports, module) {
    module.exports = ({ env }) => ({
      plugins: [
        __require("file:///home/tt-tester-01/Shivam_frontend/tt_projects/Cengage_Sams/cengage_sams/node_modules/tailwindcss/lib/index.js")({
          config: "./src/css/tailwind.config.js"
        }),
        __require("file:///home/tt-tester-01/Shivam_frontend/tt_projects/Cengage_Sams/cengage_sams/node_modules/autoprefixer/lib/autoprefixer.js")()
      ]
    });
  }
});

// vite.config.js
var import_postcss_config = __toESM(require_postcss_config(), 1);
import { defineConfig } from "file:///home/tt-tester-01/Shivam_frontend/tt_projects/Cengage_Sams/cengage_sams/node_modules/vite/dist/node/index.js";
import react from "file:///home/tt-tester-01/Shivam_frontend/tt_projects/Cengage_Sams/cengage_sams/node_modules/@vitejs/plugin-react/dist/index.mjs";
var vite_config_default = defineConfig({
  define: {
    "process.env": process.env
  },
  css: {
    postcss: import_postcss_config.default
  },
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: /^~.+/,
        replacement: (val) => {
          return val.replace(/^~/, "");
        }
      }
    ]
  },
  build: {
    commonjsOptions: {
      transformMixedEsModules: true
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsicG9zdGNzcy5jb25maWcuY2pzIiwgInZpdGUuY29uZmlnLmpzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiL2hvbWUvdHQtdGVzdGVyLTAxL1NoaXZhbV9mcm9udGVuZC90dF9wcm9qZWN0cy9DZW5nYWdlX1NhbXMvY2VuZ2FnZV9zYW1zXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvaG9tZS90dC10ZXN0ZXItMDEvU2hpdmFtX2Zyb250ZW5kL3R0X3Byb2plY3RzL0NlbmdhZ2VfU2Ftcy9jZW5nYWdlX3NhbXMvcG9zdGNzcy5jb25maWcuY2pzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9ob21lL3R0LXRlc3Rlci0wMS9TaGl2YW1fZnJvbnRlbmQvdHRfcHJvamVjdHMvQ2VuZ2FnZV9TYW1zL2NlbmdhZ2Vfc2Ftcy9wb3N0Y3NzLmNvbmZpZy5janNcIjttb2R1bGUuZXhwb3J0cyA9ICh7IGVudiB9KSA9PiAoe1xuICBwbHVnaW5zOiBbXG4gICAgcmVxdWlyZShcInRhaWx3aW5kY3NzXCIpKHtcbiAgICAgIGNvbmZpZzogXCIuL3NyYy9jc3MvdGFpbHdpbmQuY29uZmlnLmpzXCIsXG4gICAgfSksXG4gICAgcmVxdWlyZShcImF1dG9wcmVmaXhlclwiKSgpLFxuICBdLFxuXG59KTtcbiIsICJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiL2hvbWUvdHQtdGVzdGVyLTAxL1NoaXZhbV9mcm9udGVuZC90dF9wcm9qZWN0cy9DZW5nYWdlX1NhbXMvY2VuZ2FnZV9zYW1zXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvaG9tZS90dC10ZXN0ZXItMDEvU2hpdmFtX2Zyb250ZW5kL3R0X3Byb2plY3RzL0NlbmdhZ2VfU2Ftcy9jZW5nYWdlX3NhbXMvdml0ZS5jb25maWcuanNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL2hvbWUvdHQtdGVzdGVyLTAxL1NoaXZhbV9mcm9udGVuZC90dF9wcm9qZWN0cy9DZW5nYWdlX1NhbXMvY2VuZ2FnZV9zYW1zL3ZpdGUuY29uZmlnLmpzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSAndml0ZSdcbmltcG9ydCBwb3N0Y3NzIGZyb20gJy4vcG9zdGNzcy5jb25maWcuY2pzJ1xuaW1wb3J0IHJlYWN0IGZyb20gJ0B2aXRlanMvcGx1Z2luLXJlYWN0J1xuXG4vLyBodHRwczovL3ZpdGVqcy5kZXYvY29uZmlnL1xuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKHtcbiAgZGVmaW5lOiB7XG4gICAgJ3Byb2Nlc3MuZW52JzogcHJvY2Vzcy5lbnZcbiAgfSxcbiAgY3NzOiB7XG4gICAgcG9zdGNzcyxcbiAgfSxcbiAgcGx1Z2luczogW3JlYWN0KCldLFxuICByZXNvbHZlOiB7XG4gICAgYWxpYXM6IFtcbiAgICAgIHtcbiAgICAgICAgZmluZDogL15+LisvLFxuICAgICAgICByZXBsYWNlbWVudDogKHZhbCkgPT4ge1xuICAgICAgICAgIHJldHVybiB2YWwucmVwbGFjZSgvXn4vLCBcIlwiKTtcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAgYnVpbGQ6IHtcbiAgICBjb21tb25qc09wdGlvbnM6IHtcbiAgICAgIHRyYW5zZm9ybU1peGVkRXNNb2R1bGVzOiB0cnVlLFxuICAgIH1cbiAgfSBcbn0pXG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFrWixXQUFPLFVBQVUsQ0FBQyxFQUFFLElBQUksT0FBTztBQUFBLE1BQy9hLFNBQVM7QUFBQSxRQUNQLFVBQVEsdUhBQWEsRUFBRTtBQUFBLFVBQ3JCLFFBQVE7QUFBQSxRQUNWLENBQUM7QUFBQSxRQUNELFVBQVEsK0hBQWMsRUFBRTtBQUFBLE1BQzFCO0FBQUEsSUFFRjtBQUFBO0FBQUE7OztBQ1BBLDRCQUFvQjtBQURzWCxTQUFTLG9CQUFvQjtBQUV2YSxPQUFPLFdBQVc7QUFHbEIsSUFBTyxzQkFBUSxhQUFhO0FBQUEsRUFDMUIsUUFBUTtBQUFBLElBQ04sZUFBZSxRQUFRO0FBQUEsRUFDekI7QUFBQSxFQUNBLEtBQUs7QUFBQSxJQUNILCtCQUFBQTtBQUFBLEVBQ0Y7QUFBQSxFQUNBLFNBQVMsQ0FBQyxNQUFNLENBQUM7QUFBQSxFQUNqQixTQUFTO0FBQUEsSUFDUCxPQUFPO0FBQUEsTUFDTDtBQUFBLFFBQ0UsTUFBTTtBQUFBLFFBQ04sYUFBYSxDQUFDLFFBQVE7QUFDcEIsaUJBQU8sSUFBSSxRQUFRLE1BQU0sRUFBRTtBQUFBLFFBQzdCO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBQUEsRUFDQSxPQUFPO0FBQUEsSUFDTCxpQkFBaUI7QUFBQSxNQUNmLHlCQUF5QjtBQUFBLElBQzNCO0FBQUEsRUFDRjtBQUNGLENBQUM7IiwKICAibmFtZXMiOiBbInBvc3Rjc3MiXQp9Cg==
