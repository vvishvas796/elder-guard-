import React, { useState } from 'react';
import {
  AlertTriangle,
  HeartPulse,
  Compass,
  ShieldAlert,
  Bot,
  Users2,
  Sparkles,
  ArrowRight,
  CheckCircle,
  Clock,
  MapPin,
  PhoneCall,
  Activity,
  ChevronRight
} from 'lucide-react';

interface FeaturesSectionProps {
  onSelectFeature: (featureKey: string) => void;
  seniorMode: boolean;
}

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({
  onSelectFeature,
  seniorMode,
}) => {
  const [activeTab, setActiveTab] = useState<string>('all');

  const features = [
    {
      id: 'emergency-hub',
      icon: AlertTriangle,
      tag: 'Critical Safety',
      title: 'Emergency Hub',
      description: 'One-tap SOS, fall detection, and emergency alerts.',
      details: 'Instant multi-path alert dispatch to emergency services, family caregivers, and neighbors with precise GPS coordinates and emergency medical summary.',
      bulletPoints: ['Sub-second SOS trigger with 5s cancel buffer', 'Automatic AI fall detection via accelerometer', 'Direct 911 & Caregiver VoIP conference bridge'],
      badgeColor: 'rose',
    },
    {
      id: 'health-manager',
      icon: HeartPulse,
      tag: 'Clinical Care',
      title: 'Health Manager',
      description: 'Medication reminders, vital tracking, and health dashboard.',
      details: 'Complete medication schedule with visual pill identification, smart dose confirmation, and connected Bluetooth vitals (Blood Pressure, Glucose, O2).',
      bulletPoints: ['Personalized audio & visual medication reminders', 'Adherence logs exported directly to doctor EMR', 'Vital threshold alerts for early clinical intervention'],
      badgeColor: 'teal',
    },
    {
      id: 'safety-intelligence',
      icon: Compass,
      tag: 'Location & Routine',
      title: 'Safety Intelligence',
      description: 'Geofencing, wandering alerts, and night safety mode.',
      details: 'Gentle, privacy-preserving routine monitoring that respects dignity while detecting wandering, uncharacteristic night motion, or extended inactivity.',
      bulletPoints: ['Safe neighborhood zones with friendly boundary notices', 'Night safety motion & lighting integration', 'Battery & device health proactive alerts'],
      badgeColor: 'blue',
    },
    {
      id: 'scam-shield',
      icon: ShieldAlert,
      tag: 'AI Fraud Protection',
      title: 'Scam Shield',
      description: 'AI-assisted detection of suspicious calls and messages.',
      details: 'Real-time on-device call screening that intercepts fraudulent Medicare scams, fake utility warnings, and urgent wire requests before they cause financial harm.',
      bulletPoints: ['Deep-learning conversational scam analysis', 'Automatic silent blocking of known fraudulent robocalls', 'Instant caregiver alert when a suspicious caller engages'],
      badgeColor: 'amber',
    },
    {
      id: 'ai-companion',
      icon: Bot,
      tag: 'Mental Wellness',
      title: 'AI Companion',
      description: 'Voice-first wellness check-ins, cognitive activities, and daily support.',
      details: 'Warm, conversational AI that checks in each morning, plays gentle memory games, reads daily news summaries, and provides uplifting social interaction.',
      bulletPoints: ['Natural voice-first conversation without keyboard need', 'Engaging trivia, word associations, and brain fitness', 'Mood and cognitive trend tracking for early indicators'],
      badgeColor: 'indigo',
    },
    {
      id: 'family-circle',
      icon: Users2,
      tag: 'Connection',
      title: 'Family Circle',
      description: 'Private updates, video calls, and caregiver coordination.',
      details: 'A private, joyful family feed where children and grandchildren share photos, leave voice notes, and coordinate care schedules without chaotic group chats.',
      bulletPoints: ['One-tap simplified high-def video calling', 'Shared photo stream displayed on senior tablet frame', 'Caregiver task handoffs and appointment coordination'],
      badgeColor: 'teal',
    },
  ];

  return (
    <section id="features" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            Comprehensive Senior Defense
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-['Outfit',sans-serif]">
            Everything You Need for Safer Senior Living
          </h2>
          <p className={`text-slate-600 mt-4 leading-relaxed ${seniorMode ? 'text-xl font-medium' : 'text-base sm:text-lg'}`}>
            Explore our six foundational pillars designed to keep seniors safe, empowered, and socially connected while keeping caregivers informed.
          </p>
        </div>

        {/* 6 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.id}
                id={`feature-card-${feat.id}`}
                onClick={() => onSelectFeature(feat.id)}
                className="group bg-slate-50/70 hover:bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 hover:border-teal-400/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  {/* Top Bar: Icon & Tag */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-13 h-13 rounded-2xl bg-white border border-slate-200 text-teal-700 group-hover:bg-teal-600 group-hover:text-white group-hover:scale-105 flex items-center justify-center transition-all shadow-2xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 bg-white px-2.5 py-1 rounded-full border border-slate-200">
                      {feat.tag}
                    </span>
                  </div>

                  {/* Title & Short Desc */}
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight group-hover:text-teal-700 transition-colors font-['Outfit',sans-serif]">
                    {feat.title}
                  </h3>
                  <p className="text-slate-800 font-medium text-sm mt-1 mb-3">
                    {feat.description}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {feat.details}
                  </p>

                  {/* Bullet points */}
                  <div className="mt-4 pt-4 border-t border-slate-200/80 space-y-2">
                    {feat.bulletPoints.map((bp, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                        <span>{bp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Interactive Trigger Link */}
                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between text-xs font-bold text-teal-700 group-hover:text-teal-900">
                  <span>Interactive Simulator</span>
                  <div className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>Try Feature</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
