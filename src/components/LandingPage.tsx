import { GraduationCap, CheckCircle, Users, Sparkles, TrendingUp, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900 text-lg">Victoria University</h1>
              <p className="text-xs text-gray-600">Academic Management System</p>
            </div>
          </div>
          <button
            onClick={onGetStarted}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors"
          >
            Log In
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm mb-6">
            <CheckCircle className="w-4 h-4" />
            <span>Trusted by Victoria University Students and Supervisors</span>
          </div>
          
          <h2 className="text-gray-900 mb-6">
            Final Year Project Management<br />and Assessment
          </h2>
          
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            A unified platform for managing final year projects, student progress,<br />
            feedback, and assessment.
          </p>
          
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={onGetStarted}
              className="flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors shadow-lg shadow-blue-200"
            >
              <span className="text-lg">Get Started</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Supporting Description */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
          <p className="text-gray-700 text-center text-lg leading-relaxed">
            This platform supports students and supervisors throughout the entire final year project lifecycle, 
            including session-based activities, iterative feedback, AI-assisted reviews, and final evaluations. 
            Our system ensures transparency, accountability, and continuous improvement at every stage of the project journey.
          </p>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h3 className="text-gray-900 mb-3">Platform Features</h3>
          <p className="text-gray-600">
            Everything you need to successfully manage and assess final year projects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Feature Card 1 */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <CheckCircle className="w-6 h-6 text-blue-600" />
            </div>
            <h4 className="text-gray-900 mb-3">Structured Project Sessions</h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              Manage projects across defined sessions with clear planning, progress tracking, and reflection milestones.
            </p>
          </div>

          {/* Feature Card 2 */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <h4 className="text-gray-900 mb-3">Individual and Group Accountability</h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              Ensure fair assessment with individual submissions and contributions, even in group-based projects.
            </p>
          </div>

          {/* Feature Card 3 */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-purple-600" />
            </div>
            <h4 className="text-gray-900 mb-3">AI-Assisted Feedback</h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              Receive timely, consistent, and constructive feedback powered by intelligent agents and supervisor expertise.
            </p>
          </div>

          {/* Feature Card 4 */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-indigo-600" />
            </div>
            <h4 className="text-gray-900 mb-3">Transparent Assessment</h4>
            <p className="text-sm text-gray-600 leading-relaxed">
              Support session-level and final evaluations with clear evidence, justification, and full auditability.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-12 text-center text-white">
          <h3 className="text-white mb-4">Ready to Transform Your Project Management?</h3>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Join students and supervisors using our platform to streamline project workflows, 
            enhance collaboration, and achieve better outcomes.
          </p>
          <button
            onClick={onGetStarted}
            className="px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-gray-50 active:bg-gray-100 transition-colors shadow-lg"
          >
            <span className="text-lg">Access the Platform</span>
          </button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white rounded-xl border border-gray-200 p-8">
            <div className="text-4xl text-blue-600 mb-2">11</div>
            <div className="text-gray-600">Project Sessions</div>
            <p className="text-xs text-gray-500 mt-2">Structured milestones</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-8">
            <div className="text-4xl text-green-600 mb-2">3</div>
            <div className="text-gray-600">Revision Rounds</div>
            <p className="text-xs text-gray-500 mt-2">Iterative improvement</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-8">
            <div className="text-4xl text-purple-600 mb-2">100%</div>
            <div className="text-gray-600">Transparent</div>
            <p className="text-xs text-gray-500 mt-2">Complete audit trail</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-gray-900" />
              </div>
              <div className="text-left">
                <div className="text-white">Victoria University</div>
                <div className="text-sm text-gray-400">Academic Excellence</div>
              </div>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-gray-400 text-sm">
                © 2025 Victoria University – Final Year Project Management System
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Supporting students and supervisors in achieving academic excellence
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
