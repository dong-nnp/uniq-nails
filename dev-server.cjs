const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
};

http
  .createServer((req, res) => {
    const pathname = decodeURIComponent(req.url.split("?")[0]).replace(/\/$/, "");
    const urlPath = path.extname(pathname) ? pathname : (pathname || "/index") + ".html";
    const filePath = path.resolve(root, `.${urlPath}`);

    if (!filePath.startsWith(root + path.sep)) {
      res.writeHead(403);
      return res.end("Forbidden");
    }

    fs.readFile(filePath, (error, content) => {
      if (error) {
        res.writeHead(error.code === "ENOENT" ? 404 : 500, {
          "Content-Type": "text/plain; charset=utf-8",
        });
        return res.end(
          error.code === "ENOENT" ? "Không tìm thấy trang." : "Lỗi máy chủ.",
        );
      }
      const type =
        mimeTypes[path.extname(filePath).toLowerCase()] ||
        "application/octet-stream";
      res.writeHead(200, { "Content-Type": type });
      res.end(content);
    });
  })
  .listen(5173, () => console.log("Blog đang chạy tại http://localhost:5173"));
