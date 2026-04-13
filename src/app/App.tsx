import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [time, setTime] = useState(new Date());
  const [bootProgress, setBootProgress] = useState(0);
  const [bootStatus, setBootStatus] = useState('INITIALIZING...');
  const [scanComplete, setScanComplete] = useState(false);
  const [filesLoaded, setFilesLoaded] = useState(0);
  const [confirmedSteps, setConfirmedSteps] = useState(0);
  const [capturedPhotos, setCapturedPhotos] = useState(0);

  // Live clock
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Boot animation
  useEffect(() => {
    if (currentStep === 0) {
      setBootProgress(0);
      setBootStatus('INITIALIZING...');
      setScanComplete(false);
      setFilesLoaded(0);
      setConfirmedSteps(0);
      setCapturedPhotos(0);

      const interval = setInterval(() => {
        setBootProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 2;
        });
      }, 30);

      setTimeout(() => setBootStatus('LOADING OFFLINE AI...'), 1000);
      setTimeout(() => setBootStatus('SYSTEM READY — OFFLINE ACTIVE'), 2800);

      return () => clearInterval(interval);
    }
  }, [currentStep]);

  // Scan animation
  useEffect(() => {
    if (currentStep === 1) {
      setScanComplete(false);
      setTimeout(() => setScanComplete(true), 2000);
    }
  }, [currentStep]);

  // File loading animation
  useEffect(() => {
    if (currentStep === 2) {
      setFilesLoaded(0);
      const intervals = [0, 380, 760, 1140];
      intervals.forEach((delay, index) => {
        setTimeout(() => setFilesLoaded(index + 1), delay);
      });
    }
  }, [currentStep]);

  const goToStep = (step: number) => {
    setCurrentStep(step);
  };

  const confirmStep = () => {
    if (confirmedSteps < 4) {
      setConfirmedSteps(prev => prev + 1);
    }
  };

  const capturePhoto = () => {
    if (capturedPhotos < 3) {
      setCapturedPhotos(prev => prev + 1);
    }
  };

  const files = [
    'WM-6x4 Seal Replacement Protocol v3.1',
    'Bearing Housing Inspection Standard',
    'Impeller Clearance Adjustment Spec',
    'OEM Authorization: Warman Industries GmbH'
  ];

  const checklistItems = [
    'Isolate pump — lock out power (LOTO)',
    'Drain casing — open valve D3',
    'Remove back plate: 4× M16 bolts at 95 Nm',
    'Extract gland packing — inspect shaft sleeve'
  ];

  return (
    <div className="size-full flex items-center justify-center relative overflow-hidden" style={{
      background: 'transparent',
      fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace'
    }}>

      <style>{`
        /* Keeping empty or removed animations since components used them. The elements using them were removed. */
      `}</style>

      <div className="w-full max-w-[480px] relative z-10" style={{
        background: 'linear-gradient(135deg, rgba(30, 35, 40, 0.3) 0%, rgba(10, 15, 18, 0.5) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        backdropFilter: 'blur(80px) saturate(200%)',
        boxShadow: '0 40px 80px rgba(0, 0, 0, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.3), inset 0 -1px 1px rgba(255, 255, 255, 0.05), inset 0 0 20px rgba(255, 255, 255, 0.05)',
        borderRadius: '24px',
        overflow: 'hidden'
      }}>
        {/* Apple Style Soft Glowing Orbs */}
        <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full pointer-events-none z-0" style={{ background: 'rgba(93, 202, 165, 0.25)', filter: 'blur(60px)' }} />
        <div className="absolute -bottom-32 -right-20 w-80 h-80 rounded-full pointer-events-none z-0" style={{ background: 'rgba(239, 159, 39, 0.2)', filter: 'blur(80px)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none z-0" style={{ background: 'rgba(40, 80, 120, 0.15)', filter: 'blur(100px)' }} />
        
        <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5" style={{
          borderBottom: '1px solid rgba(26, 42, 40, 0.4)',
          background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.02) 0%, transparent 100%)'
        }}>
          <div style={{
            color: '#EF9F27',
            fontSize: '14px',
            letterSpacing: '4px',
            fontWeight: '600'
          }}>NORSCOPE</div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.2)'
          }}>
            <div className="size-1.5 rounded-full animate-pulse" style={{ background: '#ef4444' }} />
            <span style={{ color: '#ef4444', fontSize: '10px', letterSpacing: '1px', fontWeight: '500' }}>OFFLINE</span>
          </div>
          <div style={{
            color: '#8a9ba8',
            fontSize: '12px',
            fontWeight: '500',
            fontVariantNumeric: 'tabular-nums'
          }}>{time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}</div>
        </div>

        {/* Content Stage */}
        <div className="px-8 py-10" style={{ minHeight: '400px' }}>
          <AnimatePresence mode="wait">
            {/* Step 0: BOOT */}
            {currentStep === 0 && (
              <motion.div
                key="boot"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center h-full"
              >
                <div style={{ color: '#EF9F27', fontSize: '28px', letterSpacing: '6px', fontWeight: '700', marginBottom: '12px' }}>NORSCOPE</div>
                <div style={{ color: '#5DCAA5', fontSize: '12px', letterSpacing: '2.5px', marginBottom: '56px', opacity: 0.9 }}>AR MAINTENANCE PLATFORM</div>

                <div className="w-[240px] h-2.5 rounded-full mb-4 overflow-hidden" style={{
                  background: 'rgba(26, 42, 40, 0.4)',
                  boxShadow: 'inset 0 1px 2px rgba(0, 0, 0, 0.3)'
                }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background: 'linear-gradient(90deg, #EF9F27 0%, #f4b350 100%)',
                      width: `${bootProgress}%`,
                      boxShadow: '0 0 10px rgba(239, 159, 39, 0.5)'
                    }}
                    transition={{ duration: 0.3 }}
                  />
                </div>

                <div style={{
                  color: bootProgress >= 100 ? '#5DCAA5' : '#8a9ba8',
                  fontSize: '12px',
                  marginBottom: '40px',
                  fontWeight: '500',
                  letterSpacing: '0.5px'
                }}>{bootStatus}</div>

                <div className="w-full space-y-3">
                  {bootProgress > 30 && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-between items-center p-3 rounded-lg"
                      style={{
                        fontSize: '11px',
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid rgba(26, 42, 40, 0.3)'
                      }}
                    >
                      <span style={{ color: '#5a6d72', fontWeight: '500', letterSpacing: '0.5px' }}>NETWORK</span>
                      <span style={{ color: '#ef4444', fontWeight: '600' }}>NO SIGNAL</span>
                    </motion.div>
                  )}
                  {bootProgress > 60 && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-between items-center p-3 rounded-lg"
                      style={{
                        fontSize: '11px',
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid rgba(26, 42, 40, 0.3)'
                      }}
                    >
                      <span style={{ color: '#5a6d72', fontWeight: '500', letterSpacing: '0.5px' }}>LOCAL AI ENGINE</span>
                      <span style={{ color: '#5DCAA5', fontWeight: '600' }}>READY</span>
                    </motion.div>
                  )}
                  {bootProgress > 90 && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-between items-center p-3 rounded-lg"
                      style={{
                        fontSize: '11px',
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid rgba(26, 42, 40, 0.3)'
                      }}
                    >
                      <span style={{ color: '#5a6d72', fontWeight: '500', letterSpacing: '0.5px' }}>OFFLINE CACHE</span>
                      <span style={{ color: '#5DCAA5', fontWeight: '600' }}>4.2 GB READY</span>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Step 1: ASSET SCAN */}
            {currentStep === 1 && (
              <motion.div
                key="scan"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div style={{ color: '#8a9ba8', fontSize: '11px', letterSpacing: '1.5px', marginBottom: '6px', fontWeight: '500' }}>01 / 05 — ASSET IDENTIFICATION</div>
                <div style={{ color: '#EF9F27', fontSize: '14px', letterSpacing: '1.5px', marginBottom: '28px', fontWeight: '600' }}>POINT DEVICE AT EQUIPMENT TO SCAN</div>

                <div className="relative mb-6" style={{
                  background: 'rgba(8, 13, 11, 0.6)',
                  height: '160px',
                  borderRadius: '12px',
                  border: '1px solid rgba(26, 42, 40, 0.4)',
                  boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.3)'
                }}>
                  {/* Corner brackets */}
                  <div className="absolute top-2 left-2 w-[16px] h-[16px]" style={{
                    borderTop: '2.5px solid #EF9F27',
                    borderLeft: '2.5px solid #EF9F27',
                    borderRadius: '2px 0 0 0',
                    boxShadow: '0 0 8px rgba(239, 159, 39, 0.3)'
                  }} />
                  <div className="absolute top-2 right-2 w-[16px] h-[16px]" style={{
                    borderTop: '2.5px solid #EF9F27',
                    borderRight: '2.5px solid #EF9F27',
                    borderRadius: '0 2px 0 0',
                    boxShadow: '0 0 8px rgba(239, 159, 39, 0.3)'
                  }} />
                  <div className="absolute bottom-2 left-2 w-[16px] h-[16px]" style={{
                    borderBottom: '2.5px solid #EF9F27',
                    borderLeft: '2.5px solid #EF9F27',
                    borderRadius: '0 0 0 2px',
                    boxShadow: '0 0 8px rgba(239, 159, 39, 0.3)'
                  }} />
                  <div className="absolute bottom-2 right-2 w-[16px] h-[16px]" style={{
                    borderBottom: '2.5px solid #EF9F27',
                    borderRight: '2.5px solid #EF9F27',
                    borderRadius: '0 0 2px 0',
                    boxShadow: '0 0 8px rgba(239, 159, 39, 0.3)'
                  }} />

                  {/* Machine placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="px-5 py-2.5 rounded-lg" style={{
                      border: '2px dashed rgba(46, 74, 72, 0.4)',
                      fontSize: '12px',
                      color: '#5a6d72',
                      fontWeight: '500',
                      letterSpacing: '0.5px'
                    }}>WARMAN 6×4 PUMP</div>
                  </div>

                  {/* Scanline */}
                  {!scanComplete && (
                    <motion.div
                      className="absolute left-0 right-0 h-[3px]"
                      style={{
                        background: 'linear-gradient(90deg, transparent 0%, #EF9F27 50%, transparent 100%)',
                        boxShadow: '0 0 20px rgba(239, 159, 39, 0.8), 0 0 40px rgba(239, 159, 39, 0.4)'
                      }}
                      animate={{ top: ['0%', '100%'] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    />
                  )}
                </div>

                {scanComplete && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-5 rounded-xl"
                    style={{
                      background: 'rgba(93, 202, 165, 0.05)',
                      border: '1px solid rgba(93, 202, 165, 0.2)',
                      boxShadow: '0 4px 12px rgba(93, 202, 165, 0.1)'
                    }}
                  >
                    <div style={{
                      color: '#5DCAA5',
                      fontSize: '10px',
                      letterSpacing: '2.5px',
                      marginBottom: '8px',
                      fontWeight: '600'
                    }}>ASSET IDENTIFIED</div>
                    <div style={{
                      color: '#c4d0d0',
                      fontSize: '17px',
                      marginBottom: '10px',
                      fontWeight: '600',
                      letterSpacing: '0.5px'
                    }}>PUMP-UNIT-7B / WARMAN 6×4-D</div>
                    <div style={{
                      color: '#5a6d72',
                      fontSize: '11px',
                      letterSpacing: '0.5px'
                    }}>SN: WM-20241207-7B | LAST SERVICE: 2025-11-03</div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* Step 2: PROCEDURE LOADING */}
            {currentStep === 2 && (
              <motion.div
                key="procedure"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div style={{ color: '#8a9ba8', fontSize: '11px', letterSpacing: '1.5px', marginBottom: '6px', fontWeight: '500' }}>02 / 05 — PROCEDURE LOADING</div>
                <div style={{ color: '#EF9F27', fontSize: '14px', letterSpacing: '1.5px', marginBottom: '28px', fontWeight: '600' }}>LOCAL PROCEDURE CACHE — NO DOWNLOAD NEEDED</div>

                <div className="space-y-0 mb-6">
                  {files.map((file, index) => (
                    filesLoaded > index && (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-3 py-3.5 px-4 -mx-4"
                        style={{
                          borderBottom: index < 3 ? '1px solid rgba(26, 42, 40, 0.3)' : 'none',
                          background: index % 2 === 0 ? 'rgba(255, 255, 255, 0.02)' : 'transparent'
                        }}
                      >
                        <div className="size-2 rounded-full" style={{
                          background: '#5DCAA5',
                          boxShadow: '0 0 8px rgba(93, 202, 165, 0.5)'
                        }} />
                        <span style={{ color: '#5DCAA5', fontSize: '12px', fontWeight: '500' }}>{file}</span>
                      </motion.div>
                    )
                  ))}
                </div>

                {filesLoaded === 4 && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="flex items-center justify-between p-4 mb-4 rounded-xl" style={{
                      background: 'rgba(13, 19, 21, 0.6)',
                      border: '1px solid rgba(26, 42, 40, 0.5)',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
                    }}>
                      <div className="flex items-center gap-2.5">
                        <div className="size-2 rounded-full animate-pulse" style={{
                          background: '#ef4444',
                          boxShadow: '0 0 8px rgba(239, 68, 68, 0.6)'
                        }} />
                        <span style={{ color: '#EF9F27', fontSize: '11px', fontWeight: '500', letterSpacing: '0.5px' }}>NO CLOUD CONNECTION</span>
                      </div>
                      <span style={{ color: '#5DCAA5', fontSize: '11px', fontWeight: '500', letterSpacing: '0.5px' }}>LOCAL CACHE ACTIVE</span>
                    </div>
                    <div style={{ color: '#5a6d72', fontSize: '11px', lineHeight: '1.6' }}>All procedures loaded from on-device storage. Zero network dependency.</div>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* Step 3: GUIDED PROCEDURE */}
            {currentStep === 3 && (
              <motion.div
                key="guided"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div style={{ color: '#8a9ba8', fontSize: '11px', letterSpacing: '1.5px', marginBottom: '6px', fontWeight: '500' }}>03 / 05 — GUIDED PROCEDURE</div>
                <div className="flex items-center justify-between mb-8">
                  <div style={{ color: '#EF9F27', fontSize: '14px', letterSpacing: '1.5px', fontWeight: '600' }}>SEAL REPLACEMENT — PHASE 1</div>
                  <div className="px-3 py-1.5 rounded-full" style={{
                    color: '#5DCAA5',
                    fontSize: '11px',
                    fontWeight: '600',
                    background: 'rgba(93, 202, 165, 0.1)',
                    border: '1px solid rgba(93, 202, 165, 0.2)'
                  }}>{confirmedSteps} / 4</div>
                </div>

                <div className="space-y-3 mb-8">
                  {checklistItems.map((item, index) => {
                    const isChecked = index < confirmedSteps;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3.5 p-4 rounded-xl transition-all"
                        style={{
                          border: `1px solid ${isChecked ? 'rgba(93, 202, 165, 0.3)' : 'rgba(26, 42, 40, 0.4)'}`,
                          background: isChecked ? 'rgba(93, 202, 165, 0.05)' : 'rgba(255, 255, 255, 0.02)',
                          boxShadow: isChecked ? '0 0 20px rgba(93, 202, 165, 0.1)' : 'none'
                        }}
                      >
                        <div
                          className="size-[16px] rounded-md flex items-center justify-center shrink-0 mt-0.5 transition-all"
                          style={{
                            border: `2px solid ${isChecked ? '#5DCAA5' : 'rgba(46, 74, 72, 0.5)'}`,
                            background: isChecked ? 'rgba(93, 202, 165, 0.2)' : 'transparent'
                          }}
                        >
                          {isChecked && (
                            <motion.div initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }}>
                              <svg width="10" height="8" viewBox="0 0 10 8" style={{ color: '#5DCAA5' }}>
                                <path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </motion.div>
                          )}
                        </div>
                        <span style={{
                          color: isChecked ? '#5DCAA5' : '#5a6d72',
                          fontSize: '12px',
                          fontWeight: '500',
                          lineHeight: '1.5'
                        }}>{item}</span>
                      </motion.div>
                    );
                  })}
                </div>

                <button
                  onClick={confirmStep}
                  disabled={confirmedSteps >= 4}
                  className="w-full py-3.5 rounded-xl transition-all relative overflow-hidden"
                  style={{
                    background: confirmedSteps >= 4 ? 'rgba(93, 202, 165, 0.15)' : 'rgba(93, 202, 165, 0.1)',
                    border: `1px solid ${confirmedSteps >= 4 ? 'rgba(93, 202, 165, 0.4)' : 'rgba(93, 202, 165, 0.3)'}`,
                    color: '#5DCAA5',
                    fontSize: '13px',
                    letterSpacing: '1.5px',
                    fontWeight: '600',
                    cursor: confirmedSteps >= 4 ? 'not-allowed' : 'pointer',
                    boxShadow: confirmedSteps >= 4 ? '0 0 20px rgba(93, 202, 165, 0.2)' : 'none'
                  }}
                  onMouseEnter={(e) => {
                    if (confirmedSteps < 4) {
                      e.currentTarget.style.background = 'rgba(93, 202, 165, 0.15)';
                      e.currentTarget.style.borderColor = 'rgba(93, 202, 165, 0.5)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (confirmedSteps < 4) {
                      e.currentTarget.style.background = 'rgba(93, 202, 165, 0.1)';
                      e.currentTarget.style.borderColor = 'rgba(93, 202, 165, 0.3)';
                    }
                  }}
                >
                  {confirmedSteps >= 4 ? 'PHASE 1 COMPLETE' : 'CONFIRM CURRENT STEP'}
                </button>

                {confirmedSteps >= 4 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                      color: '#5DCAA5',
                      fontSize: '11px',
                      marginTop: '16px',
                      textAlign: 'center',
                      letterSpacing: '1px',
                      fontWeight: '500'
                    }}
                  >
                    ALL STEPS VERIFIED — READY TO DOCUMENT
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* Step 4: DOCUMENTATION */}
            {currentStep === 4 && (
              <motion.div
                key="documentation"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div style={{ color: '#8a9ba8', fontSize: '11px', letterSpacing: '1.5px', marginBottom: '24px', fontWeight: '500' }}>04 / 05 — DOCUMENTATION CAPTURE</div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <button
                    onClick={capturePhoto}
                    className="p-6 rounded-xl flex flex-col items-center justify-center gap-3 transition-all"
                    style={{
                      border: `1px solid ${capturedPhotos >= 3 ? 'rgba(93, 202, 165, 0.3)' : 'rgba(239, 159, 39, 0.3)'}`,
                      background: capturedPhotos >= 3 ? 'rgba(93, 202, 165, 0.05)' : 'rgba(239, 159, 39, 0.05)',
                      boxShadow: capturedPhotos >= 3 ? '0 0 20px rgba(93, 202, 165, 0.15)' : 'none'
                    }}
                    onMouseEnter={(e) => {
                      if (capturedPhotos < 3) {
                        e.currentTarget.style.background = 'rgba(239, 159, 39, 0.1)';
                        e.currentTarget.style.borderColor = 'rgba(239, 159, 39, 0.5)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (capturedPhotos < 3) {
                        e.currentTarget.style.background = 'rgba(239, 159, 39, 0.05)';
                        e.currentTarget.style.borderColor = 'rgba(239, 159, 39, 0.3)';
                      }
                    }}
                  >
                    <svg width="40" height="30" viewBox="0 0 40 30" style={{ color: capturedPhotos >= 3 ? '#5DCAA5' : '#EF9F27' }}>
                      <rect x="1" y="1" width="38" height="28" stroke="currentColor" strokeWidth="2" fill="none" rx="2" />
                      <circle cx="20" cy="15" r="6" stroke="currentColor" strokeWidth="2" fill="none" />
                    </svg>
                    <div className="text-center">
                      <div style={{
                        color: capturedPhotos >= 3 ? '#5DCAA5' : '#EF9F27',
                        fontSize: '12px',
                        letterSpacing: '1.5px',
                        fontWeight: '600',
                        marginBottom: '4px'
                      }}>
                        {capturedPhotos >= 3 ? 'DOCUMENTATION' : 'TAP TO CAPTURE'}
                      </div>
                      {capturedPhotos < 3 && (
                        <div style={{ color: '#5a6d72', fontSize: '10px', fontWeight: '500' }}>3 photos required</div>
                      )}
                      {capturedPhotos >= 3 && (
                        <div style={{ color: '#5DCAA5', fontSize: '11px', fontWeight: '600' }}>COMPLETE</div>
                      )}
                      {capturedPhotos > 0 && capturedPhotos < 3 && (
                        <div style={{
                          color: '#EF9F27',
                          fontSize: '11px',
                          marginTop: '6px',
                          fontWeight: '600'
                        }}>CAPTURED ({capturedPhotos}/3)</div>
                      )}
                    </div>
                  </button>

                  <div className="p-5 rounded-xl flex flex-col justify-center" style={{
                    border: '1px solid rgba(93, 202, 165, 0.3)',
                    background: 'rgba(93, 202, 165, 0.05)',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                  }}>
                    <div style={{
                      color: '#5a6d72',
                      fontSize: '10px',
                      letterSpacing: '1.5px',
                      marginBottom: '14px',
                      fontWeight: '600'
                    }}>AUTO-LOGGED</div>
                    <div style={{ color: '#a8b8bd', fontSize: '11px', lineHeight: '1.8', fontWeight: '500' }}>
                      <div>{new Date().toISOString().split('T')[0]} UTC</div>
                      <div>TECH: T-0047</div>
                      <div>ASSET: PUMP-UNIT-7B</div>
                      <div>PROTOCOL: WM-v3.1</div>
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-xl mb-4" style={{
                  border: '1px solid rgba(26, 42, 40, 0.4)',
                  background: 'rgba(13, 19, 21, 0.4)',
                  boxShadow: 'inset 0 1px 2px rgba(0, 0, 0, 0.2)'
                }}>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div style={{ color: '#5a6d72', fontSize: '10px', letterSpacing: '0.5px', marginBottom: '6px' }}>SHAFT WEAR</div>
                      <div style={{ color: '#c4d0d0', fontSize: '15px', fontWeight: '600', fontVariantNumeric: 'tabular-nums' }}>0.12 mm</div>
                    </div>
                    <div>
                      <div style={{ color: '#5a6d72', fontSize: '10px', letterSpacing: '0.5px', marginBottom: '6px' }}>CLEARANCE</div>
                      <div style={{ color: '#c4d0d0', fontSize: '15px', fontWeight: '600', fontVariantNumeric: 'tabular-nums' }}>3.2 mm</div>
                    </div>
                    <div>
                      <div style={{ color: '#5a6d72', fontSize: '10px', letterSpacing: '0.5px', marginBottom: '6px' }}>TORQUE</div>
                      <div style={{ color: '#c4d0d0', fontSize: '15px', fontWeight: '600', fontVariantNumeric: 'tabular-nums' }}>94 Nm</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between px-1" style={{ fontSize: '11px' }}>
                  <span style={{ color: '#EF9F27', fontWeight: '500', letterSpacing: '0.5px' }}>SYNC PENDING</span>
                  <span style={{ color: '#5a6d72' }}>— uploads when network restored</span>
                </div>
              </motion.div>
            )}

            {/* Step 5: CERTIFICATE */}
            {currentStep === 5 && (
              <motion.div
                key="certificate"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div style={{ color: '#8a9ba8', fontSize: '11px', letterSpacing: '1.5px', marginBottom: '28px', fontWeight: '500' }}>05 / 05 — OEM CERTIFICATE GENERATED</div>

                <div className="p-6 rounded-2xl mb-5" style={{
                  border: '1px solid rgba(93, 202, 165, 0.3)',
                  background: 'linear-gradient(135deg, rgba(93, 202, 165, 0.05) 0%, rgba(93, 202, 165, 0.02) 100%)',
                  boxShadow: '0 8px 24px rgba(93, 202, 165, 0.15), inset 0 1px 0 rgba(93, 202, 165, 0.1)'
                }}>
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <div style={{
                        color: '#5DCAA5',
                        fontSize: '10px',
                        letterSpacing: '2.5px',
                        marginBottom: '6px',
                        fontWeight: '600'
                      }}>MAINTENANCE CERTIFIED</div>
                      <div style={{ color: '#c4d0d0', fontSize: '18px', fontWeight: '600', letterSpacing: '0.5px' }}>WARMAN INDUSTRIES</div>
                    </div>
                    <div className="size-[38px] rounded-full flex items-center justify-center" style={{
                      border: '2.5px solid #5DCAA5',
                      background: 'rgba(93, 202, 165, 0.1)',
                      boxShadow: '0 0 16px rgba(93, 202, 165, 0.3)'
                    }}>
                      <svg width="16" height="12" viewBox="0 0 16 12" style={{ color: '#5DCAA5' }}>
                        <path d="M1 6L6 11L15 1" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-x-6 gap-y-4" style={{ fontSize: '11px' }}>
                    <div>
                      <div style={{ color: '#5a6d72', fontSize: '10px', marginBottom: '6px', letterSpacing: '0.5px' }}>MACHINE CLASS</div>
                      <div style={{ color: '#c4d0d0', fontWeight: '600', fontSize: '12px' }}>WM 6×4-D</div>
                    </div>
                    <div>
                      <div style={{ color: '#5a6d72', fontSize: '10px', marginBottom: '6px', letterSpacing: '0.5px' }}>TECHNICIAN</div>
                      <div style={{ color: '#c4d0d0', fontWeight: '600', fontSize: '12px' }}>T-0047</div>
                    </div>
                    <div>
                      <div style={{ color: '#5a6d72', fontSize: '10px', marginBottom: '6px', letterSpacing: '0.5px' }}>ISSUED</div>
                      <div style={{ color: '#c4d0d0', fontWeight: '600', fontSize: '12px' }}>{new Date().toISOString().split('T')[0]}</div>
                    </div>
                    <div>
                      <div style={{ color: '#5a6d72', fontSize: '10px', marginBottom: '6px', letterSpacing: '0.5px' }}>WARRANTY</div>
                      <div style={{ color: '#5DCAA5', fontWeight: '600', fontSize: '12px' }}>MAINTAINED</div>
                    </div>
                  </div>

                  <div className="mt-5 p-4 rounded-xl" style={{
                    background: 'rgba(5, 12, 9, 0.6)',
                    border: '1px solid rgba(26, 42, 40, 0.4)',
                    boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.3)'
                  }}>
                    <div style={{
                      color: '#5a6d72',
                      fontSize: '9px',
                      letterSpacing: '1.5px',
                      marginBottom: '8px',
                      fontWeight: '600'
                    }}>SIGNED JWT — OEM KEY — OFFLINE VERIFIABLE</div>
                    <div style={{
                      color: '#3d5555',
                      fontSize: '9px',
                      wordBreak: 'break-all',
                      lineHeight: '1.6',
                      fontFamily: 'ui-monospace, monospace'
                    }}>eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJhc3NldCI6IlBVTVAtVU5JVC03QiIsInRlY2giOiJULTAwNDciLCJ0aW1lc3RhbXAiOiIyMDI2LTA0LTEyVDAwOjAwOjAwWiJ9...</div>
                  </div>
                </div>

                <div className="p-5 rounded-xl text-center" style={{
                  border: '1px solid rgba(93, 202, 165, 0.2)',
                  background: 'rgba(93, 202, 165, 0.05)'
                }}>
                  <div style={{
                    color: '#5DCAA5',
                    fontSize: '11px',
                    letterSpacing: '2.5px',
                    marginBottom: '6px',
                    fontWeight: '600'
                  }}>FULLY OFFLINE VERIFIABLE</div>
                  <div style={{ color: '#5a6d72', fontSize: '11px', lineHeight: '1.5' }}>No cloud required — cryptographic proof on-device</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Navigation */}
        <div className="flex items-center justify-between px-6 py-5" style={{
          borderTop: '1px solid rgba(26, 42, 40, 0.4)',
          background: 'linear-gradient(0deg, rgba(0, 0, 0, 0.2) 0%, transparent 100%)'
        }}>
          <button
            onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
            disabled={currentStep === 0}
            className="px-6 py-2.5 rounded-lg transition-all"
            style={{
              background: currentStep === 0 ? 'transparent' : 'rgba(239, 159, 39, 0.1)',
              border: '1px solid rgba(239, 159, 39, 0.3)',
              color: '#EF9F27',
              fontSize: '12px',
              letterSpacing: '1.5px',
              fontWeight: '500',
              opacity: currentStep === 0 ? 0.3 : 1,
              cursor: currentStep === 0 ? 'not-allowed' : 'pointer'
            }}
            onMouseEnter={(e) => {
              if (currentStep !== 0) {
                e.currentTarget.style.background = 'rgba(239, 159, 39, 0.15)';
                e.currentTarget.style.borderColor = 'rgba(239, 159, 39, 0.5)';
              }
            }}
            onMouseLeave={(e) => {
              if (currentStep !== 0) {
                e.currentTarget.style.background = 'rgba(239, 159, 39, 0.1)';
                e.currentTarget.style.borderColor = 'rgba(239, 159, 39, 0.3)';
              }
            }}
          >
            PREV
          </button>

          <div className="flex items-center gap-2.5">
            {[0, 1, 2, 3, 4, 5].map((step) => (
              <button
                key={step}
                onClick={() => goToStep(step)}
                className="transition-all"
                style={{
                  width: step === currentStep ? '24px' : '8px',
                  height: '8px',
                  borderRadius: '4px',
                  background: step === currentStep ? '#EF9F27' : 'rgba(26, 42, 40, 0.5)',
                  cursor: 'pointer',
                  boxShadow: step === currentStep ? '0 0 12px rgba(239, 159, 39, 0.4)' : 'none'
                }}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentStep(Math.min(5, currentStep + 1))}
            disabled={currentStep === 5}
            className="px-6 py-2.5 rounded-lg transition-all"
            style={{
              background: currentStep === 5 ? 'transparent' : 'rgba(239, 159, 39, 0.1)',
              border: '1px solid rgba(239, 159, 39, 0.3)',
              color: '#EF9F27',
              fontSize: '12px',
              letterSpacing: '1.5px',
              fontWeight: '500',
              opacity: currentStep === 5 ? 0.3 : 1,
              cursor: currentStep === 5 ? 'not-allowed' : 'pointer'
            }}
            onMouseEnter={(e) => {
              if (currentStep !== 5) {
                e.currentTarget.style.background = 'rgba(239, 159, 39, 0.15)';
                e.currentTarget.style.borderColor = 'rgba(239, 159, 39, 0.5)';
              }
            }}
            onMouseLeave={(e) => {
              if (currentStep !== 5) {
                e.currentTarget.style.background = 'rgba(239, 159, 39, 0.1)';
                e.currentTarget.style.borderColor = 'rgba(239, 159, 39, 0.3)';
              }
            }}
          >
            NEXT
          </button>
        </div>

        {/* Footer watermark */}
        <div className="text-center pb-4" style={{ color: 'rgba(46, 74, 72, 0.6)', fontSize: '10px', letterSpacing: '0.5px' }}>www.norscope.com</div>
        </div>
      </div>
    </div>
  );
}