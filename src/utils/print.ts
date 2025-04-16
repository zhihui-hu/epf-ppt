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

export const print = (element: HTMLElement, pageSize: { width: number; height: number; margin: number }) => {
  window.print()
}

export const generatePDF = async (element: HTMLElement, pageSize: { width: number; height: number; margin: number }) => {
  const { width, height, margin } = pageSize
  
  // 处理所有图片元素，添加crossOrigin属性
  const images = element.getElementsByTagName('img')
  for (let i = 0; i < images.length; i++) {
    const img = images[i]
    // if (img.src.startsWith('http')) {
      img.crossOrigin = 'anonymous'
    // }
  }
  
  // 使用html2canvas将元素转换为canvas
  const canvas = await html2canvas(element, {
    scale: 2, // 提高清晰度
    useCORS: true,
    logging: false,
    backgroundColor: '#ffffff',
    allowTaint: true, // 允许跨域图片
    imageTimeout: 15000, // 设置图片加载超时时间
    onclone: (clonedDoc) => {
      // 在克隆的文档中处理图片
      const clonedImages = clonedDoc.getElementsByTagName('img')
      for (let i = 0; i < clonedImages.length; i++) {
        const img = clonedImages[i]
        if (img.src.startsWith('http')) {
          img.crossOrigin = 'anonymous'
        }
      }
    }
  })

  // 创建PDF文档
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'px',
    format: [width, height]
  })

  // 将canvas添加到PDF
  pdf.addImage(
    canvas.toDataURL('image/jpeg', 1.0),
    'JPEG',
    margin,
    margin,
    width - margin * 2,
    height - margin * 2
  )

  // 返回PDF的blob对象
  return pdf.output('blob')
}