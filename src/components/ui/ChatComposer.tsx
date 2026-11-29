import { useState, useRef, type KeyboardEvent } from 'react'
import { Icon } from './Icon'

interface FileChip {
    name: string
    id: string
}

interface ChatComposerProps {
    placeholder?: string
    error?: string
    onSend?: (message: string, files: FileChip[]) => void
    className?: string
    /** Fill the container's width instead of the fixed chat width. */
    fluid?: boolean
}

export function ChatComposer({
    placeholder = 'Type your message',
    error,
    onSend,
    className = '',
    fluid = false,
}: ChatComposerProps) {
    const [text, setText] = useState('')
    const [files, setFiles] = useState<FileChip[]>([])
    const textareaRef = useRef<HTMLTextAreaElement>(null)

    const hasContent = text.trim().length > 0 || files.length > 0

    function handleSend() {
        if (!hasContent) return
        onSend?.(text, files)
        setText('')
        setFiles([])
    }

    function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSend()
        }
    }

    function removeFile(id: string) {
        setFiles(f => f.filter(x => x.id !== id))
    }

    function handleAddFile() {
        const id = String(Date.now())
        setFiles(f => [...f, { name: 'filename.pdf', id }])
    }

    return (
        <div
            className={['flex flex-col overflow-hidden', className].join(' ')}
            style={{
                backgroundColor: '#ffffff',
                border: '1px solid #f4f2ff',
                borderRadius: 16,
                boxShadow: '0px 10px 15px -3px rgba(0,0,0,0.1), 0px 4px 6px -4px rgba(0,0,0,0.1)',
                width: fluid ? '100%' : 434,
                // px-px = 1px horizontal padding per Figma
                paddingLeft: 1,
                paddingRight: 1,
            }}
        >
            {/* Input row: text area + send button side-by-side */}
            <div
                className="flex items-start w-full"
                style={{ padding: '12px 12px 12px 12px' }}
            >
                {/* Text input */}
                <div
                    className="flex items-center flex-1 min-w-0 rounded-[8px]"
                    style={{ minHeight: 44, paddingLeft: 12, paddingRight: 12, paddingTop: 8, paddingBottom: 8 }}
                >
                    <textarea
                        aria-label={placeholder}
                        ref={textareaRef}
                        value={text}
                        onChange={e => setText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={placeholder}
                        rows={1}
                        className="flex-1 resize-none outline-none bg-transparent w-full"
                        style={{
                            color: '#2e2a41',
                            fontFamily: '"Google Sans Flex", sans-serif',
                            fontSize: 'var(--text-body-default-size)',
                            lineHeight: 'var(--text-body-default-lh)',
                        }}
                    />
                </div>

                {/* Send button: min-h-[44px], px-[16px] py-[8px], rounded-[8px] */}
                <button
                    type="button"
                    onClick={handleSend}
                    aria-label="Send"
                    className="flex items-center justify-center rounded-[8px] shrink-0 transition-opacity"
                    style={{
                        backgroundColor: '#7b61ff',
                        minHeight: 44,
                        paddingLeft: 16,
                        paddingRight: 16,
                        paddingTop: 8,
                        paddingBottom: 8,
                        opacity: hasContent ? 1 : 0.5,
                    }}
                >
                    <Icon name="arrow_forward" size={24} className="text-white" />
                </button>
            </div>

            {/* File chips (when attachments present) — pill shape, delete_forever icon */}
            {files.length > 0 && (
                <div className="flex flex-wrap gap-[4px] px-[12px] pb-[4px]">
                    {files.map(f => (
                        <span
                            key={f.id}
                            className="flex items-center gap-[4px] px-[12px] py-[4px] rounded-[24px] min-h-[36px]"
                            style={{ backgroundColor: '#f4f2ff', color: '#2e2a41', fontFamily: '"Google Sans Flex", sans-serif', fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)' }}
                        >
                            {f.name}
                            <button
                                type="button"
                                onClick={() => removeFile(f.id)}
                                className="flex items-center"
                                style={{ color: '#2e2a41' }}
                            >
                                <Icon name="delete_forever" size={20} />
                            </button>
                        </span>
                    ))}
                </div>
            )}

            {/* Actions row: tinted bg, bottom border, pt-10 pb-11 px-12 */}
            <div
                className="flex items-center justify-between w-full"
                style={{
                    backgroundColor: 'rgba(244,242,255,0.3)',
                    borderTop: '1px solid #c7bfe9',
                    paddingTop: 10,
                    paddingBottom: 11,
                    paddingLeft: 12,
                    paddingRight: 12,
                }}
            >
                {/* Attachment trigger — pill, bg #e9e5ff */}
                <button
                    type="button"
                    onClick={handleAddFile}
                    className="flex items-center justify-center min-h-[36px] px-[12px] py-[8px] rounded-[24px] shrink-0 transition-colors hover:bg-[#ddd8ff]"
                    style={{ backgroundColor: '#e9e5ff' }}
                    aria-label="Add attachment"
                >
                    <Icon name="add" size={20} className="text-[#2e2a41]" />
                </button>
                {error && (
                    <p
                        style={{ color: '#ff6f9a', fontFamily: '"Google Sans Flex", sans-serif', fontSize: 'var(--text-caption-lg-size)', lineHeight: 'var(--text-caption-lg-lh)' }}
                    >
                        {error}
                    </p>
                )}
            </div>
        </div>
    )
}
