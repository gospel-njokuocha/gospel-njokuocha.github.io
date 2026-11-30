import { Download } from 'lucide-react'
import { CV_URL } from '../config'
import { useCvAvailable } from '../hooks/useCvAvailable'

// Active download link when the PDF exists; otherwise scrolls to the Resume section
// where the "coming soon" state is explained.
export default function CvButton({ className = 'btn btn-outline', label = 'Download My CV' }) {
  const available = useCvAvailable()

  if (available) {
    return (
      <a href={CV_URL} download className={className}>
        <Download size={18} aria-hidden="true" />
        {label}
      </a>
    )
  }
  return (
    <a href="#resume" className={className}>
      <Download size={18} aria-hidden="true" />
      {label}
    </a>
  )
}
