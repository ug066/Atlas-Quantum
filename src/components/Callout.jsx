import Icon from './Icons.jsx'

export default function Callout({ variant = 'info', children }) {
  const isCaution = variant === 'caution'
  return (
    <div className={`callout${isCaution ? '' : ' callout-info'}`}>
      <Icon name={isCaution ? 'alert' : 'info'} size={20} />
      <div>{children}</div>
    </div>
  )
}
