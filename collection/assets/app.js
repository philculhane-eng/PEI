const galleryScript = document.createElement("script");
galleryScript.src = new URL("../../assets/app.js?v=f6505a9f9fa7", document.currentScript.src).href;
document.head.appendChild(galleryScript);
