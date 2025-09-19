'use client'

import BackButton from './BackButton'

interface PageHeaderProps {
  title: string
  description?: string
  showBackButton?: boolean
  backHref?: string
  backLabel?: string
  actions?: React.ReactNode
}

export default function PageHeader({
  title,
  description,
  showBackButton = false,
  backHref,
  backLabel,
  actions
}: PageHeaderProps) {
  return (
    <div className="mb-6">
      {showBackButton && (
        <div className="mb-4">
          <BackButton href={backHref} label={backLabel} />
        </div>
      )}
      
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          {description && (
            <p className="mt-1 text-sm text-gray-600">{description}</p>
          )}
        </div>
        
        {actions && (
          <div className="flex items-center space-x-3">
            {actions}
          </div>
        )}
      </div>
    </div>
  )
}