import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Employee, Prize, PrizeCategory } from './types';
import Confetti from './components/Confetti';
import { Upload, Check, RefreshCw, Download } from 'lucide-react';

// --- PRIZE DATA CONFIGURATION ---
const PRIZE_LIST: { [key: number]: string } = {
  1: "50 Inch Smart TV",
  2: "E-Bike",
  3: "Dhaka–Cox–Dhaka Couple Air Ticket",
  4: "Water Purifier",
  5: "Tablet",
  6: "Bicycle",
  7: "Microwave Oven",
  8: "Smart Watch",
  9: "Dinner Set",
  10: "Induction Cooker",
  11: "Multi Cooker",
  12: "Food Processor",
  13: "Dinner Set",
  14: "Fitness Tracker",
  15: "Room Heater",
  16: "Hamper Box–Personal Care",
  17: "Rice Cooker",
  18: "Ear-Buds",
  19: "Sandwich Maker",
  20: "Toaster",
  21: "Premium Glass Set",
  22: "Premium Glass Set",
  23: "Premium Glass Set",
  24: "Table Placemat Set",
  25: "Table Placemat Set",
  26: "Table Placemat Set",
  27: "Food Container",
  28: "Food Container",
  29: "Food Container",
  30: "Iron",
  31: "Iron",
  32: "Blender Set",
  33: "Blender Set",
  34: "Blender Set",
  35: "Electric Water Kettle",
  36: "Electric Water Kettle",
  37: "Electric Water Kettle",
  38: "Non-Stick Frypan",
  39: "Non-Stick Frypan",
  40: "Non-Stick Frypan"
};

const getCategory = (id: number): PrizeCategory => {
  if (id >= 32) return PrizeCategory.KITCHEN; // 32-40
  if (id >= 21) return PrizeCategory.HOME;    // 21-31
  return PrizeCategory.ICONIC;                // 1-20
};

// --- TYPES FOR BATCH DRAW ---
interface BatchItem {
  prize: Prize;
  winner: Employee;
  status: 'WAITING' | 'SPINNING' | 'REVEALED' | 'CONFIRMED';
}

