const galleryScript = document.createElement("script");
galleryScript.src = new URL("../../assets/app.js?v=88b25746d4b8", document.currentScript.src).href;
document.head.appendChild(galleryScript);
