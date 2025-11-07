import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-linear-to-r from-blue-600 to-blue-800 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="container mx-auto px-4 py-20 md:py-28 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Terms & <span className="text-blue-200">Conditions</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100">
              Important information about using our platform
            </p>
            <p className="text-sm text-blue-200 mt-4">
              Last Updated: November 7, 2025
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-16 container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Introduction */}
          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mb-12">
            <p className="text-gray-800 leading-relaxed">
              Welcome to InfraTech. By accessing or using our platform, you agree to be bound by these Terms and Conditions. 
              Please read them carefully before using our services to connect buyers with dealerships, contractors, and builders 
              for infrastructure and construction projects.
            </p>
          </div>

          {/* 1. Acceptance of Terms */}
          <div className="mb-12">
            <div className="flex items-start mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mr-4">
                <span className="text-blue-600 font-bold text-xl">1</span>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Acceptance of Terms
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    By creating an account, browsing projects, or engaging with any services on InfraTech, you acknowledge 
                    that you have read, understood, and agree to be bound by these Terms and Conditions, as well as our 
                    Privacy Policy.
                  </p>
                  <p>
                    If you do not agree with any part of these terms, you must not use our platform or services.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Definitions */}
          <div className="mb-12">
            <div className="flex items-start mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mr-4">
                <span className="text-blue-600 font-bold text-xl">2</span>
              </div>
              <div className="w-full">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Definitions
                </h2>
                <div className="bg-white p-6 rounded-xl shadow-md space-y-4 text-gray-700">
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Platform:</p>
                    <p>The InfraTech website, mobile applications, and all related services.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Users:</p>
                    <p>Any individual or entity accessing or using the Platform, including Buyers and Service Providers.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Buyers:</p>
                    <p>Users seeking to hire contractors, builders, or purchase materials for construction projects.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Service Providers:</p>
                    <p>Contractors, builders, dealerships, and other professionals offering construction-related services.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Projects:</p>
                    <p>Infrastructure, commercial, or residential construction initiatives listed on the Platform.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. User Accounts */}
          <div className="mb-12">
            <div className="flex items-start mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mr-4">
                <span className="text-blue-600 font-bold text-xl">3</span>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  User Accounts
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <h3 className="font-semibold text-gray-900 text-lg">3.1 Account Registration</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>You must provide accurate, complete, and current information during registration</li>
                    <li>You are responsible for maintaining the confidentiality of your account credentials</li>
                    <li>You must be at least 18 years old or the age of majority in your jurisdiction</li>
                    <li>Business accounts must be registered by authorized representatives</li>
                  </ul>

                  <h3 className="font-semibold text-gray-900 text-lg mt-6">3.2 Account Security</h3>
                  <p>
                    You are solely responsible for all activities that occur under your account. Notify us immediately 
                    of any unauthorized use or security breach.
                  </p>

                  <h3 className="font-semibold text-gray-900 text-lg mt-6">3.3 Account Termination</h3>
                  <p>
                    We reserve the right to suspend or terminate accounts that violate these terms, engage in fraudulent 
                    activity, or pose risks to other users or the platform's integrity.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Platform Services */}
          <div className="mb-12">
            <div className="flex items-start mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mr-4">
                <span className="text-blue-600 font-bold text-xl">4</span>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Platform Services
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <h3 className="font-semibold text-gray-900 text-lg">4.1 Marketplace Services</h3>
                  <p>
                    InfraTech provides a marketplace connecting Buyers with Service Providers for:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Infrastructure projects (roads, bridges, highways)</li>
                    <li>Commercial buildings and developments</li>
                    <li>Residential construction and homes</li>
                    <li>Material procurement and dealership services</li>
                  </ul>

                  <h3 className="font-semibold text-gray-900 text-lg mt-6">4.2 Platform Role</h3>
                  <p>
                    InfraTech acts as an intermediary platform. We do not:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Directly provide construction or contracting services</li>
                    <li>Guarantee the quality, safety, or legality of services provided</li>
                    <li>Act as an employer or agent of Service Providers</li>
                    <li>Control the performance of projects or contracts</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 5. User Responsibilities */}
          <div className="mb-12">
            <div className="flex items-start mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mr-4">
                <span className="text-blue-600 font-bold text-xl">5</span>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  User Responsibilities
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <h3 className="font-semibold text-gray-900 text-lg">5.1 For Buyers</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Provide accurate project requirements and specifications</li>
                    <li>Verify credentials and qualifications of Service Providers</li>
                    <li>Obtain necessary permits, licenses, and approvals for projects</li>
                    <li>Ensure adequate budget and funding for projects</li>
                    <li>Communicate clearly and professionally with Service Providers</li>
                  </ul>

                  <h3 className="font-semibold text-gray-900 text-lg mt-6">5.2 For Service Providers</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Maintain valid licenses, certifications, and insurance</li>
                    <li>Provide accurate information about capabilities and experience</li>
                    <li>Honor quoted prices and timelines in good faith</li>
                    <li>Comply with all applicable laws, regulations, and building codes</li>
                    <li>Deliver services with professional standards and quality</li>
                    <li>Maintain workplace safety and environmental compliance</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 6. Prohibited Activities */}
          <div className="mb-12">
            <div className="flex items-start mb-6">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center shrink-0 mr-4">
                <span className="text-red-600 font-bold text-xl">6</span>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Prohibited Activities
                </h2>
                <div className="bg-red-50 border border-red-200 p-6 rounded-xl">
                  <p className="text-gray-800 mb-4 font-semibold">Users must not:</p>
                  <ul className="list-disc pl-6 space-y-2 text-gray-700">
                    <li>Provide false, misleading, or fraudulent information</li>
                    <li>Engage in bid manipulation or price fixing</li>
                    <li>Circumvent the platform to avoid fees or obligations</li>
                    <li>Use the platform for illegal activities or unlicensed work</li>
                    <li>Harass, threaten, or discriminate against other users</li>
                    <li>Post inappropriate, offensive, or copyrighted content</li>
                    <li>Scrape data or use automated systems without authorization</li>
                    <li>Impersonate others or misrepresent affiliations</li>
                    <li>Interfere with platform security or functionality</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 7. Payment Terms */}
          <div className="mb-12">
            <div className="flex items-start mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mr-4">
                <span className="text-blue-600 font-bold text-xl">7</span>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Payment Terms
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <h3 className="font-semibold text-gray-900 text-lg">7.1 Platform Fees</h3>
                  <p>
                    InfraTech may charge fees for certain services, including but not limited to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Premium listings and featured placement</li>
                    <li>Service provider subscriptions</li>
                    <li>Transaction processing fees</li>
                    <li>Additional platform features and tools</li>
                  </ul>

                  <h3 className="font-semibold text-gray-900 text-lg mt-6">7.2 Direct Payments</h3>
                  <p>
                    Payments between Buyers and Service Providers for projects are handled directly between parties. 
                    InfraTech is not responsible for payment disputes, delays, or defaults in project contracts.
                  </p>

                  <h3 className="font-semibold text-gray-900 text-lg mt-6">7.3 Refund Policy</h3>
                  <p>
                    Platform fees are generally non-refundable unless otherwise specified. Refund requests must be 
                    submitted within 30 days with valid justification.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 8. Intellectual Property */}
          <div className="mb-12">
            <div className="flex items-start mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mr-4">
                <span className="text-blue-600 font-bold text-xl">8</span>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Intellectual Property
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    All content on the InfraTech platform, including logos, designs, text, graphics, software, and 
                    functionality, is owned by InfraTech or its licensors and protected by copyright, trademark, and 
                    other intellectual property laws.
                  </p>
                  <p>
                    You retain ownership of content you submit (project descriptions, photos, documents), but grant 
                    InfraTech a license to use, display, and distribute such content for platform operations and marketing.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 9. Disclaimers */}
          <div className="mb-12">
            <div className="flex items-start mb-6">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center shrink-0 mr-4">
                <span className="text-yellow-600 font-bold text-xl">9</span>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Disclaimers & Limitations
                </h2>
                <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-xl space-y-4 text-gray-700">
                  <h3 className="font-semibold text-gray-900 text-lg">9.1 No Warranty</h3>
                  <p>
                    The platform is provided "AS IS" without warranties of any kind. We do not guarantee:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Uninterrupted or error-free service</li>
                    <li>Accuracy or reliability of user-provided information</li>
                    <li>Quality, safety, or legality of services rendered</li>
                    <li>Successful completion of any project or transaction</li>
                  </ul>

                  <h3 className="font-semibold text-gray-900 text-lg mt-6">9.2 Verification</h3>
                  <p>
                    While we may implement verification processes for Service Providers, we do not guarantee the 
                    accuracy of credentials, licenses, or capabilities. Users must conduct their own due diligence.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 10. Limitation of Liability */}
          <div className="mb-12">
            <div className="flex items-start mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mr-4">
                <span className="text-blue-600 font-bold text-xl">10</span>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Limitation of Liability
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p className="font-semibold text-gray-900">
                    TO THE MAXIMUM EXTENT PERMITTED BY LAW:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      InfraTech shall not be liable for any indirect, incidental, special, consequential, or punitive 
                      damages arising from your use of the platform
                    </li>
                    <li>
                      Our total liability for any claim shall not exceed the amount you paid to InfraTech in the 12 
                      months preceding the claim
                    </li>
                    <li>
                      We are not liable for damages resulting from: project delays, cost overruns, defective work, 
                      safety incidents, contractual disputes, or third-party actions
                    </li>
                    <li>
                      Users agree to indemnify InfraTech against claims arising from their use of the platform or 
                      violation of these terms
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 11. Dispute Resolution */}
          <div className="mb-12">
            <div className="flex items-start mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mr-4">
                <span className="text-blue-600 font-bold text-xl">11</span>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Dispute Resolution
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <h3 className="font-semibold text-gray-900 text-lg">11.1 User Disputes</h3>
                  <p>
                    Disputes between Buyers and Service Providers regarding projects, payments, or quality are the 
                    responsibility of the involved parties. InfraTech may provide mediation assistance but is not 
                    obligated to resolve such disputes.
                  </p>

                  <h3 className="font-semibold text-gray-900 text-lg mt-6">11.2 Arbitration</h3>
                  <p>
                    Disputes with InfraTech shall be resolved through binding arbitration, except where prohibited by 
                    law. You waive the right to participate in class-action lawsuits against InfraTech.
                  </p>

                  <h3 className="font-semibold text-gray-900 text-lg mt-6">11.3 Governing Law</h3>
                  <p>
                    These terms are governed by the laws of [Your Jurisdiction], without regard to conflict of law 
                    principles.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 12. Data & Privacy */}
          <div className="mb-12">
            <div className="flex items-start mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mr-4">
                <span className="text-blue-600 font-bold text-xl">12</span>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Data & Privacy
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    Your use of InfraTech is also governed by our Privacy Policy. We collect, use, and protect your 
                    personal information as described in the Privacy Policy.
                  </p>
                  <p>
                    By using the platform, you consent to the collection and use of your information for:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Account creation and management</li>
                    <li>Connecting Buyers with Service Providers</li>
                    <li>Platform improvements and analytics</li>
                    <li>Communications and customer support</li>
                    <li>Compliance with legal obligations</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 13. Modifications */}
          <div className="mb-12">
            <div className="flex items-start mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mr-4">
                <span className="text-blue-600 font-bold text-xl">13</span>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Modifications to Terms
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    InfraTech reserves the right to modify these Terms and Conditions at any time. We will notify 
                    users of material changes via email or platform notification.
                  </p>
                  <p>
                    Continued use of the platform after changes take effect constitutes acceptance of the modified 
                    terms. If you do not agree with changes, you must discontinue use of the platform.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 14. Termination */}
          <div className="mb-12">
            <div className="flex items-start mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mr-4">
                <span className="text-blue-600 font-bold text-xl">14</span>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Termination
                </h2>
                <div className="text-gray-700 leading-relaxed space-y-4">
                  <p>
                    You may terminate your account at any time by contacting support. InfraTech may suspend or 
                    terminate your access immediately, without notice, for:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Violation of these Terms and Conditions</li>
                    <li>Fraudulent or illegal activity</li>
                    <li>Harm to other users or the platform</li>
                    <li>Extended periods of inactivity</li>
                    <li>Non-payment of fees</li>
                  </ul>
                  <p className="mt-4">
                    Upon termination, your right to use the platform ceases immediately. Provisions regarding 
                    intellectual property, disclaimers, and limitations of liability survive termination.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 15. Contact Information */}
          <div className="mb-12">
            <div className="flex items-start mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mr-4">
                <span className="text-blue-600 font-bold text-xl">15</span>
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Contact Information
                </h2>
                <div className="bg-white p-6 rounded-xl shadow-lg">
                  <p className="text-gray-700 mb-4">
                    For questions, concerns, or support regarding these Terms and Conditions, please contact us:
                  </p>
                  <div className="space-y-3 text-gray-700">
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-blue-600 mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span>legal@infratech.com</span>
                    </div>
                    <div className="flex items-center">
                      <svg className="w-5 h-5 text-blue-600 mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span>+1 (555) 123-4567</span>
                    </div>
                    <div className="flex items-start">
                      <svg className="w-5 h-5 text-blue-600 mr-3 shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>InfraTech Legal Department<br />123 Construction Blvd, Suite 500<br />Your City, State 12345</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Acceptance Footer */}
          <div className="bg-linear-to-r from-blue-600 to-blue-800 text-white p-8 rounded-xl shadow-xl">
            <h3 className="text-2xl font-bold mb-4 text-center">
              By using InfraTech, you acknowledge that you have read and agree to these Terms and Conditions
            </h3>
            <p className="text-blue-100 text-center mb-6">
              Thank you for being part of our infrastructure marketplace community
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/contact" 
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all text-center"
              >
                Contact Support
              </Link>
              <Link 
                href="/" 
                className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-all border-2 border-white/30 text-center"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