// --- ROLLING CARD ---
const RollingCard: React.FC<{ 
  item: BatchItem;
  onAccept: () => void;
  onRedraw: () => void;
  candidates: Employee[];
  layoutMode: 'single' | 'grid';
}> = ({ item, onAccept, onRedraw, candidates, layoutMode }) => {
  const [displayData, setDisplayData] = useState({ 
    empNo: '...', 
    name: '...', 
    designation: '...', 
    attendance: '...' 
  });
  
  // Internal state to handle the reveal delay strictly for this card
  const [localStatus, setLocalStatus] = useState(item.status);

  // Sync local status with prop status, but handle transitions
  useEffect(() => {
    setLocalStatus(item.status);
  }, [item.status]);

  // Update display data based on status
  useEffect(() => {
    if (localStatus === 'REVEALED' || localStatus === 'CONFIRMED') {
      setDisplayData({ 
        empNo: item.winner.empNo, 
        name: item.winner.name, 
        designation: item.winner.designation, 
        attendance: item.winner.attendanceStatus 
      });
    }
  }, [localStatus, item.winner]);

  // Infinite Spin Logic
  useEffect(() => {
    if (localStatus !== 'SPINNING') return;
    
    // Safety check: ensure we have candidates to spin
    const pool = candidates.length > 0 ? candidates : [{ empNo: '000', name: 'Loading...', designation: '', attendanceStatus: '', id: 'load', isPresent: true } as Employee];

    const interval = setInterval(() => {
      const randomCandidate = pool[Math.floor(Math.random() * pool.length)];
      setDisplayData({
        empNo: randomCandidate.empNo,
        name: randomCandidate.name,
        designation: randomCandidate.designation,
        attendance: randomCandidate.attendanceStatus
      });
    }, 60);

    return () => clearInterval(interval);
  }, [localStatus, candidates]);

  if (localStatus === 'WAITING') return null;

  const isFinal = localStatus === 'REVEALED' || localStatus === 'CONFIRMED';
  const isConfirmed = localStatus === 'CONFIRMED';

  // Dynamic classes based on layout
  const cardSizeClasses = layoutMode === 'single' 
    ? 'min-h-[550px] py-10' 
    : 'min-h-[450px] py-6 scale-95 origin-top'; // Slightly smaller in grid

  const titleSizeClasses = layoutMode === 'single' ? 'text-lg' : 'text-xs md:text-sm';
  const nameSizeClasses = layoutMode === 'single' ? 'text-5xl md:text-6xl' : 'text-3xl md:text-4xl';
  const noSizeClasses = layoutMode === 'single' ? 'text-4xl' : 'text-2xl';
  const btnSizeClasses = layoutMode === 'single' ? 'px-10 py-3 text-xl' : 'px-4 py-2 text-sm';
  const redrawBtnClasses = layoutMode === 'single' ? 'px-6 py-3' : 'px-3 py-2 text-xs';

  return (
    <div className={`
      relative rounded-3xl border-8 transition-all duration-500 transform flex flex-col items-center justify-between overflow-visible w-full bg-white
      ${cardSizeClasses}
      ${isConfirmed
        ? 'border-green-500 shadow-none opacity-50 grayscale-[0.5]'
        : isFinal 
          ? 'border-[#d71635] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]' 
          : 'bg-gradient-to-br from-gray-100 to-gray-200 border-[#ffcb05] animate-pulse-border'
      }
    `}>
      {/* Prize Label */}
      <div className={`absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black text-white rounded-full font-bold uppercase tracking-widest shadow-lg z-10 border-4 border-white whitespace-nowrap px-4 py-1 ${titleSizeClasses}`}>
        Prize #{item.prize.id} - {item.prize.name}
      </div>

      <div className="flex flex-col items-center justify-center w-full px-4 text-center space-y-4 flex-grow mt-6">
        
        {/* EMP NAME */}
        <div className="w-full">
           <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Emp Name:</div>
           <div className={`font-black transition-colors duration-300 ${nameSizeClasses} ${isFinal ? 'text-black' : 'text-gray-400 blur-sm'}`}>
             {displayData.name}
           </div>
        </div>

        {/* EMP NO */}
        <div className="w-full">
           <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">EMP ID:</div>
           <div className={`font-mono font-bold transition-colors duration-300 ${noSizeClasses} ${isFinal ? 'text-[#d71635]' : 'text-gray-500'}`}>
             {displayData.empNo}
           </div>
        </div>

        {/* DESIGNATION */}
        <div className="w-full">
           <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Designation</div>
           <div className={`font-bold transition-colors duration-300 ${isFinal ? 'text-gray-800' : 'text-gray-400'} ${layoutMode === 'single' ? 'text-2xl' : 'text-lg'}`}>
             {displayData.designation}
           </div>
        </div>

        {/* ATTENDANCE */}
        <div className="w-full">
           <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">EN Attendance</div>
           <div className={`inline-block px-3 py-1 rounded-full font-bold transition-colors duration-300 ${isFinal ? 'bg-green-100 text-green-800' : 'text-gray-400'} ${layoutMode === 'single' ? 'text-lg' : 'text-sm'}`}>
             {displayData.attendance}
           </div>
        </div>
      </div>

      {/* ACTION BUTTONS */}
      {!isConfirmed && isFinal && (
        <div className="flex flex-wrap justify-center gap-3 mt-4 animate-fade-in-up z-20 w-full px-2">
          <button
            onClick={onRedraw}
            className={`flex items-center gap-1 bg-white text-red-600 border-2 border-red-600 rounded-xl font-bold hover:bg-red-50 transition-colors uppercase tracking-wider ${redrawBtnClasses}`}
          >
            <RefreshCw size={layoutMode === 'single' ? 20 : 14} />
            {layoutMode === 'single' ? 'Keep Winner / Redraw' : 'Redraw'}
          </button>
          <button
            onClick={onAccept}
            className={`flex items-center gap-2 bg-[#ffcb05] text-black border-2 border-[#ffcb05] rounded-xl font-black hover:bg-[#e6b600] transition-colors uppercase tracking-widest shadow-lg transform hover:scale-105 ${btnSizeClasses}`}
          >
            <Check size={layoutMode === 'single' ? 24 : 18} />
            {layoutMode === 'single' ? 'ACCEPT WINNER' : 'ACCEPT'}
          </button>
        </div>
      )}
      
      {isConfirmed && (
         <div className="absolute inset-0 flex items-center justify-center bg-white/50 backdrop-blur-[1px] rounded-2xl z-30">
             <div className="bg-green-500 text-white px-6 py-2 rounded-full font-black text-xl shadow-lg border-4 border-white transform -rotate-12">
                 CONFIRMED
             </div>
         </div>
      )}
    </div>
  );
};

