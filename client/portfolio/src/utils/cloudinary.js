// Insert Cloudinary delivery transforms (auto format/quality + width cap)
// into res.cloudinary.com upload URLs. Non-Cloudinary URLs pass through.
export function cld(url, width = 900) {
  if (!url || typeof url !== "string") return url;
  const marker = "/image/upload/";
  const i = url.indexOf(marker);
  if (!url.includes("res.cloudinary.com") || i === -1) return url;
  const rest = url.slice(i + marker.length);
  // Already transformed (first segment contains a transform key) -> leave as is
  if (/^(f_|q_|w_|h_|c_)/.test(rest)) return url;
  return `${url.slice(0, i + marker.length)}f_auto,q_auto,w_${width}/${rest}`;
}

// Portrait-card crop: ask Cloudinary to fill the card's 4:5.1 ratio around
// the detected subject/face instead of returning the full tall photo, which
// CSS `object-fit: cover` would crop to the sky above the person's head.
// Non-Cloudinary or already-transformed URLs pass through unchanged; the
// portrait CSS focal point handles those as a fallback.
export function cldPortrait(url, width = 800) {
  if (!url || typeof url !== "string") return url;
  const marker = "/image/upload/";
  const i = url.indexOf(marker);
  if (!url.includes("res.cloudinary.com") || i === -1) return url;
  const rest = url.slice(i + marker.length);
  if (/^(f_|q_|w_|h_|c_)/.test(rest)) return url;
  const height = Math.round((width * 5.1) / 4);
  return `${url.slice(0, i + marker.length)}f_auto,q_auto,w_${width},h_${height},c_fill,g_auto/${rest}`;
}
