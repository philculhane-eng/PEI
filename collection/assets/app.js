const galleryScript = document.createElement("script");
galleryScript.src = new URL("../../assets/app.js?v=dc94bf070568", document.currentScript.src).href;
document.head.appendChild(galleryScript);
