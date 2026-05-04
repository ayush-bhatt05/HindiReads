function getImgUrl (name) {
    if (!name || name === "generated") {
        return "";
    }

    // If it's already a full URL (external URL), return it directly
    if (name && (name.startsWith('http://') || name.startsWith('https://'))) {
        return name;
    }
    
    // Try to get the local asset URL
    try {
        return new URL(`../assets/books/${name}`, import.meta.url).href;
    } catch (e) {
        // If local file not found, return a placeholder or empty string
        console.warn(`Image not found: ${name}`);
        return '';
    }
}

export {getImgUrl}
