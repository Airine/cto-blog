import { CodeBlock } from '@/components/CodeBlock';

export default function GoogleIndexPost() {
  return (
    <>
      <h2>检查当前收录情况</h2>
      <p>用 <code>site:你的域名</code> 搜索，查看 Google 是否已收录该站点。</p>
      <img src="/images/posts/google-index/not_include.png" alt="Google 尚未收录站点时的搜索结果" width={1782} height={804} loading="lazy" />
      <img src="/images/posts/google-index/included.png" alt="Google 已收录站点时的搜索结果" width={1770} height={1018} loading="lazy" />

      <h2>提交 URL</h2>
      <p>访问 Google Search Console，添加属性并验证网站所有权。</p>
      <img src="/images/posts/google-index/gsc_add_res.png" alt="Google Search Console 的添加资源入口" width={626} height={516} loading="lazy" />
      <img src="/images/posts/google-index/choose_res.png" alt="选择网址前缀作为资源类型" width={1536} height={1228} loading="lazy" />

      <h2>验证所有权</h2>
      <p>推荐用 HTML 文件验证：下载验证文件放到网站根目录。</p>
      <img src="/images/posts/google-index/success_res.png" alt="网站所有权验证成功的提示" width={1294} height={586} loading="lazy" />

      <h2>添加 Sitemap</h2>
      <p>在 Search Console 的「站点地图」页面提交 sitemap.xml 地址。</p>
      <img src="/images/posts/google-index/sitemaps-upload.png" alt="在 Google Search Console 提交站点地图" width={1828} height={996} loading="lazy" />
      <img src="/images/posts/google-index/sitemaps-upload-success.png" alt="站点地图提交成功的提示" width={1198} height={436} loading="lazy" />

      <h2>生成 Sitemap</h2>
      <p>原文使用 XML-Sitemaps.com 生成站点地图。输入网站地址，生成后可预览并下载 XML 文件。</p>
      <img src="/images/posts/google-index/sitemaps-index.png" alt="在 XML-Sitemaps.com 输入网站地址" width={1324} height={255} loading="lazy" />
      <img src="/images/posts/google-index/sitemaps.png" alt="站点地图生成完成" width={912} height={252} loading="lazy" />
      <img src="/images/posts/google-index/sitemaps-preview.png" alt="预览站点地图中收录的网页" width={748} height={383} loading="lazy" />
      <img src="/images/posts/google-index/sitemaps-download.png" alt="下载生成的站点地图 XML 文件" width={749} height={235} loading="lazy" />
      <CodeBlock code={`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://example.com/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`} language="xml" />

      <h2>加速收录技巧</h2>
      <ul>
        <li>在社交媒体分享链接</li>
        <li>提交到搜索引擎的收录工具</li>
        <li>确保网站可访问性良好</li>
      </ul>
      <img src="/images/posts/google-index/gsc-index.png" alt="在 Google Search Console 输入网址以检查索引状态" width={2388} height={250} loading="lazy" />
      <img src="/images/posts/google-index/gsc-success.png" alt="Google Search Console 显示网址已编入索引" width={1828} height={1414} loading="lazy" />
      <img src="/images/posts/google-index/result.png" alt="旧博客被 Google 收录后的搜索结果" width={2388} height={1536} loading="lazy" />
    </>
  );
}
