
<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0" 
                xmlns:html="http://www.w3.org/1999/xhtml"
                xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
                xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html xmlns="http://www.w3.org/1999/xhtml">
      <head>
        <title>XML Sitemap - PromptFun</title>
        <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
        <style type="text/css">
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            margin: 0;
            padding: 0;
            background: linear-gradient(135deg, #10b981 0%, #84cc16 50%, #eab308 100%);
            min-height: 100vh;
          }
          .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 40px 20px;
          }
          h1 {
            color: white;
            font-size: 2.5rem;
            margin-bottom: 10px;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
          }
          .subtitle {
            color: rgba(255,255,255,0.9);
            font-size: 1.1rem;
            margin-bottom: 30px;
          }
          table {
            width: 100%;
            background: white;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
          }
          thead {
            background: linear-gradient(135deg, #10b981 0%, #84cc16 100%);
            color: white;
          }
          th {
            padding: 20px;
            text-align: left;
            font-weight: 600;
            font-size: 0.95rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
          td {
            padding: 16px 20px;
            border-bottom: 1px solid #f0f0f0;
            color: #333;
          }
          tr:hover {
            background: #f8fdf8;
          }
          tr:last-child td {
            border-bottom: none;
          }
          a {
            color: #10b981;
            text-decoration: none;
            transition: color 0.2s;
          }
          a:hover {
            color: #059669;
            text-decoration: underline;
          }
          .url-col { width: 50%; }
          .priority-col { width: 15%; text-align: center; }
          .freq-col { width: 20%; text-align: center; }
          .date-col { width: 15%; text-align: center; font-size: 0.9rem; color: #666; }
          .priority-badge {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 600;
          }
          .priority-high { background: #dcfce7; color: #166534; }
          .priority-medium { background: #fef3c7; color: #854d0e; }
          .priority-low { background: #f3f4f6; color: #4b5563; }
          .info-box {
            background: white;
            padding: 20px;
            border-radius: 12px;
            margin-bottom: 30px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          }
          .info-box h2 {
            color: #10b981;
            margin-top: 0;
            font-size: 1.3rem;
          }
          .info-box p {
            color: #666;
            line-height: 1.6;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>🗺️ XML Sitemap</h1>
          <p class="subtitle">Diese Sitemap enthält alle öffentlichen Seiten von PromptFun für Suchmaschinen.</p>
          
          <div class="info-box">
            <h2>📊 Übersicht</h2>
            <p>
              <strong>Anzahl der URLs:</strong> <xsl:value-of select="count(sitemap:urlset/sitemap:url)"/><br/>
              <strong>Letzte Aktualisierung:</strong> <xsl:value-of select="sitemap:urlset/sitemap:url[1]/sitemap:lastmod"/>
            </p>
          </div>

          <table>
            <thead>
              <tr>
                <th class="url-col">URL</th>
                <th class="priority-col">Priorität</th>
                <th class="freq-col">Aktualisierung</th>
                <th class="date-col">Geändert am</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <tr>
                  <td class="url-col">
                    <a href="{sitemap:loc}">
                      <xsl:value-of select="sitemap:loc"/>
                    </a>
                  </td>
                  <td class="priority-col">
                    <xsl:choose>
                      <xsl:when test="sitemap:priority &gt;= 0.8">
                        <span class="priority-badge priority-high">
                          <xsl:value-of select="sitemap:priority"/>
                        </span>
                      </xsl:when>
                      <xsl:when test="sitemap:priority &gt;= 0.5">
                        <span class="priority-badge priority-medium">
                          <xsl:value-of select="sitemap:priority"/>
                        </span>
                      </xsl:when>
                      <xsl:otherwise>
                        <span class="priority-badge priority-low">
                          <xsl:value-of select="sitemap:priority"/>
                        </span>
                      </xsl:otherwise>
                    </xsl:choose>
                  </td>
                  <td class="freq-col">
                    <xsl:value-of select="sitemap:changefreq"/>
                  </td>
                  <td class="date-col">
                    <xsl:value-of select="substring(sitemap:lastmod, 1, 10)"/>
                  </td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
