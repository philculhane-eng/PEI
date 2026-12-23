const galleryScript = document.createElement("script");
galleryScript.src = new URL("../../assets/app.js?v=7d302fa70c89", document.currentScript.src).href;
document.head.appendChild(galleryScript);
