import React, { useState } from 'react';
import { ClipboardList, Copy, Download, Check } from 'lucide-react';

export const minutesToText = (minutes, title, date) => {
  if (!minutes) return '';
  const list = (arr) => (arr && arr.length ? arr.map((x, i) => `  ${i + 1}. ${x}`).join('\n') : '  None recorded');
  return [
    'MINUTES OF MEETING',
    `Title: ${title || minutes.meeting_title || 'Meeting'}`,
    `Date: ${date || new Date().toLocaleString()}`,
    '',
    'Attendees:',
    minutes.attendees && minutes.attendees.length ? '  ' + minutes.attendees.join(', ') : '  Not identified',
    '',
    'Agenda:',
    list(minutes.agenda),
    '',
    'Summary:',
    `  ${minutes.summary || '-'}`,
    '',
    'Discussion Points:',
    list(minutes.discussion_points),
    '',
    'Decisions:',
    list(minutes.decisions),
    '',
    'Action Items:',
    list(minutes.action_items),
    '',
  ].join('\n');
};

const Section = ({ title, items }) => (
  <div>
    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">{title}</h4>
    {items && items.length > 0 ? (
      <ol className="list-decimal list-inside space-y-1 text-sm text-slate-700 dark:text-slate-300">
        {items.map((it, i) => <li key={i}>{it}</li>)}
      </ol>
    ) : (
      <p className="text-sm text-slate-400 italic">None recorded.</p>
    )}
  </div>
);

const MinutesCard = ({ minutes, title, date }) => {
  const [copied, setCopied] = useState(false);
  if (!minutes) return null;

  const text = minutesToText(minutes, title, date);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      console.error('Copy failed', e);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(title || 'minutes-of-meeting').replace(/[^a-z0-9]+/gi, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="card p-6 bg-white dark:bg-dark-lighter shadow-xl shadow-slate-200/50 dark:shadow-none space-y-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xl font-bold flex items-center gap-3 dark:text-white font-poppins">
          <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
            <ClipboardList size={18} />
          </div>
          Minutes of Meeting
        </h3>
        <div className="flex gap-2">
          <button onClick={handleCopy} title="Copy minutes" className="p-2 rounded-lg bg-slate-100 dark:bg-dark text-slate-600 dark:text-slate-400 hover:bg-slate-200">
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
          <button onClick={handleDownload} title="Download minutes" className="p-2 rounded-lg bg-slate-100 dark:bg-dark text-slate-600 dark:text-slate-400 hover:bg-slate-200">
            <Download size={16} />
          </button>
        </div>
      </div>

      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Attendees</h4>
        <div className="flex flex-wrap gap-2">
          {minutes.attendees && minutes.attendees.length > 0 ? minutes.attendees.map((a, i) => (
            <span key={i} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">{a}</span>
          )) : <span className="text-sm text-slate-400 italic">Not identified.</span>}
        </div>
      </div>

      <Section title="Agenda" items={minutes.agenda} />
      <Section title="Discussion Points" items={minutes.discussion_points} />
      <Section title="Decisions" items={minutes.decisions} />
      <Section title="Action Items" items={minutes.action_items} />
    </div>
  );
};

export default MinutesCard;
