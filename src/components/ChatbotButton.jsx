import React, { useState, useEffect } from 'react';
import { Bot, X, Send, Download, FileSpreadsheet, Loader2, Calendar, Database, SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://tdxfswzsclkzywqhyebozw6mny0lygvi.lambda-url.ap-south-1.on.aws';
const CHAT_API_URL = import.meta.env.DEV
  ? '/api/chat'
  : `${API_BASE_URL.replace(/\/+$/, '')}/chat`;

export default function ChatbotButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      type: 'text',
      text: 'Hello Sarah!  I am your HR AI Assistant. Ask me anything or search for employee & timesheet records!'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    if (isOpen && employees.length === 0) {
      const fetchEmployees = async () => {
        try {
          const response = await fetch(CHAT_API_URL, {
            method: 'POST',
            headers: {
              'accept': 'application/json',
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: 'show all employees' })
          });
          if (response.ok) {
            const resData = await response.json();
            if (resData && Array.isArray(resData.data)) {
              const uniqueEmps = [];
              const seen = new Set();
              for (const emp of resData.data) {
                if (emp && emp.id && !seen.has(emp.id)) {
                  seen.add(emp.id);
                  uniqueEmps.push(emp);
                }
              }
              setEmployees(uniqueEmps);
            }
          }
        } catch (err) {
          console.warn('Failed to load employees list:', err);
        }
      };
      fetchEmployees();
    }
  }, [isOpen, employees.length]);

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

    let queryMessage = text;

    // Check if query is about timesheets
    const lowerQuery = text.toLowerCase();
    if (lowerQuery.includes('timesheet') || lowerQuery.includes('time sheet') || lowerQuery.includes('time_sheet')) {
      const matchedEmp = employees.find(emp => {
        if (!emp.name) return false;
        const empNameLower = emp.name.toLowerCase();
        if (lowerQuery.includes(empNameLower)) return true;
        
        // Reverse/permutation match (e.g. "Pritesh Desai" when DB has "Desai Pritesh")
        const nameParts = empNameLower.split(/\s+/).filter(part => part.length > 2);
        if (nameParts.length > 0 && nameParts.every(part => lowerQuery.includes(part))) {
          return true;
        }
        return false;
      });

      if (matchedEmp && matchedEmp.user_id) {
        queryMessage = `show all details of timesheets where employee_id is ${matchedEmp.user_id}`;
        console.log(`Intercepted timesheet query. Rewriting to: ${queryMessage}`);
      }
    }

    try {
      const response = await fetch(CHAT_API_URL, {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: queryMessage })
      });

      if (!response.ok) {
        throw new Error(`HTTP Error ${response.status}: ${response.statusText}`);
      }

      const resData = await response.json();
      setLoading(false);

      let botResponseMsg = null;

      // Check if response is structured SQL/API object (e.g. { success, query, total_rows, data: [...] })
      if (resData && typeof resData === 'object' && ('data' in resData || 'total_rows' in resData || 'success' in resData)) {
        const rawData = resData.data;
        const dataArr = Array.isArray(rawData) ? rawData : [];
        const totalRows = typeof resData.total_rows === 'number' ? resData.total_rows : dataArr.length;

        // Text replies (greetings, policy answers) arrive as a string or an array of strings:
        // show them as a paragraph, not as table rows.
        const isTextReply =
          typeof rawData === 'string' ||
          (dataArr.length > 0 && dataArr.every((item) => item === null || typeof item !== 'object'));
        const rowsArr = dataArr.filter((item) => item && typeof item === 'object');

        if (isTextReply) {
          const textParts = typeof rawData === 'string' ? [rawData] : dataArr;
          botResponseMsg = {
            id: Date.now() + 1,
            sender: 'bot',
            type: 'text',
            text: textParts.filter((part) => part !== null && part !== undefined && String(part).trim() !== '').join('\n\n')
          };
        } else if (rowsArr.length > 0) {
          botResponseMsg = {
            id: Date.now() + 1,
            sender: 'bot',
            type: 'dynamic_table',
            title: 'Search Results',
            data: rowsArr,
            totalRows: totalRows,
            query: resData.query || null,
            text: `I found the following records matching your request:`
          };
        } else {
          botResponseMsg = {
            id: Date.now() + 1,
            sender: 'bot',
            type: 'text',
            text: 'I couldn\'t find any records matching your request.'
          };
        }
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
            title: 'HR Response Data',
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
      console.error('API fetch failed:', err);
      setLoading(false);

      const errorMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        type: 'text',
        text: `API request failed: ${err instanceof Error ? err.message : 'Unknown network error'}. Check the server connection and CORS configuration.`
      };

      setMessages((prev) => [...prev, errorMsg]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-7 right-7 z-50 flex flex-col items-end font-medium">
      {/* Floating Chat Modal */}
      {isOpen && (
        <div className="mb-1 flex h-[650px] max-h-[calc(100vh-200px)] w-[92vw] sm:w-[640px] flex-col overflow-hidden rounded-2xl border border-[#d5deea] bg-white shadow-2xl shadow-[#0b1f3a]/20 animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Chat Header styled in navy #0b1f3a */}
          <div className="flex items-center justify-between bg-[#0b1f3a] px-5 py-3 text-white">
            <div className="flex items-center gap-3">
              <div>
                <h4 className="text-base font-semibold text-white">Have any question?</h4>
              </div>
            </div> 
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 text-slate-200 hover:bg-white/20 hover:text-white rounded-xl"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto bg-slate-50/70 p-4 space-y-4 font-medium">
            {messages.map((msg) => (
              <div key={msg.id} className="flex flex-col gap-2">
                {/* User or Bot Bubble */}
                <div
                  className={`max-w-[95%] rounded-2xl px-4 py-3 text-sm leading-relaxed font-medium ${
                    msg.sender === 'bot'
                      ? 'self-start rounded-tl-xs bg-white text-slate-800 border border-slate-200/80 shadow-2xs'
                      : 'ml-auto rounded-tr-xs bg-[#0b1f3a] text-white shadow-xs'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{msg.text}</div>

                  {/* Render Dynamic API Table Data or Empty State */}
                  {msg.type === 'dynamic_table' && (
                    <div className="mt-3 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#0b1f3a] inline-flex items-center gap-1.5">
                          <FileSpreadsheet className="h-3.5 w-3.5 shrink-0 text-[#0b1f3a]" />
                          <span className="leading-none">{msg.title || 'Search Results'}</span>
                        </span>
                        {typeof msg.totalRows === 'number' && (
                          <span className="text-[8px] font-normal px-2 py-0.5 rounded-full bg-[#eef2f8] text-[#0b1f3a] border border-[#c3cfe0]">
                            Total Results: {msg.totalRows}
                          </span>
                        )}
                      </div>

                      <div className="w-full overflow-x-auto rounded-xl border border-[#d5deea] bg-white shadow-2xs">
                        {msg.data && msg.data.length > 0 ? (
                          <table className="w-full text-left text-sm min-w-[450px]">
                            <thead className="bg-[#0b1f3a] text-white text-xs font-semibold">
                              <tr>
                                {Object.keys(msg.data[0] || {}).map((colKey, colIdx) => (
                                  <th key={colIdx} className="px-3.5 py-2.5 capitalize whitespace-nowrap font-semibold">
                                    {colKey.replace(/_/g, ' ')}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-slate-700">
                              {msg.data.map((rowObj, rowIdx) => (
                                <tr key={rowIdx} className="hover:bg-slate-50/80 transition-colors">
                                  {Object.keys(rowObj).map((colKey, colIdx) => (
                                    <td key={colIdx} className="px-3.5 py-2.5 font-medium text-slate-800 whitespace-nowrap">
                                      {typeof rowObj[colKey] === 'object' ? JSON.stringify(rowObj[colKey]) : String(rowObj[colKey] ?? '')}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        ) : (
                          /* Render Clean "No Data Found" Table */
                          <table className="w-full text-left text-sm min-w-[320px]">
                            <thead className="bg-[#0b1f3a] text-white text-xs font-semibold">
                              <tr>
                                <th className="px-3.5 py-2.5 font-semibold">Result Status</th>
                                <th className="px-3.5 py-2.5 text-center font-semibold">Total Records</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td colSpan={2} className="px-6 py-7 text-center bg-slate-50/50">
                                  <div className="flex flex-col items-center justify-center gap-1.5">
                                    <SearchX className="h-6 w-6 text-slate-400" />
                                    <span className="text-sm font-semibold text-slate-700">No data found</span>
                                    <span className="text-xs text-slate-500 font-medium">
                                      No matching records were found.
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
                        <span className="text-xs font-semibold text-[#0b1f3a]">{msg.title}</span>
                        <span className="text-[10px] font-normal text-slate-400">Scroll horizontally →</span>
                      </div>

                      <div className="w-full overflow-x-auto rounded-xl border border-[#d5deea] bg-white shadow-2xs">
                        {msg.tableType === 'leaves' && (
                          <table className="w-full text-left text-sm min-w-[500px]">
                            <thead className="bg-[#0b1f3a] text-white text-xs font-semibold">
                              <tr>
                                <th className="px-3.5 py-2.5 font-semibold">Leave Type</th>
                                <th className="px-3.5 py-2.5 text-center font-semibold">Quota</th>
                                <th className="px-3.5 py-2.5 text-center font-semibold">Used</th>
                                <th className="px-3.5 py-2.5 text-center font-semibold">Remaining</th>
                                <th className="px-3.5 py-2.5 text-center font-semibold">Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-slate-700">
                              {msg.data.map((row, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                                  <td className="px-3.5 py-2.5 font-medium text-slate-900 whitespace-nowrap">{row.type}</td>
                                  <td className="px-3.5 py-2.5 text-center font-medium">{row.quota}</td>
                                  <td className="px-3.5 py-2.5 text-center font-medium text-amber-700">{row.used}</td>
                                  <td className="px-3.5 py-2.5 text-center font-medium text-[#3d851e]">{row.remaining}</td>
                                  <td className="px-3.5 py-2.5 text-center">
                                    <span className="inline-flex rounded-md bg-green-50 px-2 py-0.5 text-[11px] font-medium text-[#3d851e] border border-green-200">
                                      {row.status}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        )}

                        {msg.tableType === 'attendance' && (
                          <table className="w-full text-left text-sm min-w-[550px]">
                            <thead className="bg-[#0b1f3a] text-white text-xs font-semibold">
                              <tr>
                                <th className="px-3.5 py-2.5 font-semibold">Date</th>
                                <th className="px-3.5 py-2.5 font-semibold">Shift</th>
                                <th className="px-3.5 py-2.5 font-semibold">Clock In</th>
                                <th className="px-3.5 py-2.5 font-semibold">Clock Out</th>
                                <th className="px-3.5 py-2.5 font-semibold">Work Hours</th>
                                <th className="px-3.5 py-2.5 text-center font-semibold">Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-slate-700">
                              {msg.data.map((row, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                                  <td className="px-3.5 py-2.5 font-medium text-slate-900 whitespace-nowrap">{row.date}</td>
                                  <td className="px-3.5 py-2.5 whitespace-nowrap text-slate-500 font-medium">{row.shift}</td>
                                  <td className="px-3.5 py-2.5 text-[#3d851e] whitespace-nowrap font-medium">{row.inTime}</td>
                                  <td className="px-3.5 py-2.5 text-slate-600 whitespace-nowrap font-medium">{row.outTime}</td>
                                  <td className="px-3.5 py-2.5 font-medium text-slate-900 whitespace-nowrap">{row.hours}</td>
                                  <td className="px-3.5 py-2.5 text-center">
                                    <span className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-medium border ${row.status === 'On Time' ? 'bg-green-50 text-[#3d851e] border-green-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                                      {row.status}
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        )}

                        {msg.tableType === 'payroll' && (
                          <table className="w-full text-left text-sm min-w-[550px]">
                            <thead className="bg-[#0b1f3a] text-white text-xs font-semibold">
                              <tr>
                                <th className="px-3.5 py-2.5 font-semibold">Month</th>
                                <th className="px-3.5 py-2.5 font-semibold">Basic</th>
                                <th className="px-3.5 py-2.5 font-semibold">HRA</th>
                                <th className="px-3.5 py-2.5 font-semibold">Bonus</th>
                                <th className="px-3.5 py-2.5 font-semibold">Deduction</th>
                                <th className="px-3.5 py-2.5 font-semibold">Net Salary</th>
                                <th className="px-3.5 py-2.5 text-center font-semibold">Payslip</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-slate-700">
                              {msg.data.map((row, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                                  <td className="px-3.5 py-2.5 font-medium text-slate-900 whitespace-nowrap">{row.month}</td>
                                  <td className="px-3.5 py-2.5 font-medium">{row.basic}</td>
                                  <td className="px-3.5 py-2.5 font-medium">{row.hra}</td>
                                  <td className="px-3.5 py-2.5 text-[#3d851e] font-medium">{row.bonus}</td>
                                  <td className="px-3.5 py-2.5 text-rose-600 font-medium">{row.tax}</td>
                                  <td className="px-3.5 py-2.5 font-medium text-[#0b1f3a] whitespace-nowrap">{row.netPay}</td>
                                  <td className="px-3.5 py-2.5 text-center">
                                    <button className="inline-flex items-center justify-center gap-1 rounded-md bg-[#eef2f8] px-2 py-1 text-[11px] font-medium text-[#0b1f3a] border border-[#c3cfe0] hover:bg-[#dde5f0] transition-colors">
                                      <Download className="h-3 w-3 shrink-0" />
                                      <span className="leading-none">PDF</span>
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
              <div className="flex items-center gap-2 max-w-[80%] rounded-2xl bg-white border border-[#d5deea] p-3 text-xs text-slate-600 shadow-2xs self-start">
                <Loader2 className="h-4 w-4 animate-spin text-[#0b1f3a]" />
                <span>Analyzing...</span>
              </div>
            )}

            {/* Quick Prompt Chips */}
            {messages.length <= 2 && !loading && (
              <div className="flex flex-col gap-2 pt-2">
                <span className="text-xs font-semibold text-slate-500">Quick Test Prompts:</span>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleSend('give me holidays in next month')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#c3cfe0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0b1f3a] shadow-2xs hover:bg-[#eef2f8] transition-colors"
                  >
                    <Calendar className="h-3.5 w-3.5 shrink-0 text-[#0b1f3a]" />
                    <span className="leading-none">Give me holidays in next month</span>
                  </button>           

                  <button
                    onClick={() => handleSend('Show Employee Leave Records', 'leaves')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#c3cfe0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0b1f3a] shadow-2xs hover:bg-[#eef2f8] transition-colors"
                  >
                    
                    <FileSpreadsheet className="h-3.5 w-3.5 shrink-0 text-[#0b1f3a]" />
                    <span className="leading-none">Leave Records Table</span>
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
              className="text-sm border-slate-200 bg-slate-50 focus-visible:bg-white focus-visible:ring-[#0b1f3a] text-slate-800 placeholder:text-slate-400 font-semibold"
            />
            <Button
              size="icon"
              onClick={() => handleSend()}
              className="h-10 w-10 shrink-0 rounded-full bg-[#0b1f3a] hover:bg-[#16325c] text-white shadow-sm font-semibold"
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
          src="/owl.png" 
          alt="Chatbot" 
          className="h-20 w-20 sm:h-24 sm:w-24 object-contain drop-shadow-md animate-float-chatbot" 
        />
      </button>
    </div>
  );
}
 