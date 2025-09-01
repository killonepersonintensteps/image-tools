const express = require('express');
const router = express.Router();
const { extractImagesFromUrl, downloadImagesAsZip } = require('../utils/imageExtractor');
const { validateUrl } = require('../utils/validators');

// 提取图片链接
router.post('/extract', async (req, res) => {
  try {
    const { url } = req.body;
    
    // 验证URL
    if (!url || !validateUrl(url)) {
      return res.status(400).json({
        error: '请提供有效的URL',
        message: 'URL格式不正确或为空'
      });
    }

    console.log(`开始提取图片: ${url}`);
    
    // 提取图片
    const result = await extractImagesFromUrl(url);
    
    res.json({
      success: true,
      data: result,
      message: `成功提取到 ${result.images.length} 张图片`
    });
    
  } catch (error) {
    console.error('提取图片时出错:', error);
    res.status(500).json({
      error: '提取图片失败',
      message: error.message || '服务器内部错误'
    });
  }
});

// 批量下载图片
router.post('/download', async (req, res) => {
  try {
    const { images, url } = req.body;
    
    if (!images || !Array.isArray(images) || images.length === 0) {
      return res.status(400).json({
        error: '请选择要下载的图片',
        message: '图片列表不能为空'
      });
    }

    if (!url || !validateUrl(url)) {
      return res.status(400).json({
        error: '请提供有效的URL',
        message: 'URL格式不正确或为空'
      });
    }

    console.log(`开始下载 ${images.length} 张图片`);
    
    // 下载并打包图片
    const downloadResult = await downloadImagesAsZip(images, url);
    
    res.json({
      success: true,
      data: downloadResult,
      message: '图片打包完成，可以下载了'
    });
    
  } catch (error) {
    console.error('下载图片时出错:', error);
    res.status(500).json({
      error: '下载图片失败',
      message: error.message || '服务器内部错误'
    });
  }
});

// 获取下载文件
router.get('/download/:filename', (req, res) => {
  try {
    const { filename } = req.params;
    const filePath = `./downloads/${filename}`;
    
    res.download(filePath, filename, (err) => {
      if (err) {
        console.error('下载文件时出错:', err);
        res.status(404).json({
          error: '文件不存在',
          message: '请求的文件不存在或已被删除'
        });
      }
    });
  } catch (error) {
    console.error('获取下载文件时出错:', error);
    res.status(500).json({
      error: '获取文件失败',
      message: '服务器内部错误'
    });
  }
});

module.exports = router;
