const galleryScript = document.createElement("script");
galleryScript.src = new URL("../../assets/app.js?v=a976dc1d1dfc", document.currentScript.src).href;
document.head.appendChild(galleryScript);
