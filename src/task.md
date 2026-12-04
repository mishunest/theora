<!-- This file is only for development purpose and helps me track for features and future updates. -->
<!-- Add features here that you want in Vnotes. -->

## Future Updates

### Vision for Version v.0.2.0

- Optimize for performance.
- Keyboard Shortcuts for MacOS
- Add PDF Viewer
- Add Drawing support
- add PDF Export option
- add Import option dialog
- enhance Keyboard Shortcuts
- Add Keyboard Settings rearrange
- Make Build for Android
- add a indicator add toolbar
- Add Attachments
- Enhance Share Option on Mobiles
- Allow Custom Themes
- Add Folders
- Create Desktop Binary
- Implement SQLite In desktop Binary
- add Toolips delay
- Add better English Words
- Make Toolips, Dialog, and askInput Promised based
- Make File Picker Working in Mobiles

<!-- Add your Questions here. -->
<!-- @media (hover: hover) and (pointer: fine) { -->

The cleanest and safest way to expose your app version in Vite is by injecting process.env.npm_package_version via the define option in vite.config.js (or .ts). [1] (https://aboutthe.app/en/guides/display-app-version)
Package managers (npm, pnpm, Yarn) automatically populate npm_package_version whenever you run scripts like npm run dev or npm run build. Using define replaces the placeholder with a static string at build time, meaning none of your other package.json details are exposed in the final bundle. [1] (https://aboutthe.app/en/guides/display-app-version)

1. Configure Vite

Add the define property to your vite.config.ts (or vite.config.js) file: [1] (https://aboutthe.app/en/guides/display-app-version)
typescript
import { defineConfig } from 'vite';

export default defineConfig({
  define: {
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
  },
});
Use code with caution.
(Note: JSON.stringify is required so Vite injects it as a string literal rather than a bare token).

2. Add TypeScript Support (Optional)

If you use TypeScript, declare the global variable in src/vite-env.d.ts so your editor recognizes it: [1] (https://aboutthe.app/en/guides/display-app-version)
typescript
/// <reference types="vite/client" />

declare const __APP_VERSION__: string;
Use code with caution.

3. Use It in Your App

You can now reference __APP_VERSION__ anywhere in your components or logic without importing anything: [1] (https://aboutthe.app/en/guides/display-app-version)
tsx
export function Footer() {
  return <footer>App Version: {__APP_VERSION__}</footer>;
}
Use code with caution.

Alternative Approaches

• Direct Import: You can write import { version } from '../package.json' directly in a component. However, this is generally discouraged for production apps because bundlers may accidentally include other sensitive metadata or dependency lists from package.json in your client bundle. [1] (https://medium.com/hceverything/how-to-show-your-app-version-from-package-json-in-your-vue-application-11e882b97d8c), [2] (https://medium.com/360learntocode/vuejs-how-to-get-the-app-version-from-package-json-fcaeaa92bd70), [3] (https://aboutthe.app/en/guides/display-app-version)
• Community Plugin: If you prefer accessing it through import.meta.env.PACKAGE_VERSION, you can install vite-plugin-package-version. [1] (https://www.npmjs.com/package/vite-plugin-package-version)
• Custom npm Script: As noted by developers on Stack Overflow, you can also pass $npm_package_version into a VITE_APP_VERSION environment variable directly inside your package.json scripts if you launch Vite in a custom CI/CD environment. [1] (https://stackoverflow.com/questions/67194082/how-can-i-display-the-current-app-version-from-package-json-to-the-user-using-vi)
Are you running Vite in a monorepo or using a custom deployment pipeline (like Docker without npm scripts) where npm_package_version might not be set automatically? If so, let me know and I can show you how to read the file directly using Node's fs module.

