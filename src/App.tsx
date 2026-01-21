import { useState, useEffect } from 'react'
import { Toaster, toast } from 'react-hot-toast'
import { supabase, InformationalText } from './lib/supabase'
import InformationalTextForm from './components/InformationalTextForm'
import PreviewPanel from './components/PreviewPanel'
import InfoPopup from './components/InfoPopup'

function App() {
  const [entries, setEntries] = useState<InformationalText[]>([])
  const [selectedEntry, setSelectedEntry] = useState<InformationalText | null>(null)
  const [showInfoPopup, setShowInfoPopup] = useState(false)
  const [infoPopupContent, setInfoPopupContent] = useState<{ title: string; content: string }>({ title: '', content: '' })

  useEffect(() => {
    fetchEntries()
  }, [])

  const fetchEntries = async () => {
    const { data, error } = await supabase
      .from('informationaltexts')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching entries:', error)
      toast.error('Failed to fetch entries')
      return
    }

    setEntries(data || [])
    if (data && data.length > 0 && !selectedEntry) {
      setSelectedEntry(data[0])
    }
  }

  const handleSubmit = async (formData: {
    desktopExpanded: string
    desktop: string
    ipad: string
    mobile: string
    tagTitle: string
    link: boolean
    showMore: boolean
  }) => {
    const newEntry = {
      'Desktop+ copy': formData.desktopExpanded || null,
      'Desktop copy': formData.desktop,
      'iPad copy': formData.ipad || null,
      'Mobile copy': formData.mobile || null,
      'Information Tag-Title': formData.tagTitle,
      'Link': formData.link || null,
      'show more available?': formData.showMore || null,
      'Created By': 'internal-tool',
      pending: false,
    }

    const { data, error } = await supabase
      .from('informationaltexts')
      .insert([newEntry])
      .select()

    if (error) {
      console.error('Error creating entry:', error)
      toast.error('Failed to create entry: ' + error.message)
      return false
    }

    toast.success('Entry added successfully!', {
      style: {
        background: '#8B91D9',
        color: '#fff',
      },
      duration: 4000,
    })

    await fetchEntries()

    if (data && data.length > 0) {
      setSelectedEntry(data[0])
    }

    return true
  }

  const handleInfoClick = (type: string) => {
    const infoContent: Record<string, { title: string; content: string }> = {
      'ideal-move-in': {
        title: 'Ideal Move-In',
        content: selectedEntry?.['Desktop copy'] || 'Select an entry to preview informational text',
      },
      'move-in-flexibility': {
        title: 'Move-In Flexibility',
        content: selectedEntry?.['Desktop copy'] || 'Select an entry to preview informational text',
      },
      'reservation-span': {
        title: 'Reservation Span',
        content: selectedEntry?.['Desktop copy'] || 'Select an entry to preview informational text',
      },
      'boroughs': {
        title: 'Select Boroughs',
        content: selectedEntry?.['Desktop copy'] || 'Select an entry to preview informational text',
      },
    }

    setInfoPopupContent(infoContent[type] || { title: 'Information', content: '' })
    setShowInfoPopup(true)
  }

  return (
    <div className="min-h-screen bg-white">
      <Toaster position="top-center" />

      <div className="max-w-[1080px] mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Add Informational Texts</h1>

        <div className="flex gap-6">
          {/* Left Side - Form */}
          <div className="flex-1">
            <InformationalTextForm onSubmit={handleSubmit} />
          </div>

          {/* Right Side - Info Panel & Preview */}
          <div className="w-80">
            {/* Info Icons Panel */}
            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <h3 className="font-semibold mb-3 text-gray-700">Preview Info Icons</h3>
              <div className="space-y-2">
                <button
                  onClick={() => handleInfoClick('ideal-move-in')}
                  className="flex items-center gap-2 text-sl-purple hover:text-sl-purple-hover cursor-pointer w-full text-left p-2 rounded hover:bg-gray-100"
                >
                  <span className="text-lg">i</span>
                  <span>Ideal Move-In</span>
                </button>
                <button
                  onClick={() => handleInfoClick('move-in-flexibility')}
                  className="flex items-center gap-2 text-sl-purple hover:text-sl-purple-hover cursor-pointer w-full text-left p-2 rounded hover:bg-gray-100"
                >
                  <span className="text-lg">i</span>
                  <span>Move-in flexibility</span>
                </button>
                <button
                  onClick={() => handleInfoClick('reservation-span')}
                  className="flex items-center gap-2 text-sl-purple hover:text-sl-purple-hover cursor-pointer w-full text-left p-2 rounded hover:bg-gray-100"
                >
                  <span className="text-lg">i</span>
                  <span>Reservation Span</span>
                </button>
                <button
                  onClick={() => handleInfoClick('boroughs')}
                  className="flex items-center gap-2 text-sl-purple hover:text-sl-purple-hover cursor-pointer w-full text-left p-2 rounded hover:bg-gray-100"
                >
                  <span className="text-lg">i</span>
                  <span>Select Boroughs</span>
                </button>
              </div>
            </div>

            {/* Preview Panel */}
            <PreviewPanel
              entries={entries}
              selectedEntry={selectedEntry}
              onSelectEntry={setSelectedEntry}
            />
          </div>
        </div>
      </div>

      {/* Info Popup */}
      {showInfoPopup && (
        <InfoPopup
          title={infoPopupContent.title}
          content={infoPopupContent.content}
          onClose={() => setShowInfoPopup(false)}
        />
      )}
    </div>
  )
}

export default App
