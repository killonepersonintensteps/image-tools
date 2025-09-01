const axios = require("axios")
const cheerio = require("cheerio")
const { URL } = require("url")
const path = require("path")
const fs = require("fs").promises
const JSZip = require("jszip")

const SUPPORTED_FORMATS = [
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
  ".webp",
  ".bmp",
  ".svg",
]

async function checkRobotsTxt(baseUrl) {
  try {
    const robotsUrl = new URL("/robots.txt", baseUrl).href
    const response = await axios.get(robotsUrl, { timeout: 5000 })
    const robotsContent = response.data.toLowerCase()

    if (robotsContent.includes("disallow: /")) {
      console.warn("警告: 目标网站可能禁止爬虫访问")
    }

    return true
  } catch (error) {
    console.warn("无法获取robots.txt:", error.message)
    return true
  }
}

function isValidImageUrl(url, baseUrl) {
  try {
    const imageUrl = new URL(url, baseUrl)
    const extension = path.extname(imageUrl.pathname).toLowerCase()

    if (!SUPPORTED_FORMATS.includes(extension)) {
      return false
    }

    if (!["http:", "https:"].includes(imageUrl.protocol)) {
      return false
    }

    return true
  } catch (error) {
    return false
  }
}

async function extractImagesFromUrl(url) {
  try {
    const baseUrl = new URL(url)

    await checkRobotsTxt(baseUrl.href)

    const response = await axios.get(url, {
      timeout: 10000,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
      },
    })

    const html = response.data
    const $ = cheerio.load(html)

    const images = []
    const seenUrls = new Set()

    $("img").each((index, element) => {
      const src = $(element).attr("src")
      const dataSrc = $(element).attr("data-src")
      const dataOriginal = $(element).attr("data-original")

      const imageUrls = [src, dataSrc, dataOriginal].filter(Boolean)

      imageUrls.forEach((imageUrl) => {
        if (
          isValidImageUrl(imageUrl, baseUrl.href) &&
          !seenUrls.has(imageUrl)
        ) {
          const absoluteUrl = new URL(imageUrl, baseUrl.href).href
          seenUrls.add(absoluteUrl)

          images.push({
            url: absoluteUrl,
            alt: $(element).attr("alt") || "",
            width: $(element).attr("width") || "",
            height: $(element).attr("height") || "",
            title: $(element).attr("title") || "",
          })
        }
      })
    })

    return {
      url: url,
      title: $("title").text() || "未知页面",
      images: images,
      totalCount: images.length,
      extractedAt: new Date().toISOString(),
    }
  } catch (error) {
    throw new Error(`提取图片失败: ${error.message}`)
  }
}

async function downloadImagesAsZip(imageUrls, sourceUrl) {
  try {
    const zip = new JSZip()
    const downloadsDir = "./downloads"

    try {
      await fs.access(downloadsDir)
    } catch {
      await fs.mkdir(downloadsDir, { recursive: true })
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-")
    const filename = `images_${timestamp}.zip`
    const filepath = path.join(downloadsDir, filename)

    let successCount = 0
    let errorCount = 0

    const downloadPromises = imageUrls.map(async (imageInfo, index) => {
      try {
        const response = await axios.get(imageInfo.url, {
          timeout: 10000,
          responseType: "arraybuffer",
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
          },
        })

        const extension =
          path.extname(new URL(imageInfo.url).pathname) || ".jpg"
        const imageName = `image_${index + 1}${extension}`

        zip.file(imageName, response.data)
        successCount++

        return { success: true, name: imageName }
      } catch (error) {
        errorCount++
        console.error(`下载图片失败 ${imageInfo.url}:`, error.message)
        return {
          success: false,
          name: `image_${index + 1}`,
          error: error.message,
        }
      }
    })

    await Promise.all(downloadPromises)

    const zipBuffer = await zip.generateAsync({ type: "nodebuffer" })
    await fs.writeFile(filepath, zipBuffer)

    return {
      filename: filename,
      filepath: filepath,
      downloadUrl: `/api/images/download/${filename}`,
      totalImages: imageUrls.length,
      successCount: successCount,
      errorCount: errorCount,
      createdAt: new Date().toISOString(),
    }
  } catch (error) {
    throw new Error(`打包下载失败: ${error.message}`)
  }
}

module.exports = {
  extractImagesFromUrl,
  downloadImagesAsZip,
}
