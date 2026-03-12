import React, { useState } from 'react';
import { 
  Layout, 
  Files, 
  Search, 
  GitBranch, 
  Play, 
  Blocks, 
  Command, 
  Keyboard, 
  Zap, 
  ChevronRight, 
  Monitor, 
  Settings,
  Terminal,
  MousePointer2,
  Globe,
  Cpu
} from 'lucide-react';

const App = () => {
  const [activeSection, setActiveSection] = useState('layout');

  const shortcuts = [
    { key: 'Ctrl + P', desc: 'ค้นหาและเปิดไฟล์อย่างรวดเร็ว', mac: 'Cmd + P' },
    { key: 'Ctrl + Shift + P', desc: 'เปิด Command Palette (สั่งงานทุกอย่าง)', mac: 'Cmd + Shift + P' },
    { key: 'Ctrl + B', desc: 'เปิด/ปิด แถบ Side Bar ด้านข้าง', mac: 'Cmd + B' },
    { key: 'Ctrl + `', desc: 'เปิด/ปิด Terminal ด้านล่าง', mac: 'Ctrl + `' },
    { key: 'Alt + Up/Down', desc: 'ย้ายบรรทัดโค้ดขึ้นหรือลง', mac: 'Opt + Up/Down' },
    { key: 'Ctrl + /', desc: 'เปิด/ปิด Comment บรรทัดนั้น', mac: 'Cmd + /' },
  ];

  const extensions = [
    { name: 'Thai Language Pack', desc: 'เปลี่ยนเมนูเป็นภาษาไทยยยยยยจ้าพี่', icon: <Globe className="text-blue-500" /> },
    { name: 'Live Server', desc: 'ดูตัวอย่างหน้าเว็บแบบ Real-time', icon: <Zap className="text-yellow-500" /> },
    { name: 'Prettier', desc: 'จัด Format โค้ดให้สวยงามอัตโนมัติ', icon: <Layout className="text-emerald-500" /> },
    { name: 'GitHub Copilot', desc: 'ผู้ช่วยเขียนโค้ดด้วย AI', icon: <Cpu className="text-purple-500" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 p-4 md:p-8">
      {/* Header */}
      <header className="max-w-5xl mx-auto text-center mb-12">
        <div className="inline-flex items-center justify-center p-3 bg-blue-600 rounded-2xl mb-4 shadow-lg shadow-blue-200">
          <Monitor className="text-white w-10 h-10" />
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-2">คู่มือการใช้งาน VS Code เบื้องต้นแรก</h1>
        <p className="text-lg text-slate-600">เครื่องมือเขียนโค้ดที่ทรงพลังและได้รับความนิยมสูงสุดในโลก</p>
      </header>

      <main className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Section 1: UI Layout */}
        <section className="md:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Layout className="w-5 h-5 text-blue-600" /> ส่วนประกอบของโปรแกรม
            </h2>
          </div>
          <div className="p-6">
            <div className="relative bg-slate-900 rounded-xl p-2 aspect-video shadow-2xl overflow-hidden border-4 border-slate-800">
              {/* Sidebar Mockup */}
              <div className="absolute left-0 top-0 bottom-0 w-10 bg-slate-800 flex flex-col items-center py-4 gap-4 border-r border-slate-700">
                <Files className="w-5 h-5 text-slate-400" />
                <Search className="w-5 h-5 text-slate-400" />
                <GitBranch className="w-5 h-5 text-slate-400" />
                <Play className="w-5 h-5 text-slate-400" />
                <Blocks className="w-5 h-5 text-blue-400" />
              </div>
              <div className="absolute left-10 top-0 bottom-0 w-32 bg-slate-800/50 border-r border-slate-700 p-2">
                <div className="h-2 w-16 bg-slate-700 rounded mb-2"></div>
                <div className="h-2 w-20 bg-slate-700 rounded mb-2"></div>
                <div className="h-2 w-14 bg-slate-700 rounded"></div>
              </div>
              {/* Editor Mockup */}
              <div className="ml-44 p-4">
                <div className="space-y-2">
                  <div className="h-3 w-3/4 bg-blue-500/20 rounded"></div>
                  <div className="h-3 w-1/2 bg-purple-500/20 rounded"></div>
                  <div className="h-3 w-2/3 bg-emerald-500/20 rounded"></div>
                </div>
              </div>
              {/* Status Bar */}
              <div className="absolute bottom-0 left-0 right-0 h-6 bg-blue-600 flex items-center px-4 justify-between">
                <div className="flex gap-2"><div className="w-2 h-2 rounded-full bg-white/50"></div></div>
                <div className="text-[10px] text-white/80">UTF-8 | LF | JavaScript</div>
              </div>

              {/* Tooltip Overlays */}
              <div className="absolute top-8 left-12 group cursor-pointer">
                <div className="w-4 h-4 bg-yellow-400 rounded-full animate-ping absolute"></div>
                <div className="w-4 h-4 bg-yellow-400 rounded-full relative"></div>
                <div className="absolute left-6 top-0 bg-white text-slate-900 text-xs font-bold px-2 py-1 rounded shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                  Activity Bar: แถบเมนูหลัก
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <h3 className="font-bold text-sm text-blue-600 mb-1">1. Activity Bar</h3>
                <p className="text-xs text-slate-500">ใช้สลับโหมด เช่น ดูไฟล์, ค้นหา, หรือติดตั้งส่วนเสริม</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <h3 className="font-bold text-sm text-blue-600 mb-1">2. Side Bar (Explorer)</h3>
                <p className="text-xs text-slate-500">แสดงรายการไฟล์และโฟลเดอร์ในโปรเจกต์</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <h3 className="font-bold text-sm text-blue-600 mb-1">3. Editor Area</h3>
                <p className="text-xs text-slate-500">พื้นที่หลักสำหรับพิมพ์และแก้ไขโค้ด</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <h3 className="font-bold text-sm text-blue-600 mb-1">4. Panel (Terminal)</h3>
                <p className="text-xs text-slate-500">ใช้พิมพ์คำสั่ง Command Line หรือดู Error</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Steps to Start */}
        <section className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 flex flex-col">
          <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
            <Zap className="w-5 h-5 text-orange-500" /> เริ่มใช้งานใน 3 ขั้นตอน
          </h2>
          <div className="space-y-6 flex-grow">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">1</div>
              <div>
                <h4 className="font-bold text-slate-800">เปิดโฟลเดอร์</h4>
                <p className="text-sm text-slate-500">File &gt; Open Folder เพื่อดึงไฟล์เข้าโปรแกรม</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">2</div>
              <div>
                <h4 className="font-bold text-slate-800">สร้างไฟล์ใหม่</h4>
                <p className="text-sm text-slate-500">คลิกขวาที่แถบซ้าย เลือก New File (ระบุนามสกุลไฟล์ด้วย)</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold">3</div>
              <div>
                <h4 className="font-bold text-slate-800">ติดตั้ง Extension</h4>
                <p className="text-sm text-slate-500">เพิ่มความสามารถให้โปรแกรมตามภาษาที่ใช้</p>
              </div>
            </div>
          </div>
          <div className="mt-8 p-4 bg-orange-50 rounded-2xl border border-orange-100">
            <p className="text-xs text-orange-700 italic font-medium">
              💡 Tip: อย่าลืมเปิด Workspace Trust ให้เป็น 'Yes' เพื่อให้ระบบทำงานได้เต็มประสิทธิภาพครับ
            </p>
          </div>
        </section>

        {/* Section 3: Shortcuts Table */}
        <section className="md:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
            <Keyboard className="w-5 h-5 text-purple-600" /> คีย์ลัดที่ควรจำ (Shortcuts)
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-400 text-sm uppercase tracking-wider">
                  <th className="pb-4 font-semibold">คำสั่ง</th>
                  <th className="pb-4 font-semibold">Windows/Linux</th>
                  <th className="pb-4 font-semibold">macOS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {shortcuts.map((s, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors group">
                    <td className="py-3 text-slate-700 font-medium">{s.desc}</td>
                    <td className="py-3"><kbd className="px-2 py-1 bg-slate-100 rounded text-xs border border-slate-200 shadow-sm">{s.key}</kbd></td>
                    <td className="py-3"><kbd className="px-2 py-1 bg-slate-100 rounded text-xs border border-slate-200 shadow-sm">{s.mac}</kbd></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 4: Extensions */}
        <section className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
            <Blocks className="w-5 h-5 text-emerald-600" /> แนะนำส่วนเสริม
          </h2>
          <div className="space-y-4">
            {extensions.map((ext, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all cursor-default">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shadow-sm">
                  {ext.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">{ext.name}</h4>
                  <p className="text-[11px] text-slate-500">{ext.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-3 bg-slate-900 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors">
            <Search className="w-4 h-4" /> ดูใน Marketplace
          </button>
        </section>

        {/* Footer / Pro Tips */}
        <section className="md:col-span-3 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl shadow-blue-100">
          <div className="flex flex-col md:row-reverse md:flex-row justify-between items-center gap-8">
            <div className="space-y-4 md:max-w-xl">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <Command className="w-8 h-8" /> เคล็ดลับจากมือโปร: Command Palette
              </h2>
              <p className="text-blue-100 leading-relaxed">
                จำไว้เพียงคีย์เดียวคือ <span className="bg-white/20 px-2 py-1 rounded font-mono text-white">Ctrl + Shift + P</span> 
                มันคือ "สมอง" ของ VS Code คุณสามารถสั่งเปลี่ยนธีม, ติดตั้งส่วนเสริม, 
                หรือค้นหาคำสั่งที่หาเมนูไม่เจอได้จากที่นี่ทั้งหมด!
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-white/10 rounded-full text-xs border border-white/20"># productivity</span>
                <span className="px-3 py-1 bg-white/10 rounded-full text-xs border border-white/20"># vscode-tips</span>
                <span className="px-3 py-1 bg-white/10 rounded-full text-xs border border-white/20"># coding-hacks</span>
              </div>
            </div>
            <div className="bg-white/10 p-4 rounded-3xl border border-white/20 backdrop-blur-sm">
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-inner">
                  <Settings className="text-blue-600 w-10 h-10 animate-spin-slow" />
                </div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-blue-200">System Ready</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="max-w-5xl mx-auto text-center mt-12 text-slate-400 text-sm">
        <p>© 2025 Guide by Gemini • จัดทำขึ้นเพื่อประกอบการเรียนรู้ VS Code</p>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}} />
    </div>
  );
};

export default App;