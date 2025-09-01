const { URL } = require("url")

function validateUrl(url) {
  try {
    const parsedUrl = new URL(url)
    return ["http:", "https:"].includes(parsedUrl.protocol)
  } catch (error) {
    return false
  }
}

function validateImageUrls(imageUrls) {
  if (!Array.isArray(imageUrls)) {
    return false
  }

  return imageUrls.every((imageUrl) => {
    if (typeof imageUrl === "string") {
      return validateUrl(imageUrl)
    } else if (typeof imageUrl === "object" && imageUrl.url) {
      return validateUrl(imageUrl.url)
    }
    return false
  })
}

function sanitizeUrl(url) {
  try {
    const parsedUrl = new URL(url)
    return parsedUrl.href
  } catch (error) {
    return null
  }
}

module.exports = {
  validateUrl,
  validateImageUrls,
  sanitizeUrl,
}
