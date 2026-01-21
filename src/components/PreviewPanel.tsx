import { InformationalText } from '../lib/supabase'

interface Props {
  entries: InformationalText[]
  selectedEntry: InformationalText | null
  onSelectEntry: (entry: InformationalText) => void
}

export default function PreviewPanel({ entries, selectedEntry, onSelectEntry }: Props) {
  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <h3 className="font-semibold mb-3 text-gray-700">Preview Entry</h3>

      {/* Dropdown to select entry */}
      <div className="mb-4">
        <select
          value={selectedEntry?._id || ''}
          onChange={(e) => {
            const entry = entries.find(ent => ent._id === e.target.value)
            if (entry) onSelectEntry(entry)
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sl-purple focus:border-transparent bg-white"
        >
          <option value="">Choose an option...</option>
          {entries.map((entry) => (
            <option key={entry._id} value={entry._id}>
              {entry['Information Tag-Title']}
            </option>
          ))}
        </select>
      </div>

      {/* Preview Content */}
      {selectedEntry ? (
        <div className="space-y-3 text-sm">
          <div>
            <span className="font-medium text-gray-600">Tag-Title:</span>
            <p className="text-gray-800">{selectedEntry['Information Tag-Title']}</p>
          </div>

          <div>
            <span className="font-medium text-gray-600">Desktop+ Copy:</span>
            <p className="text-gray-800 whitespace-pre-wrap">{selectedEntry['Desktop+ copy'] || '-'}</p>
          </div>

          <div>
            <span className="font-medium text-gray-600">Desktop Copy:</span>
            <p className="text-gray-800 whitespace-pre-wrap">{selectedEntry['Desktop copy']}</p>
          </div>

          <div>
            <span className="font-medium text-gray-600">iPad Copy:</span>
            <p className="text-gray-800 whitespace-pre-wrap">{selectedEntry['iPad copy'] || '-'}</p>
          </div>

          <div>
            <span className="font-medium text-gray-600">Mobile Copy:</span>
            <p className="text-gray-800 whitespace-pre-wrap">{selectedEntry['Mobile copy'] || '-'}</p>
          </div>

          <div className="flex gap-4">
            <div>
              <span className="font-medium text-gray-600">Link:</span>
              <span className="ml-1 text-gray-800">{selectedEntry.Link ? 'Yes' : 'No'}</span>
            </div>
            <div>
              <span className="font-medium text-gray-600">Show More:</span>
              <span className="ml-1 text-gray-800">{selectedEntry['show more available?'] ? 'Yes' : 'No'}</span>
            </div>
          </div>

          <div className="text-xs text-gray-500 pt-2 border-t">
            Created: {new Date(selectedEntry.created_at).toLocaleString()}
          </div>
        </div>
      ) : (
        <p className="text-gray-500 text-sm">
          Visualize the page here<br />
          with the newest entry
        </p>
      )}
    </div>
  )
}
