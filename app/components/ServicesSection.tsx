'use client';

export default function ServicesSection() {
  const services = [
    {
      id: 1,
      title: 'UI/UX Design',
      description:
        'Beautiful, intuitive interfaces that users love. We craft experiences that balance aesthetics with functionality.',
      icon: '🎨',
      color: 'from-purple-400 to-purple-600',
    },
    {
      id: 2,
      title: 'Web Development',
      description:
        'Modern, fast, and scalable web applications built with cutting-edge technologies and best practices.',
      icon: '💻',
      color: 'from-blue-400 to-blue-600',
    },
    {
      id: 3,
      title: 'Branding',
      description:
        'Complete brand identity design that tells your story and connects with your target audience.',
      icon: '✨',
      color: 'from-pink-400 to-pink-600',
    },
    {
      id: 4,
      title: 'Digital Marketing',
      description:
        'Strategic marketing solutions that boost your online presence and drive meaningful engagement.',
      icon: '📈',
      color: 'from-orange-400 to-orange-600',
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive solutions designed to elevate your brand and business
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="group relative h-full animate-slide-in-up hover-scale"
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {/* Card Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl transform group-hover:scale-105 transition-transform duration-300"></div>

              {/* Card Content */}
              <div className="relative p-8 h-full flex flex-col">
                {/* Icon Container */}
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center text-3xl mb-4 group-hover:shadow-lg transition-shadow duration-300`}
                >
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 flex-grow mb-4">
                  {service.description}
                </p>

                {/* Learn More Link */}
                <a
                  href="#contact"
                  className="text-purple-600 font-semibold hover:text-purple-700 flex items-center gap-2 group"
                >
                  Learn more
                  <span className="transform group-hover:translate-x-2 transition-transform">→</span>
                </a>
              </div>

              {/* Border */}
              <div className="absolute inset-0 rounded-2xl border border-gray-200 group-hover:border-purple-300 transition-colors"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