// --- RESULT ROW ---
const ResultRow: React.FC<{ 
  prize: Prize; 
  winner: Employee | null | undefined; 
  active: boolean;
}> = ({ prize, winner, active }) => {
  return (
    <div className={`flex flex-col p-3 border-l-4 mb-2 transition-all ${winner ? (prize.category === PrizeCategory.ICONIC ? 'border-black bg-gray-50' : prize.category === PrizeCategory.HOME ? 'border-[#ffcb05] bg-yellow-50' : 'border-[#d71635] bg-red-50') : 'border-gray-200 text-gray-300'} ${active ? 'ring-2 ring-[#ffcb05] ring-offset-2' : ''}`}>
      <div className="flex justify-between items-center mb-1">
         <span className={`font-mono font-bold text-sm ${winner ? 'text-gray-600' : 'text-gray-300'}`}>#{prize.id}</span>
         <span className="text-[10px] uppercase font-bold text-gray-400 tracking-tight truncate ml-2">{prize.name}</span>
      </div>
      {winner ? (
          <div>
              <div className="font-bold text-md leading-tight">{winner.name}</div>
              <div className="flex justify-between mt-1 text-xs text-gray-500">
                <span>{winner.empNo}</span>
                <span className="truncate max-w-[80px]">{winner.designation}</span>
              </div>
          </div>
      ) : (
        <span className="italic font-light text-xs">Pending...</span>
      )}
    </div>
  );
};

