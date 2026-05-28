
import React, { useState, useMemo, useEffect } from 'react';
import { useSimulationContext } from '../../context/SimulationContext';
import { ToothStatus, Patient, ToothState } from '../../types';
import { TREATMENTS } from '../../constants';

// --- New Themed Modals based on Screenshots ---

const ItemizeInsEstimatesModal: React.FC<{
    procedures: any[];
    insPercentage: number;
    initialEstimates: Record<string, number>;
    onClose: () => void;
    onUpdate: (estimates: Record<string, number>) => void;
}> = ({ procedures, insPercentage, initialEstimates, onClose, onUpdate }) => {
    const [localEstimates, setLocalEstimates] = useState<Record<string, string>>(
        procedures.reduce((acc, p) => {
            const existing = initialEstimates[p.id];
            acc[p.id] = existing !== undefined ? existing.toFixed(2) : ((p.fee || 0) * (insPercentage / 100)).toFixed(2);
            return acc;
        }, {} as any)
    );

    return (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center z-[150] p-4">
            <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-lg overflow-hidden animate-scale-in">
                <div className="bg-[#6366f1] p-6 text-white flex justify-between items-center">
                    <h3 className="text-sm font-black uppercase tracking-widest">Itemize Ins. Estimates</h3>
                    <button onClick={onClose} className="hover:rotate-90 transition-transform p-1">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4"><path d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
                
                <div className="p-8 space-y-4 max-h-[60vh] overflow-y-auto custom-scrollbar">
                    {procedures.map((p, idx) => (
                        <div key={idx} className="flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.03)] group hover:border-indigo-200 transition-all">
                            <div className="w-16 h-16 bg-[#6366f1] rounded-2xl flex flex-col items-center justify-center text-white shrink-0 shadow-lg shadow-indigo-100">
                                <span className="text-[10px] font-black uppercase tracking-tighter opacity-70">Tooth</span>
                                <span className="text-xl font-black">#{p.toothNumber}</span>
                            </div>
                            <div className="flex-grow">
                                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-0.5">{p.procedure}</p>
                                <p className="text-[11px] font-bold text-slate-300">Fee: ${(p.fee || 0).toFixed(2)}</p>
                            </div>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-indigo-400 font-bold">$</span>
                                <input 
                                    type="text" 
                                    value={localEstimates[p.id]} 
                                    onChange={(e) => setLocalEstimates({...localEstimates, [p.id]: e.target.value})}
                                    className="w-32 py-3 pl-7 pr-4 border-2 border-slate-50 focus:border-indigo-500 rounded-xl outline-none text-right font-black text-slate-800 transition-all bg-slate-50/50" 
                                />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="p-8 border-t bg-gray-50/50 flex flex-col items-center gap-4">
                    <button 
                        onClick={() => { 
                            const numericResults: Record<string, number> = {};
                            Object.entries(localEstimates).forEach(([id, val]) => {
                                // FIX: Explicitly cast 'val' to string as TypeScript might infer it as 'unknown' in strict mode, preventing it from being passed to parseFloat.
                                numericResults[id] = parseFloat(val as string) || 0;
                            });
                            onUpdate(numericResults); 
                        }}
                        className="w-full py-4 bg-[#6366f1] text-white rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-xl hover:bg-indigo-700 transition-all active:scale-95"
                    >
                        Update Estimates
                    </button>
                    <button onClick={onClose} className="text-[10px] font-black uppercase text-slate-400 tracking-widest hover:text-slate-600">Cancel</button>
                </div>
            </div>
        </div>
    );
};

const GlobalPayerPortionModal: React.FC<{
    onClose: () => void;
    onApply: (percentage: number) => void;
}> = ({ onClose, onApply }) => {
    const [percentage, setPercentage] = useState('80');

    return (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center z-[150] p-4">
            <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-sm overflow-hidden animate-scale-in">
                <div className="bg-[#6366f1] p-6 text-white flex justify-between items-center">
                    <h3 className="text-sm font-black uppercase tracking-widest">Global Payer Portion</h3>
                    <button onClick={onClose} className="hover:rotate-90 transition-transform p-1">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4"><path d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                <div className="p-10 space-y-8 text-center">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-relaxed">Set a bulk coverage percentage for all items in the active plan presentation.</p>
                    
                    <div className="relative group">
                        <div className="absolute inset-0 bg-indigo-50 rounded-3xl -m-2 opacity-0 group-focus-within:opacity-100 transition-all blur-xl"></div>
                        <div className="relative flex items-center justify-center border-4 border-slate-50 group-focus-within:border-indigo-100 rounded-3xl p-6 transition-all">
                             <input 
                                type="text" 
                                value={percentage} 
                                onChange={(e) => setPercentage(e.target.value)}
                                className="w-24 text-6xl font-black text-indigo-600 outline-none bg-transparent text-center"
                            />
                            <span className="text-4xl font-black text-slate-200">%</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-4 gap-2">
                        {['0', '50', '80', '100'].map(val => (
                            <button 
                                key={val} 
                                onClick={() => setPercentage(val)}
                                className={`py-3 rounded-xl border-2 font-black text-xs transition-all ${percentage === val ? 'bg-[#6366f1] border-[#6366f1] text-white shadow-lg' : 'bg-white text-indigo-400 border-slate-50 hover:border-indigo-200'}`}
                            >
                                {val}%
                            </button>
                        ))}
                    </div>

                    <div className="pt-4 flex flex-col items-center gap-4">
                        <button 
                            onClick={() => { onApply(Number(percentage)); }}
                            className="w-full py-4 bg-[#6366f1] text-white rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-xl hover:bg-indigo-700 transition-all active:scale-95"
                        >
                            Apply Bulk %
                        </button>
                        <button onClick={onClose} className="text-[10px] font-black uppercase text-slate-400 tracking-widest hover:text-slate-600">Cancel</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const BenefitOverridesModal: React.FC<{
    onClose: () => void;
    onSave: () => void;
}> = ({ onClose, onSave }) => {
    return (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center z-[150] p-4">
            <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-sm overflow-hidden animate-scale-in">
                <div className="bg-[#6366f1] p-6 text-white flex justify-between items-center">
                    <h3 className="text-sm font-black uppercase tracking-widest">Benefit Overrides</h3>
                    <button onClick={onClose} className="hover:rotate-90 transition-transform p-1">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4"><path d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                <div className="p-8 space-y-8">
                    <div className="space-y-4">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b pb-2">Toggle Processing Rules</h4>
                        
                        <div className="space-y-3">
                            <OverrideToggle label="Apply Standard Deductible" sub="Include $50 per-patient deductible in math." defaultChecked />
                            <OverrideToggle label="Override Downgrade Logic" sub="Ignore standard amalgam-to-composite downgrades." />
                            <OverrideToggle label="Force OON Fee Schedule" sub="Estimate based on UCR instead of Payer Max." />
                        </div>
                    </div>

                    <div className="pt-4">
                        <button 
                            onClick={onSave}
                            className="w-full py-4 bg-[#6366f1] text-white rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-xl hover:bg-indigo-700 transition-all active:scale-95"
                        >
                            Save Rules
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const OverrideToggle: React.FC<{ label: string; sub: string; defaultChecked?: boolean }> = ({ label, sub, defaultChecked }) => {
    const [checked, setChecked] = useState(!!defaultChecked);
    return (
        <div onClick={() => setChecked(!checked)} className="flex items-center gap-6 p-5 rounded-2xl bg-slate-50/50 border border-slate-50 cursor-pointer transition-all hover:bg-slate-100 group">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${checked ? 'bg-[#6366f1] text-white shadow-lg' : 'bg-white text-transparent border-2 border-slate-200'}`}>
                 <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4"><path d="M5 13l4 4L19 7" /></svg>
            </div>
            <div className="flex-grow">
                <p className="text-[11px] font-black text-slate-700 uppercase tracking-tight leading-none mb-1">{label}</p>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter leading-tight">{sub}</p>
            </div>
        </div>
    );
};

// --- Estimate Document Modal ---

const EstimateDocumentModal: React.FC<{
    patient: Patient;
    procedures: any[];
    estimateOverrides: Record<string, number>;
    onClose: () => void;
}> = ({ patient, procedures, estimateOverrides, onClose }) => {
    const total = procedures.reduce((sum, p) => sum + (p.fee || 0), 0);
    const insPercentage = patient.primaryInsurance?.coveragePercentage || 0;
    
    const insEstTotal = procedures.reduce((sum, p) => {
        const override = estimateOverrides[p.id];
        return sum + (override !== undefined ? override : (p.fee || 0) * (insPercentage / 100));
    }, 0);
    
    const patientEstTotal = total - insEstTotal;

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[150] p-4">
            <div className="bg-white w-full max-w-4xl max-h-full overflow-y-auto rounded-sm shadow-2xl flex flex-col border border-gray-400">
                <div className="p-8 space-y-10">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-2xl font-black text-blue-900 tracking-tighter uppercase">Treatment Estimate</h1>
                            <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Office ID: SIM-DENT-001</p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs font-black text-gray-800 uppercase">Prepared For:</p>
                            <p className="text-sm font-bold text-gray-600">{patient.lastName}, {patient.firstName}</p>
                            <p className="text-[10px] text-gray-400">Chart: {patient.chartNumber}</p>
                        </div>
                    </div>

                    <div className="border border-gray-200">
                        <table className="w-full text-xs">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr className="text-[9px] font-black text-gray-500 uppercase tracking-widest">
                                    <th className="px-4 py-3 text-left">Tooth</th>
                                    <th className="px-4 py-3 text-left">ADA Code</th>
                                    <th className="px-4 py-3 text-left">Description</th>
                                    <th className="px-4 py-3 text-right">Fee</th>
                                    <th className="px-4 py-3 text-right">Insurance Est.</th>
                                    <th className="px-4 py-3 text-right">Patient Portion</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {procedures.map((p, i) => {
                                    const override = estimateOverrides[p.id];
                                    const pIns = override !== undefined ? override : (p.fee || 0) * (insPercentage / 100);
                                    const pPt = (p.fee || 0) - pIns;
                                    return (
                                        <tr key={i} className="hover:bg-gray-50">
                                            <td className="px-4 py-3 font-bold">#{p.toothNumber}</td>
                                            <td className="px-4 py-3 font-mono text-blue-600">D{Math.floor(Math.random() * 9000) + 1000}</td>
                                            <td className="px-4 py-3 font-medium text-gray-700">{p.procedure}</td>
                                            <td className="px-4 py-3 text-right">${(p.fee || 0).toFixed(2)}</td>
                                            <td className="px-4 py-3 text-right text-green-600 font-bold">${pIns.toFixed(2)}</td>
                                            <td className="px-4 py-3 text-right font-black text-gray-900">${pPt.toFixed(2)}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                            <tfoot className="bg-gray-900 text-white font-black">
                                <tr>
                                    <td colSpan={3} className="px-4 py-4 text-right uppercase text-[10px] tracking-widest text-gray-400">Total Project Value</td>
                                    <td className="px-4 py-4 text-right">${total.toFixed(2)}</td>
                                    <td className="px-4 py-4 text-right text-green-400">${insEstTotal.toFixed(2)}</td>
                                    <td className="px-4 py-4 text-right text-lg">${patientEstTotal.toFixed(2)}</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>

                    <div className="grid grid-cols-2 gap-10">
                        <div className="space-y-4">
                            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b pb-1">Insurance Notes</h4>
                            <p className="text-[10px] text-gray-500 leading-relaxed italic">
                                This is an estimate only based on your current insurance plan ({patient.primaryInsurance?.company}). 
                                Actual coverage may vary once the claim is adjudicated by the payer. Pre-authorization is recommended for all major services.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b pb-1">Patient Signature</h4>
                            <div className="h-16 border-b-2 border-dashed border-gray-300"></div>
                            <p className="text-[10px] text-gray-400 text-center">I authorize the proposed treatment plan as outlined above.</p>
                        </div>
                    </div>
                </div>

                <div className="p-4 bg-gray-50 border-t flex justify-end gap-3">
                    <button onClick={onClose} className="px-6 py-2 text-xs font-black uppercase text-gray-500 hover:text-gray-700">Close</button>
                    <button onClick={() => window.print()} className="px-8 py-2 bg-blue-600 text-white rounded shadow-lg text-xs font-black uppercase tracking-widest hover:bg-blue-700">Print Form</button>
                </div>
            </div>
        </div>
    );
};

// --- Summary View ---

const TreatmentPlannerSummary: React.FC<{ onSelectPatient: (id: number) => void }> = ({ onSelectPatient }) => {
    const { state } = useSimulationContext();
    const [searchTerm, setSearchTerm] = useState('');

    const worklist = useMemo(() => {
        const list = state.patients.map(p => {
            const planned = p.chart.filter(t => t.status === ToothStatus.TreatmentPlanned);
            const totalValue = planned.reduce((sum, t) => sum + (t.fee || 0), 0);
            const insCoverage = p.primaryInsurance?.coveragePercentage || 0;
            const insEst = totalValue * (insCoverage / 100);
            const aging = Math.floor(Math.random() * 60) + 1;

            return {
                id: p.id,
                name: `${p.lastName}, ${p.firstName}`,
                chartNumber: p.chartNumber || 'N/A',
                procedureCount: planned.length,
                totalValue,
                insEst,
                patientPortion: totalValue - insEst,
                lastVisit: p.lastVisitDate || 'N/A',
                aging,
                procedures: planned.map(t => t.procedure).join(', ')
            };
        }).filter(item => item.procedureCount > 0);

        return list.filter(p => 
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
            p.chartNumber.toLowerCase().includes(searchTerm.toLowerCase())
        ).sort((a, b) => b.totalValue - a.totalValue);
    }, [state.patients, searchTerm]);

    const metrics = useMemo(() => {
        const totalBacklog = worklist.reduce((sum, p) => sum + p.totalValue, 0);
        const totalProcs = worklist.reduce((sum, p) => sum + p.procedureCount, 0);
        const highValueCases = worklist.filter(p => p.totalValue > 1500).length;
        const totalAwaitingPreAuth = Math.floor(worklist.length * 0.4);
        
        return { totalBacklog, totalProcs, highValueCases, totalAwaitingPreAuth };
    }, [worklist]);

    return (
        <div className="flex flex-col h-full bg-gray-100 p-4 space-y-6 overflow-auto animate-slide-in-from-right">
             <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border">
                <div>
                    <h2 className="text-2xl font-black text-slate-800 tracking-tight">Clinical Production Dashboard</h2>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Global Treatment Plan Backlog • {state.patients.length} Patients Evaluated</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 bg-slate-800 text-white rounded-lg text-[10px] font-black uppercase hover:bg-slate-700 shadow-md">Export Worklist</button>
                    <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-[10px] font-black uppercase hover:bg-indigo-700 shadow-md">Bulk Call List</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <KPICard title="Proposed Revenue" value={`$${metrics.totalBacklog.toLocaleString()}`} icon="🏛️" color="indigo" />
                <KPICard title="High-Value Plans" value={metrics.highValueCases} icon="💎" color="blue" />
                <KPICard title="Total Procedures" value={metrics.totalProcs} icon="⚙️" color="purple" />
                <KPICard title="Awaiting Pre-Auth" value={metrics.totalAwaitingPreAuth} icon="📡" color="orange" />
            </div>

            <div className="bg-white rounded-2xl shadow-xl border flex flex-col flex-grow min-h-0 overflow-hidden">
                <div className="p-4 border-b bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="relative w-full md:w-96">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">🔍</span>
                        <input 
                            type="text" 
                            placeholder="Find unscheduled cases..." 
                            className="w-full pl-10 pr-4 py-2.5 border-2 border-slate-200 rounded-xl text-sm outline-none focus:ring-4 focus:ring-indigo-100 transition-all font-medium"
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <div className="overflow-auto flex-grow">
                    <table className="min-w-full divide-y divide-gray-200 text-sm">
                        <thead className="bg-slate-50 sticky top-0 z-10 shadow-sm font-black uppercase text-[10px] text-slate-500">
                            <tr>
                                <th className="px-6 py-4 text-left">Priority</th>
                                <th className="px-6 py-4 text-left">Patient</th>
                                <th className="px-6 py-4 text-left">Plan Overview</th>
                                <th className="px-6 py-4 text-right">Value</th>
                                <th className="px-6 py-4 text-right">Aging</th>
                                <th className="px-6 py-4"></th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-100">
                            {worklist.map(p => (
                                <tr key={p.id} className="hover:bg-indigo-50/30 transition-colors">
                                    <td className="px-6 py-4"><PriorityBadge value={p.totalValue} /></td>
                                    <td className="px-6 py-4">
                                        <div className="font-black text-slate-800">{p.name}</div>
                                        <div className="text-[10px] text-slate-400 font-bold uppercase">ID: {p.chartNumber}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-xs text-slate-600 truncate max-w-xs">{p.procedures}</div>
                                        <div className="text-[10px] text-indigo-500 font-bold">{p.procedureCount} Items</div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="text-sm font-black text-slate-900">${p.totalValue.toLocaleString()}</div>
                                        <div className="text-[10px] text-green-600 font-bold">Est Ins: ${p.insEst.toLocaleString()}</div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className={`text-xs font-bold ${p.aging > 30 ? 'text-red-500' : 'text-slate-500'}`}>{p.aging} Days</div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button onClick={() => onSelectPatient(p.id)} className="text-[10px] bg-slate-800 text-white px-4 py-2 rounded-lg font-black uppercase transition-all hover:bg-slate-900">Details</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const KPICard: React.FC<{ title: string; value: string | number; icon: string; color: string }> = ({ title, value, icon, color }) => {
    const variants: any = {
        blue: 'border-blue-500 bg-blue-50 text-blue-700',
        green: 'border-green-500 bg-green-50 text-green-700',
        orange: 'border-orange-500 bg-orange-50 text-orange-700',
        purple: 'border-purple-500 bg-purple-50 text-purple-700',
        indigo: 'border-indigo-500 bg-indigo-50 text-indigo-700',
    };
    return (
        <div className={`p-5 rounded-2xl border-l-8 shadow-sm bg-white ${variants[color]}`}>
            <div className="flex justify-between items-center mb-1 opacity-60">
                <span className="text-[11px] font-black uppercase tracking-wider">{title}</span>
                <span className="text-xl">{icon}</span>
            </div>
            <div className="text-3xl font-black">{value}</div>
        </div>
    );
};

const PriorityBadge: React.FC<{ value: number }> = ({ value }) => {
    if (value >= 2000) return <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-[10px] font-black uppercase border border-red-200">High</span>;
    if (value >= 1000) return <span className="px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 text-[10px] font-black uppercase border border-orange-200">Med</span>;
    return <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-black uppercase border border-blue-200">Gen</span>;
};

// --- Main Module ---

const TreatmentPlanner: React.FC = () => {
    const { state, dispatch } = useSimulationContext();
    const { patients, selectedPatientId } = state;
    const [localView, setLocalView] = useState<'summary' | 'detail'>(selectedPatientId ? 'detail' : 'summary');
    
    // Workflow States
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeModal, setActiveModal] = useState<'itemize' | 'global_portion' | 'overrides' | 'formal_estimate' | null>(null);
    const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
    
    // Core functional state for calculations
    const [estimateOverrides, setEstimateOverrides] = useState<Record<string, number>>({});

    const patient = patients.find(p => p.id === selectedPatientId);

    const handleSelectPatient = (id: number) => {
        dispatch({ type: 'SELECT_PATIENT', payload: id });
        setLocalView('detail');
        setSelectedIndices([]);
        setEstimateOverrides({}); // Clear overrides when switching patients
    };

    const handleBackToSummary = () => {
        setLocalView('summary');
        dispatch({ type: 'SELECT_PATIENT', payload: null });
        setSelectedIndices([]);
    };

    if (localView === 'summary' || !patient) {
        return <TreatmentPlannerSummary onSelectPatient={handleSelectPatient} />;
    }

    // Mapping planned items to have stable unique IDs within the view session
    const plannedTreatments = patient.chart
        .filter(t => t.status === ToothStatus.TreatmentPlanned)
        .map((t, idx) => ({ ...t, id: `tp-${t.toothNumber}-${idx}` }));

    const handleItemizedUpdate = (newEstimates: Record<string, number>) => {
        setEstimateOverrides(prev => ({ ...prev, ...newEstimates }));
        setActiveModal(null);
        dispatch({ type: 'ADD_TOAST', payload: { message: 'Itemized estimates applied to plan.', type: 'success' } });
        dispatch({ type: 'LOG_ACTION', payload: { type: 'itemize_estimates', details: { count: Object.keys(newEstimates).length } } });
    };

    const handleGlobalApply = (percentage: number) => {
        const newOverrides: Record<string, number> = {};
        selectedIndices.forEach(idx => {
            const item = plannedTreatments[idx];
            newOverrides[item.id] = (item.fee || 0) * (percentage / 100);
        });
        setEstimateOverrides(prev => ({ ...prev, ...newOverrides }));
        setActiveModal(null);
        dispatch({ type: 'ADD_TOAST', payload: { message: `Global coverage applied at ${percentage}%.`, type: 'success' } });
        dispatch({ type: 'LOG_ACTION', payload: { type: 'bulk_percentage_estimate', details: { percentage, count: selectedIndices.length } } });
    };

    const handlePostToLedger = () => {
        if (selectedIndices.length === 0) {
            alert('Please select at least one procedure to post.');
            return;
        }

        const selectedItems = selectedIndices.map(idx => plannedTreatments[idx]);
        const today = new Date().toISOString().split('T')[0];

        selectedItems.forEach(item => {
            dispatch({
                type: 'ADD_LEDGER_ENTRY',
                payload: {
                    patientId: patient.id,
                    entry: {
                        date: today,
                        code: TREATMENTS.find(t => t.name === item.procedure)?.code || 'D9999',
                        description: item.procedure || 'Clinical Service',
                        charge: item.fee || 0,
                        payment: 0,
                        writeOff: 0
                    }
                }
            });
        });

        const chartUpdates: any[] = selectedItems.map(item => ({
            toothNumber: item.toothNumber,
            status: ToothStatus.Completed,
            procedure: item.procedure,
            fee: item.fee
        }));

        dispatch({ type: 'BULK_UPDATE_CHART', payload: { patientId: patient.id, updates: chartUpdates } });
        dispatch({ type: 'ADD_TOAST', payload: { message: `${selectedIndices.length} procedures billed to ledger.`, type: 'success' }});
        setSelectedIndices([]);
    };

    return (
        <div className="bg-white h-full shadow-lg rounded-md overflow-hidden flex flex-col animate-slide-in-from-right relative">
            {/* Header Toolbar */}
            <div className="p-3 border-b bg-white flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <button onClick={handleBackToSummary} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    </button>
                    <div>
                        <h2 className="text-lg font-bold text-slate-800 tracking-tight">Case Presentation: {patient.lastName}, {patient.firstName}</h2>
                        <div className="flex items-center gap-3 text-[10px] font-black text-slate-400 uppercase tracking-tighter">
                            <span>Chart: {patient.chartNumber}</span>
                            <span className="text-slate-300">|</span>
                            <span>Ins: {patient.primaryInsurance?.company || 'None'}</span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-4 relative">
                    <button 
                        onClick={() => selectedIndices.length > 0 ? setActiveModal('formal_estimate') : alert('Select procedures first')}
                        className="px-6 py-2 bg-[#1e293b] text-white rounded-md text-[11px] font-black uppercase shadow-sm hover:bg-slate-900 transition-all"
                    >
                        CREATE ESTIMATE
                    </button>
                    <button 
                        onClick={handlePostToLedger}
                        className="px-6 py-2 bg-[#10b981] text-white rounded-md text-[11px] font-black uppercase shadow-sm hover:bg-emerald-600 transition-all"
                    >
                        POST TO LEDGER / BILL
                    </button>
                    <div className="relative group">
                        <button 
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="px-6 py-2 bg-[#6366f1] text-white rounded-md text-[11px] font-black uppercase shadow-sm hover:bg-indigo-700 transition-all flex items-center gap-3"
                        >
                            ENTER ESTIMATE
                            <svg className={`w-3.5 h-3.5 transition-transform ${isMenuOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" /></svg>
                        </button>
                        {isMenuOpen && (
                            <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-2xl z-[100] overflow-hidden animate-fade-in-fast p-1">
                                <button onClick={() => { setIsMenuOpen(false); if(selectedIndices.length>0) setActiveModal('itemize'); else alert('Select procedures first'); }} className="w-full text-left px-5 py-4 text-[10px] font-black uppercase text-slate-600 hover:bg-indigo-50 hover:text-[#6366f1] transition-all rounded-xl">Itemize by Procedure</button>
                                <div className="h-px bg-slate-50 mx-4"></div>
                                <button onClick={() => { setIsMenuOpen(false); if(selectedIndices.length>0) setActiveModal('global_portion'); else alert('Select procedures first'); }} className="w-full text-left px-5 py-4 text-[10px] font-black uppercase text-slate-600 hover:bg-indigo-50 hover:text-[#6366f1] transition-all rounded-xl">Total Payer Portion</button>
                                <div className="h-px bg-slate-50 mx-4"></div>
                                <button onClick={() => { setIsMenuOpen(false); setActiveModal('overrides'); }} className="w-full text-left px-5 py-4 text-[10px] font-black uppercase text-slate-600 hover:bg-indigo-50 hover:text-[#6366f1] transition-all rounded-xl">Apply Benefit Overrides</button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex-grow overflow-auto p-6 bg-slate-50/30">
                {plannedTreatments.length > 0 ? (
                    <div className="max-w-5xl mx-auto space-y-6">
                        <div className="bg-white border rounded-2xl shadow-xl overflow-hidden">
                             <div className="bg-slate-800 px-6 py-4 text-white flex justify-between items-center">
                                <h3 className="text-sm font-black uppercase tracking-widest">Active Planned Procedures</h3>
                                <span className="text-[11px] font-bold text-slate-400 bg-white/10 px-3 py-1 rounded-full">{selectedIndices.length} Procedures Selected</span>
                            </div>
                            <table className="min-w-full divide-y divide-slate-100 text-sm">
                                <thead className="bg-slate-50 font-black uppercase text-[10px] text-slate-500">
                                    <tr>
                                        <th className="px-6 py-4 text-center w-12">
                                            <input 
                                                type="checkbox" 
                                                className="h-5 w-5 rounded border-slate-300 text-[#6366f1] focus:ring-indigo-500" 
                                                checked={selectedIndices.length === plannedTreatments.length}
                                                onChange={(e) => setSelectedIndices(e.target.checked ? plannedTreatments.map((_, i) => i) : [])}
                                            />
                                        </th>
                                        <th className="px-6 py-4 text-left">Tooth</th>
                                        <th className="px-6 py-4 text-left">Description</th>
                                        <th className="px-6 py-4 text-right">Fee</th>
                                        <th className="px-6 py-4 text-right">Ins Est.</th>
                                        <th className="px-6 py-4 text-right">Pt Portion</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-slate-50 font-medium text-slate-700">
                                    {plannedTreatments.map((treatment, idx) => {
                                        const fee = treatment.fee || 0;
                                        const insPercentage = patient.primaryInsurance?.coveragePercentage || 0;
                                        
                                        // Dynamic math based on overrides
                                        const override = estimateOverrides[treatment.id];
                                        const insEst = override !== undefined ? override : fee * (insPercentage / 100);
                                        const patientPortion = fee - insEst;
                                        
                                        const isSelected = selectedIndices.includes(idx);

                                        return (
                                            <tr key={idx} className={`hover:bg-indigo-50/50 transition-colors ${isSelected ? 'bg-indigo-50' : ''}`}>
                                                <td className="px-6 py-5 text-center">
                                                    <input 
                                                        type="checkbox" 
                                                        checked={isSelected}
                                                        onChange={() => setSelectedIndices(prev => prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx])}
                                                        className="h-5 w-5 text-[#6366f1] border-slate-300 rounded focus:ring-indigo-500" 
                                                    />
                                                </td>
                                                <td className="px-6 py-5 font-black text-slate-900 text-base">#{treatment.toothNumber}</td>
                                                <td className="px-6 py-5 text-slate-800">{treatment.procedure}</td>
                                                <td className="px-6 py-5 text-right text-slate-400 italic">${fee.toFixed(2)}</td>
                                                <td className="px-6 py-5 text-right text-green-600 font-black">${insEst.toFixed(2)}</td>
                                                <td className="px-6 py-5 text-right font-black text-indigo-800 text-lg">${patientPortion.toFixed(2)}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400 py-32 opacity-40">
                        <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-5xl mb-6 shadow-inner">📋</div>
                        <p className="text-center font-black uppercase tracking-widest text-sm">No Pending Treatment</p>
                    </div>
                )}
            </div>

            {/* Modals Rendering */}
            {activeModal === 'itemize' && (
                <ItemizeInsEstimatesModal 
                    procedures={selectedIndices.map(idx => plannedTreatments[idx])}
                    insPercentage={patient.primaryInsurance?.coveragePercentage || 0}
                    initialEstimates={estimateOverrides}
                    onClose={() => setActiveModal(null)}
                    onUpdate={handleItemizedUpdate}
                />
            )}

            {activeModal === 'global_portion' && (
                <GlobalPayerPortionModal 
                    onClose={() => setActiveModal(null)}
                    onApply={handleGlobalApply}
                />
            )}

            {activeModal === 'overrides' && (
                <BenefitOverridesModal 
                    onClose={() => setActiveModal(null)}
                    onSave={() => {
                        dispatch({ type: 'ADD_TOAST', payload: { message: 'Benefit overrides updated.', type: 'info' }});
                        setActiveModal(null);
                    }}
                />
            )}

            {activeModal === 'formal_estimate' && (
                <EstimateDocumentModal 
                    patient={patient}
                    procedures={selectedIndices.map(idx => plannedTreatments[idx])}
                    estimateOverrides={estimateOverrides}
                    onClose={() => setActiveModal(null)}
                />
            )}
        </div>
    );
};

export default TreatmentPlanner;
