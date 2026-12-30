export const API_BASE_URL = "https://projectsss-ic0p.onrender.com"
// Uploaded product/category images may be a bare filename (served from the
// backend's local /uploads folder) or a full URL (e.g. Vercel Blob), depending
// on which storage the upload went through.
export const getImageUrl = (file) => {
  if (!file) return ""
  if (/^https?:\/\//i.test(file)) return file
  return `${API_BASE_URL}/uploads/${file}`
}