const App: React.FC = () => {
  // --- STATE ---
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [prizes, setPrizes] = useState<Prize[]>(() => {
    const list: Prize[] = [];
    for (let i = 1; i <= 40; i++) {
      list.push({ 
        id: i, 
        name: PRIZE_LIST[i] || `Prize ${i}`, 
        category: getCategory(i), 
        winnerId: null, 
        drawnAt: null 
      });
    }
    return list;
  });

  // Replaced tentativeDraw with batchDraws
  const [batchDraws, setBatchDraws] = useState<BatchItem[]>([]);
  const [showConfetti, setShowConfetti] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- ELIGIBILITY LOGIC ---
  const getEligibleCandidates = useCallback((excludeIds: Set<string> = new Set()) => {
    // 1. Existing winners
    const confirmedWinnerIds = new Set(prizes.map(p => p.winnerId).filter((id): id is string => !!id));
    
    // 2. Filter
    return employees.filter(e => {
      if (!e.isPresent) return false; // Eliminated
      if (confirmedWinnerIds.has(e.id)) return false; // Already won
      if (excludeIds.has(e.id)) return false; // Currently in batch
      return true;
    });
  }, [employees, prizes]);


  // --- CSV PARSING ---
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const lines = text.split(/\r\n|\n/).filter(line => line.trim() !== '');
      const parsed: Employee[] = [];
      
      let headerMap: {[key: string]: number} | null = null;
      
      lines.forEach((line, idx) => {
        const cols = line.split(',').map(c => c.trim().replace(/^"|"$/g, ''));
        
        if (idx === 0) {
           if (cols.some(c => c.toLowerCase().includes('emp') || c.toLowerCase().includes('name'))) {
             headerMap = {};
             cols.forEach((col, i) => {
               const lower = col.toLowerCase();
               if (lower.includes('no')) headerMap!['no'] = i;
               else if (lower.includes('name')) headerMap!['name'] = i;
               else if (lower.includes('designation')) headerMap!['desig'] = i;
               else if (lower.includes('attendance')) headerMap!['attn'] = i;
             });
             return; 
           }
        }

        let empNo, name, designation, attn;
        
        if (headerMap) {
          empNo = cols[headerMap['no']] || 'N/A';
          name = cols[headerMap['name']] || 'Unknown';
          designation = cols[headerMap['desig']] || '';
          attn = cols[headerMap['attn']] || 'Present on Venue';
        } else {
          empNo = cols[0];
          name = cols[1];
          designation = cols[2] || '';
          attn = cols[3] || 'Present on Venue';
        }

        if (name && empNo) {
          parsed.push({
            id: `emp-${Date.now()}-${idx}`, 
            empNo,
            name,
            designation,
            attendanceStatus: attn,
            isPresent: true
          });
        }
      });

      if (parsed.length > 0) {
        setEmployees(parsed);
        alert(`Loaded ${parsed.length} employees successfully.`);
      } else {
        alert("Could not parse CSV.");
      }
    };
    reader.readAsText(file);
  };

  // --- DRAW LOGIC ---
  const getNextBatchPrizes = () => {
    const available = prizes.filter(p => p.winnerId === null).sort((a, b) => b.id - a.id);
    if (available.length === 0) return [];

    const nextId = available[0].id;

    // Batch Logic:
    // 40, 39, 38 (3)
    // 37, 36, 35 (3)
    // 34, 33, 32 (3)
    // 31, 30 (2)
    // 29, 28, 27 (3) - NEW
    // 26, 25, 24 (3) - NEW
    // 23, 22, 21 (3) - NEW
    // else 1
    
    // Check strict sets
    if (nextId === 40) return available.slice(0, 3); // 40, 39, 38
    if (nextId === 37) return available.slice(0, 3); // 37, 36, 35
    if (nextId === 34) return available.slice(0, 3); // 34, 33, 32
    if (nextId === 31) return available.slice(0, 2); // 31, 30
    
    // New Rules
    if (nextId === 29) return available.slice(0, 3); // 29, 28, 27
    if (nextId === 26) return available.slice(0, 3); // 26, 25, 24
    if (nextId === 23) return available.slice(0, 3); // 23, 22, 21

    return [available[0]]; // Single draw
  };

  const handleDrawClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const targetPrizes = getNextBatchPrizes();
    if (targetPrizes.length === 0) return;

    // Pick Winners for the whole batch UPFRONT to ensure uniqueness
    // We pass a running set of excluded IDs to prevent picking same person twice in batch
    const newBatchItems: BatchItem[] = [];
    const tempExcluded = new Set<string>();

    for (const prize of targetPrizes) {
      const candidates = getEligibleCandidates(tempExcluded);
      if (candidates.length === 0) {
        alert("Not enough eligible candidates left!");
        return;
      }
      const winner = candidates[Math.floor(Math.random() * candidates.length)];
      tempExcluded.add(winner.id);
      
      newBatchItems.push({
        prize,
        winner,
        status: 'WAITING' // Will change to SPINNING via timeouts
      });
    }

    setBatchDraws(newBatchItems);
    setShowConfetti(false);

    // Trigger Timers for Cascade Effect
    newBatchItems.forEach((_, index) => {
      // Start Spinning Delay (0s, 4s, 8s)
      setTimeout(() => {
        setBatchDraws(prev => prev.map((item, idx) => 
          idx === index ? { ...item, status: 'SPINNING' } : item
        ));
        
        // Stop Spinning Delay (12s after start)
        setTimeout(() => {
           setBatchDraws(prev => prev.map((item, idx) => {
              if (idx === index) {
                // Only trigger confetti if it's the last one, OR triggers small bursts (kept simple here)
                if (idx === prev.length - 1) setShowConfetti(true);
                return { ...item, status: 'REVEALED' };
              }
              return item;
           }));
        }, 12000);

      }, index * 4000); 
    });
  };

  const handleAcceptItem = (prizeId: number) => {
    const item = batchDraws.find(b => b.prize.id === prizeId);
    if (!item) return;

    // Commit to global prize list
    setPrizes(prev => prev.map(p => 
      p.id === prizeId ? { ...p, winnerId: item.winner.id, drawnAt: Date.now() } : p
    ));

    // Update batch status
    setBatchDraws(prev => prev.map(b => 
      b.prize.id === prizeId ? { ...b, status: 'CONFIRMED' } : b
    ));
  };

  const handleRedrawItem = (prizeId: number) => {
     // Mark current winner as absent globally
     const item = batchDraws.find(b => b.prize.id === prizeId);
     if (!item) return;

     setEmployees(prev => prev.map(e => 
      e.id === item.winner.id ? { ...e, isPresent: false } : e
     ));

     // Re-spin ONLY this item
     // Must calculate exclude list based on OTHER current batch winners
     setTimeout(() => {
        // Current batch winners (excluding the one we are redrawing)
        const currentBatchWinnerIds = new Set(
          batchDraws.filter(b => b.prize.id !== prizeId).map(b => b.winner.id)
        );
        
        const candidates = getEligibleCandidates(currentBatchWinnerIds);
        if (candidates.length === 0) {
          alert("No candidates left for redraw!");
          return;
        }

        const newWinner = candidates[Math.floor(Math.random() * candidates.length)];

        setBatchDraws(prev => prev.map(b => {
          if (b.prize.id === prizeId) {
             return { ...b, winner: newWinner, status: 'SPINNING' };
          }
          return b;
        }));

        // Stop spinning after 12s
        setTimeout(() => {
           setBatchDraws(prev => prev.map(b => 
              b.prize.id === prizeId ? { ...b, status: 'REVEALED' } : b
           ));
        }, 12000);
     }, 100);
  };

  const handleFinishBatch = () => {
    setBatchDraws([]);
    setShowConfetti(false);
  };

  // --- REPORT GENERATION ---
  const handleDownloadReport = () => {
    const drawnPrizes = prizes.filter(p => p.winnerId !== null);
    const sortedPrizes = [...drawnPrizes].sort((a, b) => (a.drawnAt || 0) - (b.drawnAt || 0));

    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Draw No.,Segment Name,Prize Name,Prize No.,Emp No,Emp Name,Designation,EN Attendance Status,Drawing Status\n";

    sortedPrizes.forEach((prize, index) => {
      const winner = employees.find(e => e.id === prize.winnerId);
      if (winner) {
        const safeName = `"${winner.name.replace(/"/g, '""')}"`;
        const safeDesignation = `"${winner.designation.replace(/"/g, '""')}"`;
        const safePrizeName = `"${prize.name.replace(/"/g, '""')}"`;
        const safeCategory = `"${prize.category.replace(/"/g, '""')}"`;

        const row = [
          index + 1,
          safeCategory,
          safePrizeName,
          prize.id,
          winner.empNo,
          safeName,
          safeDesignation,
          winner.attendanceStatus,
          "Kept"
        ].join(",");
        csvContent += row + "\n";
      }
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "DHL_ICON_Raffle_Results.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const nextBatchPreview = getNextBatchPrizes();
  const nextPrizeMain = nextBatchPreview[0];
  const isBatchActive = batchDraws.length > 0;
  const allBatchConfirmed = isBatchActive && batchDraws.every(b => b.status === 'CONFIRMED');
  const allPrizesDrawn = prizes.every(p => p.winnerId !== null);
  
  // For spinning animation
  const currentEligibleCandidates = getEligibleCandidates();

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-[#ffcb05]">
      <Confetti active={showConfetti} />

      {/* --- HEADER --- */}
      <header className="px-8 py-6 flex justify-between items-center bg-white border-b-2 border-gray-100 mb-6">
        <div>
           <h1 className="text-5xl font-black tracking-tighter uppercase italic text-[#d71635]">
             Employee Night 2025
           </h1>
           <p className="text-sm font-bold text-gray-400 tracking-widest uppercase mt-1">
             Raffle Draw {employees.length > 0 && `• ${employees.length} Participants`}
           </p>
        </div>
        
        <div className="flex gap-4 items-center">
          <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept=".csv,.txt" />
          <button onClick={() => fileInputRef.current?.click()} className="text-gray-300 hover:text-black transition-colors flex items-center gap-2 font-bold text-sm">
            <Upload size={18} /> UPLOAD LIST
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 pb-32">
        
        {/* --- DRAW AREA --- */}
        <section className="mb-12 min-h-[500px] flex flex-col items-center justify-center">
          {isBatchActive ? (
            <div className="w-full flex flex-col items-center">
               <div className={`w-full grid gap-6 ${batchDraws.length === 1 ? 'grid-cols-1 max-w-4xl' : batchDraws.length === 2 ? 'grid-cols-2 max-w-6xl' : 'grid-cols-1 md:grid-cols-3 max-w-full'}`}>
                  {batchDraws.map((item) => (
                    <RollingCard 
                      key={item.prize.id}
                      item={item}
                      onAccept={() => handleAcceptItem(item.prize.id)}
                      onRedraw={() => handleRedrawItem(item.prize.id)}
                      candidates={currentEligibleCandidates}
                      layoutMode={batchDraws.length > 1 ? 'grid' : 'single'}
                    />
                  ))}
               </div>
               
               {allBatchConfirmed && (
                 <div className="mt-12 animate-bounce">
                    <button 
                      onClick={handleFinishBatch}
                      className="bg-black text-white text-2xl font-black uppercase tracking-widest px-12 py-4 rounded-full shadow-2xl border-4 border-white hover:bg-gray-900"
                    >
                      Start Next Draw
                    </button>
                 </div>
               )}
            </div>
          ) : (
            nextPrizeMain ? (
              <div className="text-center w-full max-w-4xl mx-auto animate-fade-in bg-white rounded-3xl p-8 md:p-12 shadow-2xl border-8 border-gray-100">
                
                {/* READY TO DRAW BOX */}
                <div className="bg-[#ffcb05] border-4 border-black p-10 rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mb-10 transition-transform hover:scale-[1.02]">
                  <div className="text-2xl md:text-3xl font-black uppercase tracking-widest mb-4 border-b-2 border-black pb-2 inline-block text-black">
                    {nextPrizeMain.category}
                  </div>
                  <div className="text-5xl md:text-7xl font-black uppercase leading-tight text-black">
                    {nextPrizeMain.name}
                  </div>
                  {nextBatchPreview.length > 1 && (
                     <div className="mt-2 text-xl font-bold">
                        Prizes #{nextBatchPreview.map(p => p.id).join(', #')}
                     </div>
                  )}
                </div>

                <div className="space-y-6">
                   <div className="text-2xl font-bold text-gray-400 uppercase tracking-[0.5em]">Ready to Draw</div>
                   <div className="text-9xl font-black text-gray-900">
                      #{nextPrizeMain.id}
                      {nextBatchPreview.length > 1 && <span className="text-4xl text-gray-400 ml-4">thru #{nextBatchPreview[nextBatchPreview.length-1].id}</span>}
                   </div>
                </div>
                
                <div className="mt-12">
                  <button
                    onClick={handleDrawClick}
                    disabled={employees.length === 0}
                    className="
                      bg-[#ffcb05] text-[#d71635] text-4xl font-black uppercase tracking-[0.2em] px-24 py-10
                      rounded-2xl shadow-[12px_12px_0px_0px_#991b1b] hover:shadow-[6px_6px_0px_0px_#991b1b]
                      hover:translate-y-1 hover:scale-105 transition-all
                      border-8 border-[#d71635] disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none
                    "
                  >
                    DRAW NOW
                  </button>
                </div>
              </div>
            ) : (
               <div className="flex flex-col items-center gap-8 animate-fade-in py-12">
                  <div className="text-6xl font-black text-green-500 uppercase tracking-widest">All Prizes Drawn!</div>
                  {allPrizesDrawn && (
                    <button
                      onClick={handleDownloadReport}
                      className="flex items-center gap-3 bg-[#ffcb05] text-black text-2xl font-black px-12 py-6 rounded-xl border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all"
                    >
                      <Download size={32} />
                      GENERATE & DOWNLOAD FINAL REPORT
                    </button>
                  )}
               </div>
            )
          )}
        </section>

        {/* --- RESULTS LIST --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="order-1">
            <div className="flex flex-col gap-1 mb-6 border-b-4 border-[#d71635] pb-2">
               <div className="bg-[#d71635] text-white font-bold text-xs px-2 py-1 self-start">32nd - 40th</div>
               <h3 className="font-black text-xl uppercase italic text-[#d71635]">Kitchen Cargo</h3>
            </div>
            <div className="space-y-1">
              {prizes.filter(p => p.category === PrizeCategory.KITCHEN).sort((a, b) => b.id - a.id).map(prize => (
                  <ResultRow 
                    key={prize.id} 
                    prize={prize} 
                    winner={employees.find(e => e.id === prize.winnerId)} 
                    active={batchDraws.some(b => b.prize.id === prize.id)} 
                  />
              ))}
            </div>
          </div>

          <div className="order-2">
            <div className="flex flex-col gap-1 mb-6 border-b-4 border-[#ffcb05] pb-2">
               <div className="bg-[#ffcb05] text-black font-bold text-xs px-2 py-1 self-start">21st - 31st</div>
               <h3 className="font-black text-xl uppercase italic text-black">Express Home Treasure</h3>
            </div>
            <div className="space-y-1">
              {prizes.filter(p => p.category === PrizeCategory.HOME).sort((a, b) => b.id - a.id).map(prize => (
                  <ResultRow 
                    key={prize.id} 
                    prize={prize} 
                    winner={employees.find(e => e.id === prize.winnerId)} 
                    active={batchDraws.some(b => b.prize.id === prize.id)} 
                  />
              ))}
            </div>
          </div>

          <div className="order-3">
            <div className="flex flex-col gap-1 mb-6 border-b-4 border-black pb-2">
              <div className="bg-black text-white font-bold text-xs px-2 py-1 self-start">1st - 20th</div>
              <h3 className="font-black text-xl uppercase italic">Express Iconic Collection</h3>
            </div>
             <div className="space-y-1">
              {prizes.filter(p => p.category === PrizeCategory.ICONIC).sort((a, b) => b.id - a.id).map(prize => (
                  <ResultRow 
                    key={prize.id} 
                    prize={prize} 
                    winner={employees.find(e => e.id === prize.winnerId)} 
                    active={batchDraws.some(b => b.prize.id === prize.id)} 
                  />
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;