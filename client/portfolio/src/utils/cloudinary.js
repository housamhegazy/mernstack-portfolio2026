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
