// Advanced proxy configuration example
export const proxyConfig = {
  server: {
    proxy: {
      // API routes
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        secure: false,
        configure: (proxy, options) => {
          proxy.on('error', (err, req, res) => {
            console.log('Proxy error', err);
          });
          proxy.on('proxyReq', (proxyReq, req, res) => {
            console.log('Proxying:', req.method, req.url);
          });
        }
      },
      
      // WebSocket proxy (if needed)
      '/ws': {
        target: 'ws://localhost:8000',
        ws: true,
        changeOrigin: true
      },
      
      // Static files proxy
      '/static': {
        target: 'http://localhost:8000',
        changeOrigin: true
      }
    }
  }
}
