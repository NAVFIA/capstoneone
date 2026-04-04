// src/components/Badge.jsx
export function Badge({ variant = 'default', children, className = '' }) {
  const variants = {
    default: 'bg-gray-100 text-gray-800',
    eco: 'bg-green-100 text-green-800',
    cultural: 'bg-purple-100 text-purple-800',
  };

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}