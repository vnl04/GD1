'use client'

interface IframeTemplateProps {
  htmlFile: string
}

export default function IframeTemplate({ htmlFile }: IframeTemplateProps) {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md aspect-[3/4] bg-white shadow-lg overflow-hidden">
        <iframe
          src={`/templates/${htmlFile}`}
          className="w-full h-full border-0"
          title="Wedding Template"
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    </div>
  )
}
