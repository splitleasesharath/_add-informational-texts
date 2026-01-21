interface Props {
  title: string
  content: string
  onClose: () => void
}

export default function InfoPopup({ title, content, onClose }: Props) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
      <div
        className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-sl-purple px-4 py-3 flex items-center justify-between">
          <h3 className="text-white font-semibold">{title}</h3>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 text-xl font-bold leading-none"
          >
            x
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          <p className="text-gray-700 whitespace-pre-wrap">{content}</p>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-sl-purple text-white rounded-md hover:bg-sl-purple-hover transition-colors"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  )
}
