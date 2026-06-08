import React, { useState, useEffect } from 'react';
import { Search, Loader2, Calendar, ClipboardList, MapPin, CheckCircle, RefreshCw, Trash2, Milestone } from 'lucide-react';
import { Appointment } from '../types';

interface AppointmentTrackerProps {
  appointments: Appointment[];
  onDelete: (id: string) => void;
  onRefresh: () => void;
  isAdmin: boolean;
  onUpdateStatus?: (id: string, newStatus: Appointment['status']) => void;
  onUpdateMemo?: (id: string, newMemo: string) => void;
}

export default function AppointmentTracker({ 
  appointments, 
  onDelete, 
  onRefresh,
  isAdmin,
  onUpdateStatus,
  onUpdateMemo
}: AppointmentTrackerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredAppointments, setFilteredAppointments] = useState<Appointment[]>([]);
  const [searching, setSearching] = useState(false);
  const [searched, setSearched] = useState(false);

  // Mock real-time live dispatch log to give a "live business" feeling!
  const [liveLogs, setLiveLogs] = useState([
    { id: '1', loc: '서울 마포구 망원동', service: '변기 막힘', time: '10분 전', status: 'resolved' },
    { id: '2', loc: '경기 부천시 심곡동', service: '싱크대 배수구 점검', time: '25분 전', status: 'dispatched' },
    { id: '3', loc: '인천 부평구 갈산동', service: '욕실 샤워 수전 교체', time: '1시간 전', status: 'resolved' },
    { id: '4', loc: '서울 강서구 화곡동', service: '배관 초고압 세척', time: '2시간 전', status: 'resolved' },
    { id: '5', loc: '경기 수원시 인계동', service: '화장실 배수관 역류', time: '지금 출동 중', status: 'dispatched' },
  ]);

  useEffect(() => {
    setFilteredAppointments(appointments);
  }, [appointments]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearching(true);
    setSearched(true);
    
    setTimeout(() => {
      if (!searchTerm.trim()) {
        setFilteredAppointments(appointments);
      } else {
        const term = searchTerm.toLowerCase();
        const filtered = appointments.filter(
          (app) => 
            app.name.toLowerCase().includes(term) || 
            app.phone.includes(term) || 
            app.location.toLowerCase().includes(term)
        );
        setFilteredAppointments(filtered);
      }
      setSearching(false);
    }, 600);
  };

  const resetSearch = () => {
    setSearchTerm('');
    setFilteredAppointments(appointments);
    setSearched(false);
  };

  const getStatusBadge = (status: Appointment['status']) => {
    switch (status) {
      case 'pending':
        return (
          <span className="bg-sky-100 text-sky-700 px-3 py-1 rounded-full text-xs font-black flex items-center gap-1">
            <RefreshCw className="w-3 h-3 animate-spin text-sky-500" />
            접수 대기중 (긴급전달)
          </span>
        );
      case 'confirmed':
        return (
          <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-black flex items-center gap-1">
            <Calendar className="w-3 h-3 text-amber-600" />
            예약 확정완료
          </span>
        );
      case 'dispatched':
        return (
          <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-black flex items-center gap-1">
            <Loader2 className="w-3 h-3 animate-spin text-orange-500" />
            기사 출동중 🚚
          </span>
        );
      case 'resolved':
        return (
          <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-black flex items-center gap-1">
            <CheckCircle className="w-3 h-3 text-emerald-600" />
            배관 해결완료!
          </span>
        );
    }
  };

  return (
    <section id="tracker" className="bg-white py-16 scroll-mt-10 relative z-10 transition-all duration-300">
      <div className="max-w-4xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-amber-500 text-lg font-black tracking-widest block mb-2 font-mono" id="tracker-label">LIVE STATUS</span>
          <h3 className="text-3xl font-black text-slate-800">
            실시간 <span className="text-sky-500">예약 조회</span> & 출동 상황판
          </h3>
          <p className="text-sm font-bold text-slate-500 mt-2">
            방금 신청하신 무료 출동 및 맞춤 방문진단 예약의 접수 진행 상태를 즉시 확인하세요!
          </p>
          <div className="w-16 h-1.5 bg-amber-400 rounded-full mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          {/* Left Column: Live Dispatch Activity Ticker */}
          <div className="md:col-span-1 bg-sky-50/50 border-4 border-sky-100 p-5 rounded-3xl">
            <h4 className="font-black text-lg text-slate-800 mb-4 flex items-center gap-2 border-b-2 border-sky-100 pb-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              수도권 실시간 출동 통계
            </h4>

            <div className="space-y-3.5">
              {liveLogs.map((log) => (
                <div key={log.id} className="bg-white p-3.5 rounded-2xl border-2 border-sky-50 text-xs shadow-sm flex flex-col gap-1.5">
                  <div className="flex justify-between items-center">
                    <span className="font-extrabold text-slate-800 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-sky-500" />
                      {log.loc}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold">{log.time}</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-slate-500 font-black">{log.service}</span>
                    {log.status === 'resolved' ? (
                      <span className="text-emerald-600 font-black flex items-center gap-0.5">● 통수 성공</span>
                    ) : (
                      <span className="text-orange-500 font-black flex items-center gap-0.5 animate-pulse">🚚 기사출동</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            <p className="text-[10px] text-slate-400 font-bold text-center mt-4">
              하수클린24 수도권(서울·경기·인천) 연합팀 실시간 통과율 98.7%
            </p>
          </div>

          {/* Right Column: Reservation Search & Details */}
          <div className="md:col-span-2 space-y-6">
            
            {/* Search Input Box */}
            <div className="bg-slate-50 p-5 rounded-3xl border-4 border-slate-100 shadow-sm">
              <form onSubmit={handleSearch} className="flex gap-2">
                <div className="relative flex-grow">
                  <Search className="absolute left-3.5 top-3.5 text-slate-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="신청자명 또는 휴대폰 번호를 검색해 보세요!"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-white border-2 border-slate-200 focus:border-sky-400 outline-none rounded-2xl pl-11 pr-4 py-3 font-bold text-sm transition-all text-slate-800"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-sky-500 hover:bg-sky-600 text-white font-black px-5 rounded-2xl shadow-md transition-colors text-sm shrink-0 flex items-center gap-1 cursor-pointer"
                >
                  검색
                </button>
              </form>
              
              {searched && (
                <div className="mt-3 flex justify-between items-center text-xs">
                  <span className="text-slate-500 font-semibold">
                    검색 결과: <strong className="text-sky-600">{filteredAppointments.length}건</strong> 발견
                  </span>
                  <button 
                    onClick={resetSearch}
                    className="text-sky-500 hover:underline font-bold text-xs focus:outline-none"
                  >
                    전체 보기로 돌아가기 ↺
                  </button>
                </div>
              )}
            </div>

            {/* Appointment Cards */}
            {searching ? (
              <div className="text-center py-12 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                <Loader2 className="w-10 h-10 animate-spin text-sky-500 mx-auto mb-3" />
                <p className="text-slate-500 font-bold text-sm">신청 정보를 조회 중입니다...</p>
              </div>
            ) : filteredAppointments.length === 0 ? (
              <div className="text-center py-12 bg-slate-50/50 rounded-3xl border-4 border-dashed border-sky-100 px-6">
                <ClipboardList className="w-14 h-14 text-sky-200 mx-auto mb-3" />
                <h5 className="font-extrabold text-slate-800 text-lg mb-1">
                  {searched ? '검색된 예약 내역이 없습니다.' : '우리 집 예약 명단이 비어 있습니다.'}
                </h5>
                <p className="text-slate-500 text-sm font-bold mb-4">
                  {searched 
                    ? '성함 또는 전화번호를 다시 확인하시거나, 아래 폼을 통해 무료 방문 상담을 넣어보세요!' 
                    : '아래 1분 간편 방문견적 신청하기를 통해 일정을 등록하시면 여기에 실시간으로 표시됩니다.'}
                </p>
                {searched && (
                  <button 
                    onClick={resetSearch} 
                    className="bg-sky-100 hover:bg-sky-200 text-sky-600 font-extrabold px-4 py-2 rounded-xl text-xs transition-colors"
                  >
                    조회 전체 초기화
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredAppointments.map((app) => (
                  <div 
                    key={app.id} 
                    className="bg-white border-4 border-sky-100 hover:border-sky-200 rounded-3xl p-5 md:p-6 shadow-md relative transition-all"
                  >
                    {/* Status badge */}
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
                      {getStatusBadge(app.status)}
                      <span className="text-[10px] text-slate-400 font-sans font-extrabold">
                        {app.createdAt}
                      </span>
                    </div>

                    {/* Booking Core Info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 text-sm font-bold text-slate-600">
                      <div>
                        <p className="text-xs text-slate-400">신청자명</p>
                        <p className="text-slate-900 text-base">{app.name} 고객님</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">연락처</p>
                        <p className="text-slate-900 text-base">{app.phone}</p>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-xs text-slate-400">신청 위치역</p>
                        <p className="text-slate-900 text-base flex items-center gap-1">
                          <MapPin className="w-4 h-4 text-rose-500" />
                          {app.location}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 font-bold">점검 요청 문제</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {app.services.map((srv) => (
                            <span 
                              key={srv} 
                              className="bg-amber-100 text-amber-800 text-xs font-black px-2.5 py-0.5 rounded-full"
                            >
                              {srv}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">방문 희망일</p>
                        <p className="text-sky-600 text-sm font-extrabold flex items-center gap-1 mt-1">
                          <Calendar className="w-3.5 h-3.5 text-sky-500" />
                          {app.preferredTime}
                        </p>
                      </div>
                    </div>

                    {app.memo && (
                      <div className="bg-amber-50 border border-amber-200 p-3 rounded-2xl text-xs text-amber-900 font-semibold mb-4 leading-relaxed">
                        📢 <strong>하수클린24 관제실 코멘트:</strong> {app.memo}
                      </div>
                    )}

                    {/* Help Tips */}
                    <div className="bg-sky-50/50 border border-sky-100 p-3 rounded-2xl text-xs text-sky-800 font-extrabold mb-4">
                      💡 <strong>하수클린24 안심케어:</strong> 출동 담당자가 배정되면 고객님께 바로 전화 통화 연락이 연결됩니다. 미해결 시 무비용 원칙입니다!
                    </div>

                    {/* Admin Tools Area */}
                    {isAdmin && (
                      <div className="mb-4 p-4 bg-rose-50 border-4 border-rose-100 rounded-2xl shadow-inner text-xs">
                        <p className="text-sm font-black text-rose-800 mb-2 flex items-center gap-1">
                          ⚙️ 실시간 예약 관리 콘솔
                        </p>
                        
                        {/* Status Change Buttons */}
                        <div className="mb-3">
                          <p className="font-extrabold text-slate-700 mb-1.5">진행 현황 변경하기:</p>
                          <div className="flex flex-wrap gap-1.5">
                            {(['pending', 'confirmed', 'dispatched', 'resolved'] as const).map((st) => (
                              <button
                                type="button"
                                key={st}
                                onClick={() => onUpdateStatus?.(app.id, st)}
                                className={`px-2.5 py-1.5 rounded-xl font-bold border transition-all cursor-pointer ${
                                  app.status === st 
                                    ? 'bg-rose-500 text-white border-rose-600 shadow-md' 
                                    : 'bg-white text-slate-700 hover:bg-rose-100 border-slate-200'
                                }`}
                              >
                                {st === 'pending' && '⏱️ 접수대기'}
                                {st === 'confirmed' && '📅 예약확정'}
                                {st === 'dispatched' && '🚚 기사출동'}
                                {st === 'resolved' && '✅ 해결완료!'}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Memo Editor */}
                        <div>
                          <p className="font-extrabold text-slate-700 mb-1.5">관제실 메모 / 추가 견적 특이사항:</p>
                          <div className="flex gap-1.5">
                            <input
                              type="text"
                              id={`memo-input-${app.id}`}
                              placeholder="예: 망원동 현장 1시 방문 예정, 수전 자재 확인완료."
                              defaultValue={app.memo || ''}
                              className="bg-white text-xs px-3 py-2 rounded-xl border border-rose-200 focus:border-rose-450 outline-none flex-grow font-semibold text-slate-800 shadow-sm"
                            />
                            <button 
                              type="button"
                              onClick={() => {
                                const el = document.getElementById(`memo-input-${app.id}`) as HTMLInputElement;
                                if (el) {
                                  onUpdateMemo?.(app.id, el.value);
                                  alert('현장 메모가 반영되어 실시간 기사 전송 완료되었습니다! 📝');
                                }
                              }}
                              className="bg-rose-500 hover:bg-rose-600 text-white font-black px-3 rounded-xl transition-all shadow-sm shrink-0 cursor-pointer"
                            >
                              메모 입력
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Delete Reservation */}
                    <div className="flex justify-between items-center pt-2 border-t border-slate-100 font-bold">
                      {isAdmin ? (
                        <span className="text-[10px] bg-red-100 text-red-700 px-2 py-0.5 rounded-md">
                          [관리번호 {app.id}]
                        </span>
                      ) : (
                        <div />
                      )}
                      <button
                        onClick={() => onDelete(app.id)}
                        className="text-red-500 hover:text-red-600 hover:bg-red-50 text-xs font-black px-3 py-1.5 rounded-xl transition-all flex items-center gap-1 focus:outline-none cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        {isAdmin ? '예약 강제 삭제 (즉시파기)' : '예약 취소 신청'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
