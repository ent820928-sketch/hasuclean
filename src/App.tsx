import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import KeyFeatures from './components/KeyFeatures';
import ServicesSection from './components/ServicesSection';
import WhyUsSection from './components/WhyUsSection';
import EstimateSimulator from './components/EstimateSimulator';
import ProcessSection from './components/ProcessSection';
import AppointmentTracker from './components/AppointmentTracker';
import SuccessModal from './components/SuccessModal';
import Footer from './components/Footer';
import BubbleBackground from './components/BubbleBackground';
import { Appointment } from './types';

const STORAGE_KEY = 'hasuclean24_bookings_v2';

export default function App() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  
  // Custom Modal Overlay States
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalContent, setModalContent] = useState('');

  // 1. Initial Load of appointments from client-side localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setAppointments(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load appointments from localStorage', e);
    }
  }, []);

  // 2. Persist appointments on change
  const saveAppointments = (updated: Appointment[]) => {
    setAppointments(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save appointments to localStorage', e);
    }
  };

  // Add Appointment
  const handleAddAppointment = (newApp: Appointment) => {
    const updated = [newApp, ...appointments];
    saveAppointments(updated);

    // Render beautiful confirmation details inside custom HTML modal
    const servicesText = newApp.services.map(s => `<span class="text-sky-500 font-extrabold">#${s}</span>`).join(' ');
    
    setModalTitle('방문 예약 접수 완료! 🎉');
    setModalContent(`
      <div>
        <p class="mb-3 font-semibold text-slate-700">작성하신 예약 정보가 하수클린24 관제실로 안전하게 전송되었습니다.</p>
        <div class="mt-2 text-xs text-slate-600 space-y-1.5 bg-sky-50/50 p-3 rounded-xl border border-sky-100">
          <p><span class="text-slate-400 font-medium">● 접수항목:</span> ${servicesText}</p>
          <p><span class="text-slate-400 font-medium">● 신청자:</span> <span class="text-slate-900 font-bold">${newApp.name} 고객님</span></p>
          <p><span class="text-slate-400 font-medium">● 거주지:</span> <span class="text-slate-900 font-bold">${newApp.location}</span></p>
          <p><span class="text-slate-400 font-medium">● 연락처:</span> <span class="text-slate-900 font-bold">${newApp.phone}</span></p>
          <p><span class="text-slate-400 font-medium">● 희망일:</span> <span class="text-amber-600 font-black">${newApp.preferredTime}</span></p>
        </div>
        <p class="mt-4 text-xs font-semibold text-sky-600">
          🚨 담당 권역 엔지니어가 접수정보를 검토하여 곧바로 방문 협의를 위해 상기 번호로 무상 전화를 드립니다! (출장비 0원)
        </p>
      </div>
    `);
    setModalOpen(true);

    // Scroll to tracker section smoothly so their booking is instantly visible!
    setTimeout(() => {
      const trackerEl = document.getElementById('tracker');
      if (trackerEl) {
        trackerEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 500);
  };

  // Remove Appointment
  const handleDeleteAppointment = (id: string) => {
    const confirmed = window.confirm('진짜로 무료 출동/교체 예약을 취소하시겠습니까?');
    if (confirmed) {
      const updated = appointments.filter((app) => app.id !== id);
      saveAppointments(updated);
      
      setModalTitle('취소 성공! 🌊');
      setModalContent('<p class="font-bold text-slate-600 text-center py-2">예약 정보가 안정적으로 안전하게 폐기 취소 처리되었습니다.</p>');
      setModalOpen(true);
    }
  };

  // Trigger when they click a card above
  const handleSelectServiceFromCard = (serviceName: string) => {
    setSelectedService(serviceName);
  };

  // Form scroll trigger from footer/hero elements
  const handleScrollToEstimateForm = () => {
    const el = document.getElementById('estimate');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col font-jua select-none antialiased text-slate-800">
      
      {/* Absolute Dynamic Bubbles Layer in background */}
      <div className="relative w-full overflow-hidden">
        <BubbleBackground />
        
        {/* Navigation Header */}
        <Header />

        {/* Hero Banner Section */}
        <Hero onEstimateClick={handleScrollToEstimateForm} />

        {/* Key trust components */}
        <KeyFeatures />
      </div>

      {/* Services Cards lists */}
      <ServicesSection onSelectService={handleSelectServiceFromCard} />

      {/* Endorsement and Pledges */}
      <WhyUsSection />

      {/* Interactive Booking simulator with cost calculations */}
      <EstimateSimulator 
        onAddAppointment={handleAddAppointment}
        selectedServiceFromAbove={selectedService}
        clearSelectedService={() => setSelectedService(null)}
      />

      {/* Operational flowchart timeline */}
      <ProcessSection />

      {/* Real-time browser status list */}
      <AppointmentTracker 
        appointments={appointments}
        onDelete={handleDeleteAppointment}
        onRefresh={() => {}}
      />

      {/* Brand footer and smart responsive quickbars */}
      <Footer onEstimateClick={handleScrollToEstimateForm} />

      {/* Dynamic Success alerts modal dialog */}
      <SuccessModal 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalTitle}
        content={modalContent}
      />
    </div>
  );
}
