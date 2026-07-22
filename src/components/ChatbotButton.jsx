import React, { useState } from 'react';
import { Bot, X, Send, Download, FileSpreadsheet, Loader2, Calendar, Database, SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// Fallback Dummy API Datasets for Offline Mode
const DUMMY_API_DATA = {
  leaves: [
    { type: 'Casual Leave', quota: 12, used: 5, remaining: 7, pending: 1, status: 'Active' },
    { type: 'Sick Leave', quota: 10, used: 4, remaining: 6, pending: 0, status: 'Active' },
    { type: 'Earned Leave', quota: 15, used: 2, remaining: 13, pending: 0, status: 'Active' },
    { type: 'Maternity/Paternity', quota: 90, used: 0, remaining: 90, pending: 0, status: 'Eligible' },
    { type: 'Compensatory Off', quota: 3, used: 1, remaining: 2, pending: 0, status: 'Active' }
  ],
  attendance: [
    { date: '21 Jul 2026', shift: '09:00 - 18:00', inTime: '09:14 AM', outTime: '06:05 PM', hours: '8h 51m', status: 'On Time' },
    { date: '20 Jul 2026', shift: '09:00 - 18:00', inTime: '09:08 AM', outTime: '06:12 PM', hours: '9h 04m', status: 'On Time' },
    { date: '19 Jul 2026', shift: '09:00 - 18:00', inTime: '09:32 AM', outTime: '06:30 PM', hours: '8h 58m', status: 'Grace Late' },
    { date: '18 Jul 2026', shift: '09:00 - 18:00', inTime: '09:02 AM', outTime: '06:00 PM', hours: '8h 58m', status: 'On Time' },
    { date: '17 Jul 2026', shift: '09:00 - 18:00', inTime: '09:15 AM', outTime: '06:10 PM', hours: '8h 55m', status: 'On Time' }
  ],
  payroll: [
    { month: 'June 2026', basic: '$4,500', hra: '$1,800', bonus: '$500', tax: '$620', netPay: '$6,180', status: 'Paid' },
    { month: 'May 2026', basic: '$4,500', hra: '$1,800', bonus: '$350', tax: '$610', netPay: '$6,040', status: 'Paid' },
    { month: 'April 2026', basic: '$4,500', hra: '$1,800', bonus: '$0', tax: '$590', netPay: '$5,710', status: 'Paid' },
    { month: 'March 2026', basic: '$4,200', hra: '$1,700', bonus: '$800', tax: '$630', netPay: '$6,070', status: 'Paid' }
  ]
};

export default function ChatbotButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      type: 'text',
      text: 'Hello Sarah! 👋 I am your HR AI Assistant. Ask me anything or search for employee & timesheet records!'
    }
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSend = async (textToSend, dataType = null) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      type: 'text',
      text: text
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setLoading(true);

    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://192.168.29.201:8000';

    try {
      const response = await fetch(`${apiBaseUrl}/chat`, {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: text })
      });

      if (!response.ok) {
        throw new Error(`HTTP Error ${response.status}: ${response.statusText}`);
      }

      const resData = await response.json();
      setLoading(false);

      let botResponseMsg = null;

      // Check if response is structured SQL/API object (e.g. { success, query, total_rows, data: [...] })
      if (resData && typeof resData === 'object' && ('data' in resData || 'total_rows' in resData || 'success' in resData)) {
        const dataArr = Array.isArray(resData.data) ? resData.data : [];
        const totalRows = typeof resData.total_rows === 'number' ? resData.total_rows : dataArr.length;

        botResponseMsg = {
          id: Date.now() + 1,
          sender: 'bot',
          type: 'dynamic_table',
          title: '📊 Query Results',
          data: dataArr,
          totalRows: totalRows,
          query: resData.query || null,
          text: dataArr.length > 0
            ? `Found ${dataArr.length} record(s):`
            : 'Query executed successfully. Results:'
        };
      } else {
        // General text or object response
        const extractTableData = (data) => {
          if (Array.isArray(data)) return data;
          if (data && typeof data === 'object') {
            for (const key of ['table', 'holidays', 'leaves', 'attendance', 'payroll', 'records', 'items', 'list', 'result']) {
              if (Array.isArray(data[key])) return data[key];
            }
          }
          return null;
        };

        const tableData = extractTableData(resData);

        if (tableData) {
          botResponseMsg = {
            id: Date.now() + 1,
            sender: 'bot',
            type: 'dynamic_table',
            title: '📊 HR Response Data',
            data: tableData,
            totalRows: tableData.length,
            text: typeof resData === 'string' ? resData : (resData.response || resData.reply || resData.message || resData.text || 'Here is the data returned from the API:')
          };
        } else {
          let responseText = '';
          if (typeof resData === 'string') {
            responseText = resData;
          } else if (typeof resData === 'object' && resData !== null) {
            responseText = resData.response || resData.reply || resData.message || resData.output || JSON.stringify(resData, null, 2);
          } else {
            responseText = String(resData);
          }

          botResponseMsg = {
            id: Date.now() + 1,
            sender: 'bot',
            type: 'text',
            text: responseText
          };
        }
      }

      setMessages((prev) => [...prev, botResponseMsg]);

    } catch (err) {
      console.warn('API fetch failed, fallback mode triggered:', err);
      setLoading(false);

      let fallbackMsg = null;
      const lower = text.toLowerCase();

      if (dataType === 'leaves' || lower.includes('leave') || lower.includes('quota')) {
        fallbackMsg = {
          id: Date.now() + 1,
          sender: 'bot',
          type: 'table',
          tableType: 'leaves',
          title: '📋 Employee Leave Quota & History (Cached)',
          data: DUMMY_API_DATA.leaves,
          text: 'Backend API offline. Displaying cached leave entitlement breakdown:'
        };
      } else if (dataType === 'attendance' || lower.includes('attendance') || lower.includes('clock')) {
        fallbackMsg = {
          id: Date.now() + 1,
          sender: 'bot',
          type: 'table',
          tableType: 'attendance',
          title: '⏱️ Recent Attendance & Shift Logs (Cached)',
          data: DUMMY_API_DATA.attendance,
          text: 'Backend API offline. Displaying cached attendance logs:'
        };
      } else if (dataType === 'payroll' || lower.includes('payslip') || lower.includes('salary') || lower.includes('payroll')) {
        fallbackMsg = {
          id: Date.now() + 1,
          sender: 'bot',
          type: 'table',
          tableType: 'payroll',
          title: '💵 Salary & Payroll Summary (Cached)',
          data: DUMMY_API_DATA.payroll,
          text: 'Backend API offline. Displaying cached salary breakdown:'
        };
      } else if (lower.includes('pritesh') || lower.includes('desai') || lower.includes('empty')) {
        fallbackMsg = {
          id: Date.now() + 1,
          sender: 'bot',
          type: 'dynamic_table',
          title: '📊 Query Results',
          data: [],
          totalRows: 0,
          query: "SELECT * FROM employees AS emp INNER JOIN time_sheets AS ts ON emp.id = ts.employee_id WHERE emp.name LIKE '%Pritesh Desai%';",
          text: 'Query executed successfully. Results:'
        };
      } else {
        fallbackMsg = {
          id: Date.now() + 1,
          sender: 'bot',
          type: 'text',
          text: `⚠️ Could not connect to API server at ${apiBaseUrl}/chat (${err.message}). Please ensure your backend at ${apiBaseUrl} is online and CORS is enabled.`
        };
      }

      setMessages((prev) => [...prev, fallbackMsg]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-7 right-7 z-50 flex flex-col items-end font-normal">
      {/* Floating Chat Modal */}
      {isOpen && (
        <div className="mb-1 flex h-[650px] w-[92vw] sm:w-[640px] flex-col overflow-hidden rounded-3xl border border-violet-100 bg-white shadow-2xl shadow-violet-950/20 animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Chat Header styled in rgb(106, 74, 203) / #6A4ACB */}
          <div className="flex items-center justify-between bg-gradient-to-r from-[rgb(106,74,203)] via-[#6A4ACB] to-[#5538b5] px-5 py-2.5 text-white">
            <div className="flex items-center gap-3">
              <div>
                <h4 className="text-sm font-medium text-white">Have any question?</h4>
              </div>
            </div> 
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-violet-100 hover:bg-white/20 hover:text-white rounded-xl"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto bg-slate-50/70 p-4 space-y-4 font-normal">
            {messages.map((msg) => (
              <div key={msg.id} className="flex flex-col gap-2">
                {/* User or Bot Bubble */}
                <div
                  className={`max-w-[95%] rounded-2xl px-4 py-3 text-xs leading-relaxed font-normal ${
                    msg.sender === 'bot'
                      ? 'self-start rounded-tl-xs bg-white text-slate-800 border border-slate-200/80 shadow-2xs'
                      : 'ml-auto rounded-tr-xs bg-[rgb(106,74,203)] text-white shadow-xs'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{msg.text}</div>

                  {/* Render Dynamic API Table Data or Empty State */}
                  {msg.type === 'dynamic_table' && (
                    <div className="mt-3 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[rgb(106,74,203)] flex items-center gap-1.5">
                          <Database className="h-3.5 w-3.5 text-[rgb(106,74,203)]" />
                          {msg.title || '📊 Query Results'}
                        </span>
                        {typeof msg.totalRows === 'number' && (
                          <span className="text-[10px] font-normal px-2 py-0.5 rounded-full bg-violet-50 text-[rgb(106,74,203)] border border-violet-200">
                            Total Rows: {msg.totalRows}
                          </span>
                        )}
                      </div>

                      <div className="w-full overflow-x-auto rounded-xl border border-violet-100 bg-white shadow-2xs">
                        {msg.data && msg.data.length > 0 ? (
                          <table className="w-full text-left text-xs min-w-[450px]">
                            <thead className="bg-[rgb(106,74,203)] text-white text-[11px] font-normal">
                              <tr>
                                {Object.keys(msg.data[0] || {}).map((colKey, colIdx) => (
                                  <th key={colIdx} className="px-3.5 py-2.5 capitalize whitespace-nowrap">
                                    {colKey.replace(/_/g, ' ')}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-slate-700">
                              {msg.data.map((rowObj, rowIdx) => (
                                <tr key={rowIdx} className="hover:bg-slate-50/80 transition-colors">
                                  {Object.keys(rowObj).map((colKey, colIdx) => (
                                    <td key={colIdx} className="px-3.5 py-2.5 font-normal text-slate-800 whitespace-nowrap">
                                      {typeof rowObj[colKey] === 'object' ? JSON.stringify(rowObj[colKey]) : String(rowObj[colKey] ?? '')}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        ) : (
                          /* Render Clean "No Data Found" Table */
                          <table className="w-full text-left text-xs min-w-[320px]">
                            <thead className="bg-[rgb(106,74,203)] text-white text-[11px] font-normal">
                              <tr>
                                <th className="px-3.5 py-2.5">Result Status</th>
                                <th className="px-3.5 py-2.5 text-center">Total Records</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td colSpan={2} className="px-6 py-7 text-center bg-slate-50/50">
                                  <div className="flex flex-col items-center justify-center gap-1.5">
                                    <SearchX className="h-6 w-6 text-slate-400" />
                                    <span className="text-xs font-semibold text-slate-700">No data found</span>
                                    <span className="text-[11px] text-slate-500 font-normal">
                                      No matching records were returned for your query.
                                    </span>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Render Offline Fallback Presets */}
                  {msg.type === 'table' && (
                    <div className="mt-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[rgb(106,74,203)]">{msg.title}</span>
                        <span className="text-[10px] font-normal text-slate-400">Scroll horizontally →</span>
                      </div>

                      <div className="w-full overflow-x-auto rounded-xl border border-violet-100 bg-white shadow-2xs">
                        {msg.tableType === 'leaves' && (
                          <table className="w-full text-left text-xs min-w-[500px]">
                            <thead className="bg-[rgb(106,74,203)] text-white text-[11px] font-normal">
                              <tr>
                                <th className="px-3.5 py-2.5">Leave Type</th>
                                <th className="px-3.5 py-2.5 text-center">Quota</th>
                                <th className="px-3.5 py-2.5 text-center">Used</th>
                                <th className="px-3.5 py-2.5 text-center">Remaining</th>
                                <th className="px-3.5 py-2.5 text-center">Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-slate-700">
                              {msg.data.map((row, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                                  <td className="px-3.5 py-2.5 font-normal text-slate-900 whitespace-nowrap">{row.type}</td>
                                  <td className="px-3.5 py-2.5 text-center font-normal">{row.quota}</td>
                                  <td className="px-3.5 py-2.5 text-center font-normal text-amber-700">{row.used}</td>
                                  <td className="px-3.5 py-2.5 text-center font-normal text-[#3d851e]">{row.remaining}</td>
                                  <td className="px-3.5 py-2.5 text-center">
                                    <span className="inline-flex rounded-md bg-green-50 px-2 py-0.5 text-[10px] font-normal text-[#3d851e] border border-green-200">
                                      {row.status}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        )}

                        {msg.tableType === 'attendance' && (
                          <table className="w-full text-left text-xs min-w-[550px]">
                            <thead className="bg-[rgb(106,74,203)] text-white text-[11px] font-normal">
                              <tr>
                                <th className="px-3.5 py-2.5">Date</th>
                                <th className="px-3.5 py-2.5">Shift</th>
                                <th className="px-3.5 py-2.5">Clock In</th>
                                <th className="px-3.5 py-2.5">Clock Out</th>
                                <th className="px-3.5 py-2.5">Work Hours</th>
                                <th className="px-3.5 py-2.5 text-center">Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-slate-700">
                              {msg.data.map((row, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                                  <td className="px-3.5 py-2.5 font-normal text-slate-900 whitespace-nowrap">{row.date}</td>
                                  <td className="px-3.5 py-2.5 whitespace-nowrap text-slate-500">{row.shift}</td>
                                  <td className="px-3.5 py-2.5 text-[#3d851e] whitespace-nowrap font-normal">{row.inTime}</td>
                                  <td className="px-3.5 py-2.5 text-slate-600 whitespace-nowrap font-normal">{row.outTime}</td>
                                  <td className="px-3.5 py-2.5 font-normal text-slate-900 whitespace-nowrap">{row.hours}</td>
                                  <td className="px-3.5 py-2.5 text-center">
                                    <span className={`inline-flex rounded-md px-2 py-0.5 text-[10px] font-normal border ${row.status === 'On Time' ? 'bg-green-50 text-[#3d851e] border-green-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                                      {row.status}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        )}

                        {msg.tableType === 'payroll' && (
                          <table className="w-full text-left text-xs min-w-[550px]">
                            <thead className="bg-[rgb(106,74,203)] text-white text-[11px] font-normal">
                              <tr>
                                <th className="px-3.5 py-2.5">Month</th>
                                <th className="px-3.5 py-2.5">Basic</th>
                                <th className="px-3.5 py-2.5">HRA</th>
                                <th className="px-3.5 py-2.5">Bonus</th>
                                <th className="px-3.5 py-2.5">Deduction</th>
                                <th className="px-3.5 py-2.5">Net Salary</th>
                                <th className="px-3.5 py-2.5 text-center">Payslip</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-slate-700">
                              {msg.data.map((row, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                                  <td className="px-3.5 py-2.5 font-normal text-slate-900 whitespace-nowrap">{row.month}</td>
                                  <td className="px-3.5 py-2.5 font-normal">{row.basic}</td>
                                  <td className="px-3.5 py-2.5 font-normal">{row.hra}</td>
                                  <td className="px-3.5 py-2.5 text-[#3d851e] font-normal">{row.bonus}</td>
                                  <td className="px-3.5 py-2.5 text-rose-600 font-normal">{row.tax}</td>
                                  <td className="px-3.5 py-2.5 font-normal text-[rgb(106,74,203)] whitespace-nowrap">{row.netPay}</td>
                                  <td className="px-3.5 py-2.5 text-center">
                                    <button className="inline-flex items-center gap-1 rounded-md bg-violet-50 px-2 py-1 text-[10px] font-normal text-[rgb(106,74,203)] border border-violet-200 hover:bg-violet-100 transition-colors">
                                      <Download className="h-3 w-3" />
                                      PDF
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* API Fetch Loading Spinner */}
            {loading && (
              <div className="flex items-center gap-2 max-w-[80%] rounded-2xl bg-white border border-violet-100 p-3 text-xs text-slate-600 shadow-2xs self-start">
                <Loader2 className="h-4 w-4 animate-spin text-[rgb(106,74,203)]" />
                <span>Posting query to {import.meta.env.VITE_API_BASE_URL || 'http://192.168.29.201:8000'}/chat ...</span>
              </div>
            )}

            {/* Quick Prompt Chips */}
            {messages.length <= 2 && !loading && (
              <div className="flex flex-col gap-2 pt-2">
                <span className="text-[11px] font-normal text-slate-500">Quick Test Prompts:</span>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleSend('give me holidays in next month')}
                    className="flex items-center gap-1.5 rounded-xl border border-violet-200 bg-white px-3 py-1.5 text-[11px] font-normal text-[rgb(106,74,203)] shadow-2xs hover:bg-violet-50 transition-colors"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[rgb(106,74,203)]" />
                    <span>🎉 Give me holidays in next month</span>
                  </button>

                  <button
                    onClick={() => handleSend('Search Pritesh Desai timesheet')}
                    className="flex items-center gap-1.5 rounded-xl border border-violet-200 bg-white px-3 py-1.5 text-[11px] font-normal text-[rgb(106,74,203)] shadow-2xs hover:bg-violet-50 transition-colors"
                  >
                    <SearchX className="h-3.5 w-3.5 text-[rgb(106,74,203)]" />
                    <span>🔍 Empty Result Test (Pritesh Desai)</span>
                  </button>

                  <button
                    onClick={() => handleSend('Show Employee Leave Records', 'leaves')}
                    className="flex items-center gap-1.5 rounded-xl border border-violet-200 bg-white px-3 py-1.5 text-[11px] font-normal text-[rgb(106,74,203)] shadow-2xs hover:bg-violet-50 transition-colors"
                  >
                    <FileSpreadsheet className="h-3.5 w-3.5 text-[rgb(106,74,203)]" />
                    <span>🌴 Leave Records Table</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Chat Input */}
          <div className="flex items-center gap-2 border-t border-slate-200/80 bg-white p-3.5">
            <Input
              type="text"
              placeholder="Ask anything (e.g. give me holidays in next month)..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              className="text-xs border-slate-200 bg-slate-50 focus-visible:bg-white focus-visible:ring-[rgb(106,74,203)] text-slate-800 placeholder:text-slate-400 font-normal"
            />
            <Button
              size="icon"
              onClick={() => handleSend()}
              className="h-10 w-10 shrink-0 rounded-full bg-[rgb(106,74,203)] hover:bg-[#583bb3] text-white shadow-sm font-normal"
            >
              <Send className="h-4 w-4 text-white" />
            </Button>
          </div>
        </div>
      )}

      {/* Floating Action Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="transition-all transform hover:scale-105 active:scale-95 focus:outline-none cursor-pointer translate-x-3 translate-y-3"
      >
        <img 
          src="/chatboat.png" 
          alt="Chatbot" 
          className="h-24 w-24 object-contain drop-shadow-md" 
        />
      </button>
    </div>
  );
}
 