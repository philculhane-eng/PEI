const galleryScript = document.createElement("script");
galleryScript.src = new URL("../../assets/app.js?v=d18582aece0f", document.currentScript.src).href;
document.head.appendChild(galleryScript);
