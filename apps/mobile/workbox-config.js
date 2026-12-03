// Pravi dist/sw.js nakon `expo export`: keširanje svih fajlova aplikacije za rad bez interneta.
module.exports = {
  globDirectory: 'dist/',
  globPatterns: ['**/*.{html,js,css,png,svg,ico,json,ttf,woff2}'],
  swDest: 'dist/sw.js',
  navigateFallback: '/index.html',
  maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
  clientsClaim: true,
  skipWaiting: true,
  runtimeCaching: [
    {
      // API pozivi: prvo mreža, a bez interneta zadnji sačuvani odgovor.
      urlPattern: ({ url }) => url.pathname.startsWith('/api/'),
      handler: 'NetworkFirst',
      options: { cacheName: 'api', networkTimeoutSeconds: 5 },
    },
  ],
};
