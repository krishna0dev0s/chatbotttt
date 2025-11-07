export default function Solution({ data }) {
  const { promptUsed, answer } = data
  return (
    <div className="p-4 border rounded bg-gray-50">
      <h2 className="text-lg font-semibold">Generated solution</h2>
      <div className="mt-3">
        <h3 className="font-medium">Prompt sent</h3>
        <pre className="mt-1 p-2 bg-white rounded text-xs whitespace-pre-wrap">{promptUsed}</pre>
      </div>
      <div className="mt-3">
        <h3 className="font-medium">Answer</h3>
        <div className="mt-2 prose max-w-none"><div dangerouslySetInnerHTML={{ __html: answer }} /></div>
      </div>
    </div>
  )
}
