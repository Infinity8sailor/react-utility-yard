import { SharinganSpinner } from 'sharingan-spinners';
export interface SpinnerProps {
  /** Size preset */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Custom class name for the wrapper */
  className?: string;
  /** Variant of the spinner */
  variant?: 'circle' | 'dots' | 'orbit' | 'bars' | 'pulse-ring' | 'organic' | 'sharingan-1' | 'sharingan-2' | 'sharingan' | 'mangekyou-itachi' | 'mangekyou-sasuke' | 'mangekyou-obito' | 'mangekyou-kakashi' | 'mangekyou-madara' | 'mangekyou-shisui' | 'mangekyou-izuna' | 'mangekyou-fugaku' | 'mangekyou-indra' | 'mangekyou-naori' | 'mangekyou-naka' | 'mangekyou-rai' | 'mangekyou-shin' | 'mangekyou-baru' | 'mangekyou-madara-eternal' | 'mangekyou-sasuke-eternal' | 'mangekyou-sarada' | 'mangekyou-hikari' | 'rinnegan' | 'sharingan-evolve-1-to-2' | 'sharingan-evolve-2-to-3' | 'sharingan-evolve-3-to-mangekyou' | 'sharingan-evolve-obito-2-to-mangekyou';

  // Legacy compat
  /** @deprecated Use `size` */
  state?: boolean;
}

export function Spinner({
  variant = 'circle',
  size = 'md',
  className = '',
  state,
}: SpinnerProps) {
  // Legacy: hide if state is explicitly false
  if (state === false) return null;

  const sizeMap: Record<string, number> = { xs: 12, sm: 16, md: 24, lg: 32 };
  const currentSize = typeof size === 'number' ? size : sizeMap[size] || 24;

  if (variant === 'organic') {
    return (
      <span 
        className={`ruy-spinner ruy-spinner-organic ruy-spinner-${size} ${className}`} 
        role="status" 
        aria-label="Loading"
        style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: currentSize, height: currentSize }}
      >
        <span className="ruy-blob a" />
        <span className="ruy-blob b" />
      </span>
    );
  }

  if (variant === 'orbit') {
    return (
      <span 
        className={`ruy-spinner ruy-spinner-orbit ruy-spinner-${size} ${className}`} 
        role="status" 
        aria-label="Loading"
        style={{ position: 'relative', display: 'inline-block', width: currentSize, height: currentSize }}
      >
        <span className="ruy-spinner-dot-orbit" />
        <span className="ruy-spinner-dot-orbit" />
      </span>
    );
  }

  if (variant === 'bars') {
    return (
      <span 
        className={`ruy-spinner ruy-spinner-bars ruy-spinner-${size} ${className}`} 
        role="status" 
        aria-label="Loading"
        style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'space-between', padding: '10%', width: currentSize, height: currentSize }}
      >
        <span className="ruy-spinner-bar" />
        <span className="ruy-spinner-bar" />
        <span className="ruy-spinner-bar" />
      </span>
    );
  }

  if (variant === 'pulse-ring') {
    return (
      <span 
        className={`ruy-spinner ruy-spinner-pulse-ring ruy-spinner-${size} ${className}`} 
        role="status" 
        aria-label="Loading"
        style={{ position: 'relative', display: 'inline-block', width: currentSize, height: currentSize }}
      />
    );
  }

  
  if (variant.startsWith('sharingan') || variant.startsWith('mangekyou') || variant === 'rinnegan') {
    // Dynamically delegate to the external package
    
    return <SharinganSpinner variant={variant as any} size={size} className={className} />;
  }

  if (variant === 'dots') {
    return (
      <span className={`ruy-spinner-dots ${className}`} role="status" aria-label="Loading">
        <span className="ruy-spinner-dot" />
        <span className="ruy-spinner-dot" />
        <span className="ruy-spinner-dot" />
      </span>
    );
  }

  return (
    <span className={`ruy-spinner ruy-spinner-${size} ${className}`} role="status" aria-label="Loading">
      <span className="ruy-spinner-circle" />
    </span>
  );
}

/** @deprecated Use `Spinner` instead */
export const Loading = Spinner;

