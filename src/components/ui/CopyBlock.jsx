import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import Button from './Button'

export default function CopyBlock({ title, content, type = 'text' }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="bg-gray-50 rounded-lg border border-gray-200 p-4 mb-4">
      {title && <h4 className="text-sm font-semibold text-wshq-navy mb-2">{title}</h4>}

      {type === 'code' ? (
        <pre className="bg-wshq-dark text-gray-100 p-3 rounded overflow-x-auto text-sm mb-2 font-mono max-h-40 overflow-y-auto">
          {content}
        </pre>
      ) : type === 'html' ? (
        <div className="bg-wshq-dark text-gray-100 p-3 rounded overflow-x-auto text-xs mb-2 font-mono max-h-40 overflow-y-auto whitespace-pre-wrap break-words">
          {content}
        </div>
      ) : (
        <p className="text-gray-700 text-sm mb-2 p-2 bg-white rounded border border-gray-200 max-h-40 overflow-y-auto">
          {content}
        </p>
      )}

      <Button
        variant="primary"
        size="sm"
        onClick={handleCopy}
        className="w-full sm:w-auto flex items-center justify-center gap-2"
      >
        {copied ? (
          <>
            <Check size={16} />
            Copied!
          </>
        ) : (
          <>
            <Copy size={16} />
            Copy {type === 'code' ? 'Code' : type === 'html' ? 'HTML' : 'Text'}
          </>
        )}
      </Button>
    </div>
  )
}
