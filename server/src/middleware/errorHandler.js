// 全局错误处理中间件
function errorHandler(err, req, res, next) {
  console.error('错误:', err);
  
  // 默认错误状态码
  const statusCode = err.statusCode || 500;
  
  // 默认错误消息
  const message = err.message || '服务器内部错误';
  
  // 开发环境返回详细错误信息
  const error = process.env.NODE_ENV === 'development' ? {
    message: message,
    stack: err.stack,
    statusCode: statusCode
  } : {
    message: message,
    statusCode: statusCode
  };
  
  res.status(statusCode).json({
    error: '请求处理失败',
    details: error
  });
}

module.exports = errorHandler;
