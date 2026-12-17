# 手机预览维护

入口保持为 `/babycare-app-prototype/onboarding/`。源页面在 `tools/entry.html` 和 `tools/main.html`，交互与样式继续编辑项目中的 JS 和 CSS。构建会覆盖根目录与 onboarding 目录中的两个 index.html。

1. 安装项目依赖，使用 Node 20 或更新版本和 package.json 中的 esbuild。
2. 更换图片时先将原图纳入 Git，再在装有 Pillow 和 WebP 支持的 Python 3 环境运行 `python3 tools/pack-images.py`。只修改逻辑或样式时跳过这步。
3. 在项目根目录运行 `npm run mobile`，然后执行 `python3 tools/build-preload.py --check`。用 HTTP 服务打开 onboarding/，验证登录、设备绑定、设备详情、场景、AI 和我的。
4. 同一提交包含源码、图片映射、预览图、assets/fast、release 和两个 HTML。发布后先保留上一版哈希资源，避免正在打开的旧页面失效。

`route-preload.js` 只为相邻流程准备主图。新增页面时按实际路径加入少量资源。独立性能版的开屏清单由 tools/startup-media.cjs 根据优先素材和发布文件中的大图生成。开屏支持跳过，实际页面通过 sw.js 复用按文件内容校验版本的缓存。HTML 使用普通浏览器缓存。浏览器禁用 Service Worker 时仍能正常打开。
