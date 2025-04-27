import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

interface PageSize {
  width: number
  height: number
  margin: number
}

const createIframe = () => {
  const iframe = document.createElement('iframe')
  iframe.style.width = '0'
  iframe.style.height = '0'
  iframe.style.position = 'absolute'
  iframe.style.right = '0'
  iframe.style.top = '0'
  iframe.style.border = '0'

  document.body.appendChild(iframe)

  return iframe
}

const writeContent = (doc: Document, printNode: HTMLElement, size: PageSize) => {
  const docType = '<!DOCTYPE html>'

  let style = ''
  const styleSheets = document.styleSheets
  if (styleSheets) {
    for (const styleSheet of styleSheets) {
      if (!styleSheet.cssRules) continue

      for (const rule of styleSheet.cssRules) {
        style += rule.cssText
      }
    }
  }

  const { width, height, margin } = size
  const head = `
    <head>
      <style type="text/css">
        ${style} 
        html, body {
          height: auto;
          overflow: auto;
          margin: 0;
        }
        @media print {
          @page {
            size: ${width + 2 * margin}px ${height + 2 * margin}px;
            margin: ${margin}px;
          }
        }
      </style>
    </head>
  `
  const body = '<body>' + printNode.innerHTML + '</body>'
  doc.open()
  doc.write(`
    ${docType}
    <html>
      ${head}
      ${body}
    </html>
  `)
  doc.close()
}


export const print = (printNode: HTMLElement, size: PageSize, title: string = "") => {
  const iframe = createIframe()
  const iframeContentWindow = iframe.contentWindow

  if (!iframe.contentDocument || !iframeContentWindow) return
  writeContent(iframe.contentDocument, printNode, size)

  const handleLoadIframe = () => {
    iframeContentWindow.focus()
    iframeContentWindow.print()
  }
  const docTitle = window.parent.document.title
  if (title) {
    iframe.contentDocument.title = title
    try {
      window.parent.document.title = title
    } catch (error) {
      console.log(error)
    }
  }
  const handleAfterprint = () => {
    iframe.removeEventListener('load', handleLoadIframe)
    iframeContentWindow.removeEventListener('afterprint', handleAfterprint)
    document.body.removeChild(iframe)
    window.parent.document.title = docTitle
  }

  iframe.addEventListener('load', handleLoadIframe)
  iframeContentWindow.addEventListener('afterprint', handleAfterprint)
}
const PPT_PAGE_SIZE: PageSize = {
  width: 1000,
  height: 562.5,
  margin: 0
}
// 处理单个thumbnail元素
async function processThumbnail(
  thumbnail: HTMLElement,
  pageSize: PageSize = PPT_PAGE_SIZE
): Promise<HTMLCanvasElement> {
  // 创建临时容器
  const tempContainer = document.createElement('div')
  tempContainer.style.position = 'absolute'
  tempContainer.style.left = '-9999px'
  tempContainer.style.top = '-9999px'
  tempContainer.style.width = `${pageSize.width}px`
  tempContainer.style.height = `${pageSize.height}px`
  document.body.appendChild(tempContainer)

  // 克隆thumbnail并添加到临时容器
  const clonedThumbnail = thumbnail.cloneNode(true) as HTMLElement
  tempContainer.appendChild(clonedThumbnail)

  try {
    // 处理缩略图中的所有图片
    const images = clonedThumbnail.getElementsByTagName('img')
    const imageLoadPromises = Array.from(images).map(img => {
      return new Promise((resolve, reject) => {
        const newImg = new Image()
        newImg.crossOrigin = 'anonymous'

        newImg.onload = () => {
          try {
            const canvas = document.createElement('canvas')
            canvas.width = newImg.width || img.width || 300
            canvas.height = newImg.height || img.height || 150

            const ctx = canvas.getContext('2d')
            if (ctx) {
              ctx.drawImage(newImg, 0, 0)
              const base64 = canvas.toDataURL('image/png')
              img.src = base64
            }
            resolve(true)
          } catch (err) {
            console.error('Error converting image to base64:', err)
            resolve(false)
          }
        }

        newImg.onerror = () => {
          console.warn(`Failed to load image: ${img.src}`)
          resolve(false)
        }

        // 添加时间戳防止缓存
        const timestamp = Date.now()
        const separator = img.src.includes('?') ? '&' : '?'
        newImg.src = `${img.src}${separator}t=${timestamp}`
      })
    })

    // 等待所有图片加载完成
    await Promise.allSettled(imageLoadPromises)

    // 使用html2canvas转换
    const canvas = await html2canvas(clonedThumbnail, {
      scale: 1.2, // 提高清晰度
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      allowTaint: true,
      imageTimeout: 15000,
      width: pageSize.width,
      height: pageSize.height,
      onclone: (document) => {
        const clonedImages = document.getElementsByTagName('img')
        Array.from(clonedImages).forEach(img => {
          img.style.maxWidth = '100%'
          img.style.height = 'auto'
          img.style.objectFit = 'contain'
        })
      }
    })

    return canvas
  } finally {
    // 清理临时容器
    document.body.removeChild(tempContainer)
  }
}

export const generatePDF = async (
  parentElement: HTMLElement,
  pageSize: PageSize = PPT_PAGE_SIZE
): Promise<Blob> => {
  try {
    // 获取所有thumbnail元素
    const thumbnails = parentElement.getElementsByClassName('break-page')
    if (thumbnails.length === 0) {
      throw new Error('No thumbnails found in the parent element')
    }

    // 创建PDF文档
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'px',
      format: [pageSize.width, pageSize.height],
      hotfixes: ['px_scaling']
    })

    // 处理每个thumbnail
    for (let i = 0; i < thumbnails.length; i++) {
      const thumbnail = thumbnails[i] as HTMLElement
      // await inlineBackgrounds(thumbnail)
      const canvas = await processThumbnail(thumbnail, pageSize)

      // 如果不是第一页，添加新页
      if (i > 0) {
        pdf.addPage([pageSize.width, pageSize.height], 'landscape')
      }

      // 将canvas添加到PDF
      pdf.addImage(
        canvas.toDataURL('image/jpeg', 1.0),
        'JPEG',
        0,
        0,
        pageSize.width,
        pageSize.height
      )
    }

    return pdf.output('blob')
  } catch (error) {
    console.error('PDF generation failed:', error)
    throw error
  }
}
// 辅助函数：将图片转换为base64
function getBase64Image(img: HTMLImageElement) {
  const canvas = document.createElement('canvas')
  canvas.width = img.width
  canvas.height = img.height

  const ctx = canvas.getContext('2d')
  ctx?.drawImage(img, 0, 0)

  return canvas.toDataURL('image/png')
}
// 解决背景跨域问题
async function inlineBackgrounds(element: HTMLElement) {
  const nodes = element.querySelectorAll('*');
  try {
    await Promise.all(Array.from(nodes).map(async el => {
      const bg = getComputedStyle(el).backgroundImage;
      const urlMatch = bg.match(/url\(["']?(.*?)["']?\)/);
      if (urlMatch) {
        const url = urlMatch[1].replace(/^(https?:)?\/\//, 'https://');
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = url + '?t=' + Date.now();
        await img.decode();
        const tmp = document.createElement('canvas');
        tmp.width = img.width; tmp.height = img.height;
        tmp.getContext('2d')?.drawImage(img, 0, 0);
        (el as HTMLElement).style.backgroundImage = `url(${tmp.toDataURL()})`;
      }
    }));
  } catch (error) {
    console.error('Error inlining backgrounds:', error);
  }

}