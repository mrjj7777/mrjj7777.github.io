self.__BUILD_MANIFEST = {
  "__rewrites": {
    "afterFiles": [
      {
        "source": "/sites/mairdor",
        "destination": "/sites/mairdor/index.html"
      },
      {
        "source": "/sites/mairdor/:page",
        "destination": "/sites/mairdor/:page.html"
      },
      {
        "source": "/sites/mairdor/collections/:slug",
        "destination": "/sites/mairdor/collections/:slug.html"
      }
    ],
    "beforeFiles": [],
    "fallback": []
  },
  "sortedPages": [
    "/_app",
    "/_error"
  ]
};self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()