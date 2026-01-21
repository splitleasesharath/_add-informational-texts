import { useState } from 'react'

interface FormData {
  desktopExpanded: string
  desktop: string
  ipad: string
  mobile: string
  tagTitle: string
  link: boolean
  showMore: boolean
}

interface Props {
  onSubmit: (data: FormData) => Promise<boolean>
}

export default function InformationalTextForm({ onSubmit }: Props) {
  const [formData, setFormData] = useState<FormData>({
    desktopExpanded: '',
    desktop: '',
    ipad: '',
    mobile: '',
    tagTitle: '',
    link: false,
    showMore: false,
  })
  const [clearAfterSubmit, setClearAfterSubmit] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.tagTitle.trim()) {
      alert('Information Tag-Title is required')
      return
    }

    if (!formData.desktop.trim()) {
      alert('Desktop copy is required')
      return
    }

    setIsSubmitting(true)

    const success = await onSubmit(formData)

    setIsSubmitting(false)

    if (success && clearAfterSubmit) {
      setFormData({
        desktopExpanded: '',
        desktop: '',
        ipad: '',
        mobile: '',
        tagTitle: '',
        link: false,
        showMore: false,
      })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-lg font-semibold mb-4 text-gray-700">Enter Info</h2>

      {/* Information Tag-Title */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Information Tag-Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={formData.tagTitle}
          onChange={(e) => handleChange('tagTitle', e.target.value)}
          placeholder="Information Tag-Title"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sl-purple focus:border-transparent"
        />
      </div>

      {/* Desktop Expanded */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Desktop Expanded (Desktop+)
        </label>
        <textarea
          value={formData.desktopExpanded}
          onChange={(e) => handleChange('desktopExpanded', e.target.value)}
          placeholder="desktop expanded"
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sl-purple focus:border-transparent resize-none"
        />
        <div className="character-counter">{formData.desktopExpanded.length} characters</div>
      </div>

      {/* Desktop */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Desktop <span className="text-red-500">*</span>
        </label>
        <textarea
          value={formData.desktop}
          onChange={(e) => handleChange('desktop', e.target.value)}
          placeholder="desktop"
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sl-purple focus:border-transparent resize-none"
        />
        <div className="character-counter">{formData.desktop.length} characters</div>
      </div>

      {/* iPad */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          iPad
        </label>
        <textarea
          value={formData.ipad}
          onChange={(e) => handleChange('ipad', e.target.value)}
          placeholder="iPad"
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sl-purple focus:border-transparent resize-none"
        />
        <div className="character-counter">{formData.ipad.length} characters</div>
      </div>

      {/* Mobile */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Mobile
        </label>
        <textarea
          value={formData.mobile}
          onChange={(e) => handleChange('mobile', e.target.value)}
          placeholder="mobile"
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sl-purple focus:border-transparent resize-none"
        />
        <div className="character-counter">{formData.mobile.length} characters</div>
      </div>

      {/* Boolean Options */}
      <div className="mb-4 flex gap-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.link}
            onChange={(e) => handleChange('link', e.target.checked)}
            className="w-4 h-4 text-sl-purple border-gray-300 rounded focus:ring-sl-purple"
          />
          <span className="text-sm text-gray-700">Has Link</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.showMore}
            onChange={(e) => handleChange('showMore', e.target.checked)}
            className="w-4 h-4 text-sl-purple border-gray-300 rounded focus:ring-sl-purple"
          />
          <span className="text-sm text-gray-700">Show More Available</span>
        </label>
      </div>

      {/* Clear entries checkbox */}
      <div className="mb-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={clearAfterSubmit}
            onChange={(e) => setClearAfterSubmit(e.target.checked)}
            className="w-4 h-4 text-sl-purple border-gray-300 rounded focus:ring-sl-purple"
          />
          <span className="text-sm text-gray-700">Clear entries after submission</span>
        </label>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-sl-purple hover:bg-sl-purple-hover text-white font-medium py-3 px-4 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Adding...' : 'Add and report'}
      </button>
    </form>
  )
}
