import React, { useState, useEffect } from 'react';
import { 
  Printer, 
  Settings, 
  History, 
  FileCode, 
  Bluetooth, 
  Hash, 
  Wifi, 
  Activity, 
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Menu,
  Terminal,
  FileJson,
  LayoutTemplate,
  Play,
  Copy,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// --- Types ---
type Tab = 'dashboard' | 'fleet' | 'templates' | 'history' | 'code';

interface PrintJob {
  id: string;
  name: string;
  printer: string;
  status: 'completed' | 'failed' | 'processing';
  timestamp: string;
}

// --- Mock Data ---
const RECENT_JOBS: PrintJob[] = [
  { id: '#JOB-98214', name: 'Asset_Label_V2', printer: 'Zebra ZT411', status: 'completed', timestamp: '2 mins ago' },
  { id: '#JOB-98213', name: 'Shipping_Manifest', printer: 'Honeywell PM43', status: 'failed', timestamp: '15 mins ago' },
  { id: '#JOB-98212', name: 'Inventory_Tag', printer: 'Sato CL4NX', status: 'processing', timestamp: 'Just now' },
];

const STATS_DATA = [
  { name: 'Mon', count: 120 },
  { name: 'Tue', count: 180 },
  { name: 'Wed', count: 150 },
  { name: 'Thu', count: 240 },
  { name: 'Fri', count: 190 },
  { name: 'Sat', count: 90 },
  { name: 'Sun', count: 40 },
];

// --- Components ---

const StatusBadge = ({ status }: { status: PrintJob['status'] }) => {
  const styles = {
    completed: 'status-online',
    failed: 'status-offline',
    processing: 'status-processing animate-pulse',
  };
  
  return (
    <span className={`status-pill ${styles[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[#020617] flex text-white font-sans">
      {/* Sidebar Navigation */}
      <aside className={`glass transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'} flex flex-col z-50`}>
        <div className="p-8 flex items-center gap-3 border-b border-white/10">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shrink-0 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
            <Printer size={22} />
          </div>
          {isSidebarOpen && (
            <div>
              <span className="font-bold text-lg tracking-tighter block leading-none">ThermalCore<span className="text-blue-500">SDK</span></span>
              <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest mt-1">v4.2.0 Enterprise</span>
            </div>
          )}
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <NavItem icon={<Activity size={20} />} label="Overview" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} isOpen={isSidebarOpen} />
          <NavItem icon={<Bluetooth size={20} />} label="Printer Fleet" active={activeTab === 'fleet'} onClick={() => setActiveTab('fleet')} isOpen={isSidebarOpen} />
          <NavItem icon={<LayoutTemplate size={20} />} label="Templates" active={activeTab === 'templates'} onClick={() => setActiveTab('templates')} isOpen={isSidebarOpen} />
          <NavItem icon={<History size={20} />} label="Print Log" active={activeTab === 'history'} onClick={() => setActiveTab('history')} isOpen={isSidebarOpen} />
          <NavItem icon={<FileCode size={20} />} label="SDK Source" active={activeTab === 'code'} onClick={() => setActiveTab('code')} isOpen={isSidebarOpen} />
        </nav>

        <div className="p-6 border-t border-white/10">
           <div className="flex items-center gap-3 mb-2">
             <div className="w-8 h-8 rounded bg-blue-600/20 flex items-center justify-center text-blue-400 text-xs font-bold border border-blue-500/30">DB</div>
             {isSidebarOpen && (
               <div>
                 <div className="text-xs font-semibold">Local DB Status</div>
                 <div className="text-[10px] text-emerald-400">Room Sync Active</div>
               </div>
             )}
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 glass px-8 flex items-center justify-between z-40">
          <div className="flex items-center gap-6">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-white/5 rounded-lg transition-colors text-slate-400">
              <Menu size={20} />
            </button>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="status-pill status-online">BT Connected</span>
                <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">Star MCP31-L</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="status-pill status-online">TCP/IP</span>
                <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">192.168.1.105:9100</span>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
             <button className="px-4 py-2 bg-white/10 text-white rounded-lg text-sm font-medium hover:bg-white/20 transition-all">Clear Cache</button>
             <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-500 transition-all shadow-[0_0_20px_rgba(59,130,246,0.2)]">Run Print Test</button>
          </div>
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-8 bg-[#020617]">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && <DashboardView key="dash" />}
            {activeTab === 'fleet' && <FleetView key="fleet" />}
            {activeTab === 'code' && <CodeView key="code" />}
            {activeTab === 'templates' && <TemplateView key="templates" />}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick, isOpen }: any) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
        active 
          ? 'bg-blue-600/10 text-blue-500 font-semibold border-r-2 border-blue-500' 
          : 'text-slate-400 hover:bg-white/5'
      }`}
    >
      <div className={active ? 'text-blue-500' : 'text-slate-500'}>{icon}</div>
      {isOpen && <span className="text-sm">{label}</span>}
    </button>
  );
}

// --- Views ---

function DashboardView() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-8"
    >
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard label="Job Status" value="Ready" subValue="Idle for 4m 21s" subColor="text-emerald-400" />
        <StatCard label="Total Tickets" value="1,248" subValue="+24 Today" subColor="text-slate-400" />
        <StatCard label="Connection Reliability" value="99.8%" subValue="Latency: 45ms" valueColor="text-emerald-400" subColor="text-slate-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* ESC/POS Command Debugger Simulation */}
        <div className="lg:col-span-12 glass p-6 rounded-2xl flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-white">ESC/POS Command Debugger</h3>
            <span className="text-[10px] font-mono text-slate-500">v.2026.05.11_LIVE</span>
          </div>
          <div className="bg-black/80 font-mono text-[11px] p-5 rounded-xl text-[#00ff41] border border-white/5 h-64 overflow-y-auto leading-relaxed">
             <div className="mb-1 opacity-60">[09:41:22] &gt; CONNECTING TO BT: 00:11:22:33:44:55</div>
             <div className="mb-1 opacity-60">[09:41:23] &gt; INITIALIZING ESC/POS ENGINE (80mm)</div>
             <div className="mb-1 opacity-60">[09:41:23] &gt; HEX: 1B 40 (Initialize Printer)</div>
             <div className="mb-1 text-blue-400 font-bold">[09:41:24] &gt; SENDING BITMAP DATA (QR CODE)</div>
             <div className="mb-1 opacity-80">[09:41:24] &gt; HEX: 1D 28 6B 04 00 31 41 32 00</div>
             <div className="mb-1 text-amber-400">[09:41:25] &gt; ALIGN_CENTER: 1B 61 01</div>
             <div className="mb-1">[09:41:25] &gt; TEXT: "THANK YOU FOR YOUR PURCHASE"</div>
             <div className="mb-1 opacity-80">[09:41:26] &gt; PARTIAL CUT: 1D 56 01</div>
             <div className="mb-1 text-emerald-400 font-bold underline">[09:41:26] &gt; PRINT SUCCESSFUL - JOB ID: 98214</div>
             <div className="animate-pulse inline-block w-2 h-4 bg-emerald-400 ml-1"></div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-8 glass p-6 rounded-2xl">
          <h3 className="text-lg font-bold mb-6 text-white">Print Performance (Daily Jobs)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={STATS_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <Tooltip 
                  contentStyle={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '12px' }}
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }} 
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Jobs */}
        <div className="lg:col-span-4 glass rounded-2xl flex flex-col">
          <div className="p-6 border-b border-white/10 flex justify-between items-center">
            <h3 className="font-bold text-white">Recent Print Queue</h3>
            <button className="text-xs text-blue-400 font-medium hover:underline">View All</button>
          </div>
          <div className="flex-1 divide-y divide-white/5 overflow-y-auto">
            {RECENT_JOBS.map((job) => (
              <div key={job.id} className="p-4 hover:bg-white/5 transition-colors flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/5 rounded-lg text-slate-400">
                    <Printer size={16} />
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-white">{job.name}</div>
                    <div className="text-[10px] text-slate-500 font-mono uppercase">{job.printer} • {job.timestamp}</div>
                  </div>
                </div>
                <StatusBadge status={job.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function FleetView() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Printer Management</h1>
          <p className="text-slate-400">Scan and configure industrial thermal units.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors text-white">
            <Wifi size={16} /> Add via IP
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-500 transition-colors shadow-lg shadow-blue-500/20">
            <Bluetooth size={16} /> Scan Bluetooth
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <PrinterCard name="Zebra ZT411" mac="00:1A:2B:3C:4D:5E" type="WiFi" status="ready" />
        <PrinterCard name="Sato CL4NX" mac="F4:8E:38:A1:B2:C3" type="Bluetooth" status="ready" />
        <PrinterCard name="Honeywell PM43" mac="00:26:42:11:22:33" type="IP" status="error" />
      </div>
    </motion.div>
  );
}

function PrinterCard({ name, mac, type, status }: any) {
  return (
    <div className="glass p-6 rounded-2xl hover:bg-white/5 transition-all cursor-pointer group shadow-sm">
      <div className="flex justify-between items-start mb-6">
        <div className="p-3 bg-blue-600/10 text-blue-500 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors border border-blue-500/20">
          <Printer size={24} />
        </div>
        <div className={`status-pill ${status === 'ready' ? 'status-online' : 'status-offline'}`}>
          {status.toUpperCase()}
        </div>
      </div>
      
      <h3 className="text-lg font-bold mb-1 text-white">{name}</h3>
      <div className="text-xs font-mono text-slate-500 mb-4">{mac}</div>
      
      <div className="flex items-center justify-between pt-4 border-t border-white/5">
        <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono uppercase tracking-wider">
          {type === 'WiFi' ? <Wifi size={14} /> : <Bluetooth size={14} />}
          {type} Connection
        </div>
        <div className="text-blue-500"><ChevronRight size={18} /></div>
      </div>
    </div>
  );
}

function StatCard({ label, value, subValue, subColor = "text-slate-400", valueColor = "text-white" }: any) {
  return (
    <div className="glass p-5 rounded-2xl">
      <div className="text-xs text-slate-400 uppercase tracking-wider mb-1 font-medium">{label}</div>
      <div className={`text-2xl font-bold ${valueColor}`}>{value}</div>
      <div className={`text-[10px] mt-2 font-medium ${subColor}`}>{subValue}</div>
    </div>
  );
}

function TemplateView() {
  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Ticket Templates</h1>
          <p className="text-slate-400">Design dynamic thermal structures using variable binding.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20">
            <Plus size={16} /> Create Template
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Editor Simulation */}
        <div className="glass p-6 rounded-2xl flex flex-col gap-6">
          <div>
            <label className="text-sm font-bold block mb-2 text-slate-300">Template Name</label>
            <input className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white" defaultValue="Standard_Logistics_V1" />
          </div>
          <div className="flex-1">
             <label className="text-sm font-bold block mb-2 text-slate-300">Structure (JSON/XML-Like)</label>
             <div className="font-mono text-[11px] bg-black/80 text-blue-400 p-5 rounded-xl h-64 overflow-auto border border-white/5">
               <pre>{`{
  "header": {
    "align": "CENTER",
    "image": "logo.png",
    "text": "{{company_text}}"
  },
  "body": [
    { "type": "divider" },
    { "type": "row", "labels": ["Date", "{{date}}"] },
    { "type": "row", "labels": ["Serial", "{{sn}}"] },
    { "type": "divider" },
    { "type": "barcode", "value": "{{sn}}", "height": 80 }
  ]
}`}</pre>
             </div>
          </div>
        </div>

        {/* Preview Simulation */}
        <div className="bg-slate-900/50 p-8 rounded-2xl flex items-start justify-center overflow-auto min-h-[500px] border border-white/5 relative">
          {/* Background Grid Pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
          
          <div className="paper-preview flex flex-col items-center relative z-10">
            <div className="w-full flex justify-center mb-6">
              <div className="w-16 h-16 bg-slate-100 flex items-center justify-center font-bold text-slate-400 border-2 border-slate-200">LOGO</div>
            </div>
            <div className="w-full text-center font-bold mb-2 text-black">LOGISTICS SYSTEMS INC.</div>
            <div className="w-full text-center text-[10px] mb-4 text-slate-600">Distribution Center North<br />Phone: +555-CORE-PRINT</div>
            <div className="w-full border-b border-dashed border-black mb-4"></div>
            <div className="w-full flex justify-between font-bold mb-2 text-black"><span>ITEM</span><span>TOTAL</span></div>
            <div className="w-full flex justify-between mb-1 text-black"><span>1x Pallet 48x40</span><span>$12.00</span></div>
            <div className="w-full flex justify-between mb-1 text-black"><span>2x Shrink Wrap</span><span>$14.00</span></div>
            <div className="w-full border-t border-black pt-2 flex justify-between font-bold text-lg text-black"><span>TOTAL</span><span>$26.00</span></div>
            <div className="mt-8 flex flex-col items-center gap-2">
              <div className="w-24 h-24 bg-black"></div>
              <div className="text-[8px] tracking-widest uppercase text-black font-bold">SCAN FOR TRACKING</div>
            </div>
            <div className="mt-12 text-center italic text-[9px] text-slate-500">Printed via Android SDK<br />Modern Architecture 2026</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CodeView() {
  const [selectedFile, setSelectedFile] = useState('EscPosEngine.kt');

  const files = [
    { name: 'EscPosEngine.kt', path: '/android/src/main/kotlin/com/printmaster/sdk/engine/EscPosEngine.kt' },
    { name: 'PrinterManager.kt', path: '/android/src/main/kotlin/com/printmaster/sdk/connection/PrinterConnectionManager.kt' }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass rounded-2xl flex flex-col h-[700px] overflow-hidden shadow-2xl"
    >
      <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center shrink-0">
        <div className="flex gap-4">
          {files.map(f => (
            <button 
              key={f.name}
              onClick={() => setSelectedFile(f.name)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${selectedFile === f.name ? 'bg-white/10 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
            >
              {f.name}
            </button>
          ))}
        </div>
        <button className="text-slate-400 p-2 hover:bg-white/5 rounded-lg transition-colors">
          <Copy size={18} />
        </button>
      </div>
      
      <div className="flex-1 overflow-auto bg-black font-mono text-[11px] p-6 leading-relaxed border-t border-white/5">
        <pre className="text-[#00ff41]">{selectedFile === 'EscPosEngine.kt' ? `package com.printmaster.sdk.engine

object EscPosEngine {
    private const val ESC = 0x1b.toByte()
    private const val GS = 0x1d.toByte()

    val INITIALIZE = byteArrayOf(ESC, 0x40)
    val CUT_PAPER = byteArrayOf(GS, 0x56, 0x42, 0x00)
    
    fun setAlign(align: Int): ByteArray {
        return byteArrayOf(ESC, 0x61, align.toByte())
    }

    fun generateQR(content: String, size: Int = 3): ByteArray {
        val storeData = content.toByteArray()
        val dataLen = storeData.size + 3
        val pL = (dataLen % 256).toByte()
        val pH = (dataLen / 256).toByte()
        // Binary logic for QR generation...
        return byteArrayOf(GS, 0x28, 0x6b) + storeData
    }
}` : `package com.printmaster.sdk.connection

import android.bluetooth.BluetoothDevice
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

class PrinterConnectionManager {
    suspend fun connectTcp(ip: String, port: Int = 9100): Socket? {
        return withContext(Dispatchers.IO) {
            try {
                val socket = Socket()
                socket.connect(InetSocketAddress(ip, port), 3000)
                socket
            } catch (e: Exception) { null }
        }
    }
}`}</pre>
      </div>
    </motion.div>
  );
}

