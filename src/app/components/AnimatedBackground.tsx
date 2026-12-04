const AnimatedBackground = () => {
  return (
    <>
      {/* Optimized Animated Background - Reduced effects for better performance */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Static Gradient Mesh */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-100/60 via-transparent to-gold-100/40"></div>
        
        {/* Simplified Grid - No animation */}
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(14, 23, 38, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(14, 23, 38, 0.035) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}></div>

        {/* Reduced Floating Orbs - Only 2 main orbs with CSS animation */}
        <div 
          className="absolute top-1/4 -left-20 w-60 h-60 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full animate-float"
          style={{ background: 'radial-gradient(circle, rgba(221, 231, 252, 0.75) 0%, rgba(239, 244, 254, 0.35) 45%, rgba(239, 244, 254, 0) 70%)' }}
        ></div>
        <div 
          className="absolute bottom-1/4 -right-20 w-60 h-60 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full animate-float-delayed"
          style={{ animationDelay: '5s', background: 'radial-gradient(circle, rgba(245, 232, 204, 0.6) 0%, rgba(221, 231, 252, 0.3) 45%, rgba(221, 231, 252, 0) 70%)' }}
        ></div>
      </div>
    </>
  )
}

export default AnimatedBackground
