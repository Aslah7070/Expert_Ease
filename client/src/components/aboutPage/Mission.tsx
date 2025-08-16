

const Mission = () => {
  return (
   <div className="mb-24 animate-in">
  <div className="text-center mb-16">
    <h2 className="text-4xl lg:text-5xl font-extrabold text-foreground mb-4">
      Our Mission & Values
    </h2>
    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
      At ExpertEase, our guiding principles shape how we connect users with top-tier expertise—securely, efficiently, and empathetically.
    </p>
  </div>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
    {[
      {
        title: "Accessibility",
        description: "Expert advice available anytime, anywhere through seamless video calls and chats.",
        icon: (
          <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0-.656-.126-1.283-.356-1.857l-3-7h-4v16h4l3-7.143A3.995 3.995 0 0112 11z" />
          </svg>
        ),
      },
      {
        title: "Trust & Security",
        description: "End-to-end encrypted calls and a vetted expert directory elevate confidence and reliability.",
        icon: (
          <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c3.866 0 7-1.79 7-4V5a4 4 0 00-8 0v2c0 2.21 3.134 4 7 4zM5 11v2a7 7 0 007 7 7 7 0 007-7v-2" />
          </svg>
        ),
      },
      {
        title: "Empowerment",
        description: "Intuitive UX, real-time chats, and file sharing—all designed to empower meaningful outcomes.",
        icon: (
          <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v12m6-6H6" />
          </svg>
        ),
      },
    ].map((item, idx) => (
      <div key={idx} className="relative bg-gradient-to-br from-primary to-secondary rounded-2xl p-8 overflow-hidden shadow-xl transition duration-300 hover:scale-105">
        <div className="absolute inset-0 opacity-10 ring-1 ring-white ring-offset-2 rounded-2xl"></div>
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="p-4 rounded-full bg-white/20 mb-4">
            {item.icon}
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
          <p className="text-white/90">{item.description}</p>
        </div>
      </div>
    ))}
  </div>
</div>


  )
}

export default Mission
