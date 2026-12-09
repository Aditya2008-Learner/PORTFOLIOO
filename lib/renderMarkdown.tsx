/**
 * Lightweight server-side markdown renderer that converts Markdown to HTML string.
 * This avoids next-mdx-remote/rsc, which has a React version mismatch issue on
 * newer Next.js RSC runtimes.
 */

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function renderInline(text: string): string {
  let result = text

  // Links first (before bold/italic to avoid conflicts)
  result = result.replace(/\[([^\]]+)\]\(([^)]+)\)/g, function(a: string, b: string) {
    return '<a href="' + escapeHtml(b) + '"' + (b.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + a + '</a>'
  })

  // Bold
  result = result.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-bold">$1</strong>')

  // Italic - need to handle carefully to not match bold
  result = result.replace(/(?!\*\*)(\*([^*]+)\*)(?!\*)/g, '<em class="italic">$2</em>')

  // Code
  result = result.replace(/`([^`]+)`/g, '<code class="font-mono text-sm bg-signal-orange/10 text-signal-orange px-1">$1</code>')

  return result
}

function renderCodeBlock(code: string, lang?: string): string {
  const escaped = escapeHtml(code)
  if (lang) {
    return '<pre class="bg-off-white/5 p-4 rounded-md overflow-x-auto my-6"><code class="font-mono text-sm language-' + escapeHtml(lang) + '">' + escaped + '</code></pre>'
  }
  return '<pre class="bg-off-white/5 p-4 rounded-md overflow-x-auto my-6"><code class="font-mono text-sm">' + escaped + '</code></pre>'
}

export function renderMarkdown(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  const result: string[] = []
  let i = 0

  while (i < lines.length) {
    const rawLine = lines[i]

    // Check for code fence
    if (rawLine.trim().startsWith('```')) {
      const lang = rawLine.trim().slice(3).trim()
      const codeLines: string[] = []
      i++

      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i])
        i++
      }
      i++ // skip closing fence

      result.push(renderCodeBlock(codeLines.join('\n'), lang))
      continue
    }

    const line = rawLine.trimEnd()

    // Empty line
    if (line.trim().length === 0) {
      i++
      continue
    }

    // Heading
    const headingMatch = line.match(/^(#{1,6})\s+(.*)$/)
    if (headingMatch) {
      const depth = headingMatch[1].length
      const content = renderInline(headingMatch[2])
      const headingClass =
        depth === 1
          ? 'text-3xl md:text-4xl font-display uppercase mt-8 mb-4 text-off-white'
          : depth === 2
            ? 'text-2xl font-display uppercase mt-10 mb-3 text-off-white'
            : depth === 3
              ? 'text-xl font-display uppercase mt-8 mb-2 text-off-white'
              : 'text-lg font-display uppercase mt-6 mb-2 text-off-white'

      result.push('<h' + depth + ' class="' + headingClass + '">' + content + '</h' + depth + '>')
      i++
      continue
    }

    // Blockquote
    const quoteMatch = line.match(/^>\s+(.*)$/)
    if (quoteMatch) {
      result.push('<blockquote class="border-l-2 border-signal-orange pl-4 text-off-white/70 italic my-4">' + renderInline(quoteMatch[1]) + '</blockquote>')
      i++
      continue
    }

    // Horizontal rule
    const ruleMatch = line.match(/^(---|___|\*\*\*)$/)
    if (ruleMatch) {
      result.push('<hr class="border-off-white/10 my-8" />')
      i++
      continue
    }

    // Unordered list item
    const ulMatch = line.match(/^\s*[-*+]\s+(.*)$/)
    if (ulMatch) {
      result.push('<li class="text-off-white/80">' + renderInline(ulMatch[1]) + '</li>')
      i++
      continue
    }

    // Ordered list item
    const olMatch = line.match(/^\s*(\d+)[.)]\s+(.*)$/)
    if (olMatch) {
      result.push('<li class="text-off-white/80">' + renderInline(olMatch[2]) + '</li>')
      i++
      continue
    }

    // Paragraph
    result.push('<p class="text-base text-off-white/80 leading-relaxed">' + renderInline(line) + '</p>')
    i++
  }

  // Process list tags
  const finalResult: string[] = []
  let ulBuffer: string[] = []
  let olBuffer: string[] = []

  const flushLists = () => {
    if (ulBuffer.length > 0) {
      finalResult.push('<ul class="list-disc ml-6 space-y-2">' + ulBuffer.join('') + '</ul>')
      ulBuffer = []
    }
    if (olBuffer.length > 0) {
      finalResult.push('<ol class="list-decimal ml-6 space-y-2">' + olBuffer.join('') + '</ol>')
      olBuffer = []
    }
  }

  for (const item of result) {
    if (item.startsWith('<li')) {
      if (item.includes('</li>')) {
        const content = item.replace(/<li[^>]*>|<\/li>/g, '')
        // Determine if it's in a list context based on previous items
        if (ulBuffer.length > 0 || olBuffer.length > 0) {
          if (ulBuffer.length > 0 && olBuffer.length === 0) {
            ulBuffer.push(content)
          } else if (olBuffer.length > 0 && ulBuffer.length === 0) {
            olBuffer.push(content)
          } else {
            // Mixed - flush and start new
            flushLists()
            ulBuffer.push(content)
          }
        } else {
          ulBuffer.push(content)
        }
      }
    } else {
      flushLists()
      finalResult.push(item)
    }
  }

  flushLists()

  return finalResult.join('\n')
}