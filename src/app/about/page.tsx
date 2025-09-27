'use client';

import { Shield, Brain, Zap, Users, Award, Globe } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-[var(--background)] p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">About RockfallAI</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Advanced AI-powered rockfall risk monitoring and prediction platform
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-[var(--card-bg)] rounded-2xl p-8 border border-[var(--border)] mb-8">
          <h2 className="text-2xl font-semibold text-white mb-4">Our Mission</h2>
          <p className="text-gray-300 leading-relaxed">
            RockfallAI is dedicated to preventing rockfall disasters through cutting-edge artificial intelligence 
            and real-time monitoring. We combine advanced machine learning algorithms with comprehensive sensor 
            data to provide accurate, actionable risk assessments that save lives and protect infrastructure.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)]">
            <div className="w-12 h-12 bg-[var(--accent)] rounded-lg flex items-center justify-center mb-4">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">AI-Powered Analysis</h3>
            <p className="text-gray-300 text-sm">
              Advanced machine learning models analyze multiple risk factors in real-time to predict potential rockfall events.
            </p>
          </div>

          <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)]">
            <div className="w-12 h-12 bg-[var(--accent)] rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Real-time Monitoring</h3>
            <p className="text-gray-300 text-sm">
              24/7 continuous monitoring with instant alerts and notifications when risk levels change.
            </p>
          </div>

          <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)]">
            <div className="w-12 h-12 bg-[var(--accent)] rounded-lg flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Predictive Safety</h3>
            <p className="text-gray-300 text-sm">
              Proactive risk assessment helps prevent disasters before they occur, protecting lives and property.
            </p>
          </div>

          <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)]">
            <div className="w-12 h-12 bg-[var(--accent)] rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Expert Team</h3>
            <p className="text-gray-300 text-sm">
              Geologists, engineers, and AI specialists working together to deliver the most accurate risk assessments.
            </p>
          </div>

          <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)]">
            <div className="w-12 h-12 bg-[var(--accent)] rounded-lg flex items-center justify-center mb-4">
              <Award className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Proven Accuracy</h3>
            <p className="text-gray-300 text-sm">
              99.9% accuracy rate in risk prediction with continuous model improvement and validation.
            </p>
          </div>

          <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border)]">
            <div className="w-12 h-12 bg-[var(--accent)] rounded-lg flex items-center justify-center mb-4">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Global Impact</h3>
            <p className="text-gray-300 text-sm">
              Protecting infrastructure and communities worldwide with scalable, reliable monitoring solutions.
            </p>
          </div>
        </div>

        {/* Technology Section */}
        <div className="bg-[var(--card-bg)] rounded-2xl p-8 border border-[var(--border)] mb-8">
          <h2 className="text-2xl font-semibold text-white mb-6">Technology Stack</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">AI & Machine Learning</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Deep neural networks for pattern recognition</li>
                <li>• Time series analysis for trend prediction</li>
                <li>• Ensemble methods for improved accuracy</li>
                <li>• Real-time model adaptation</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Sensor Technology</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• High-precision vibration sensors</li>
                <li>• Weather monitoring stations</li>
                <li>• Soil moisture detectors</li>
                <li>• Temperature and humidity sensors</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-[var(--accent)] to-[var(--border)] rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-semibold text-white mb-8 text-center">Our Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-white mb-2">500+</div>
              <div className="text-white/80">Sites Monitored</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">99.9%</div>
              <div className="text-white/80">Accuracy Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">24/7</div>
              <div className="text-white/80">Monitoring</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-2">&lt;1s</div>
              <div className="text-white/80">Response Time</div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-[var(--card-bg)] rounded-2xl p-8 border border-[var(--border)]">
          <h2 className="text-2xl font-semibold text-white mb-4">Get in Touch</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Contact Information</h3>
              <div className="space-y-3 text-gray-300">
                <p>📧 contact@rockfallai.com</p>
                <p>📞 +1 (555) 123-4567</p>
                <p>🏢 123 AI Street, Tech City, TC 12345</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Support</h3>
              <div className="space-y-3 text-gray-300">
                <p>🕒 24/7 Technical Support</p>
                <p>📚 Comprehensive Documentation</p>
                <p>🎓 Training & Certification</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
