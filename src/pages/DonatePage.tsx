import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  HeartHandshake,
  CheckCircle2,
  Printer,
  Copy,
  Check,
  ShieldCheck,
  Building,
  Smartphone,
  Wallet,
  MessageCircle,
  AlertCircle,
} from 'lucide-react';
import { DONATION_CAUSES, LEAPS_CONTACT } from '../data/leapsData';
import { EASE_OUT_EXPO, Reveal } from '../components/MotionPrimitives';

interface DonatePageProps {
  initialCauseId?: string;
}

interface PledgeRecord {
  id: string;
  date: string;
  causeId: string;
  causeTitle: string;
  currency: 'PKR' | 'USD';
  amount: number;
  frequency: 'one-time' | 'monthly';
  channel: string;
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  donorCity: string;
  note: string;
}

const CHANNELS = [
  {
    id: 'bank',
    label: 'Bank Transfer / IBFT',
    detail: 'Direct PKR transfer to LEAPS official bank account & IBAN',
    icon: Building,
  },
  {
    id: 'jazzcash',
    label: 'JazzCash',
    detail: 'Mobile wallet transfer via 0324-9835152 / 0332-5521018',
    icon: Smartphone,
  },
  {
    id: 'easypaisa',
    label: 'Easypaisa',
    detail: 'Mobile wallet transfer via 0324-9835152 / 0332-5521018',
    icon: Wallet,
  },
];

const STORAGE_KEY = 'leaps_pledge_history_v1';

const CopyFieldRow: React.FC<{
  label: string;
  value: string;
  mono?: boolean;
}> = ({ label, value, mono = false }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex items-center justify-between gap-3 py-2.5 border-b border-[#E5DFD5] last:border-b-0">
      <div className="min-w-0">
        <p className="text-[11px] uppercase tracking-wider text-[#57534E] font-medium">
          {label}
        </p>
        <p
          className={`text-sm font-semibold text-[#1C1917] break-all mt-0.5 ${
            mono ? 'font-mono tabular-nums' : ''
          }`}
        >
          {value}
        </p>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D8D0C3] bg-white hover:bg-[#F2EDE6] text-xs font-medium text-[#1C1917] transition-colors cursor-pointer"
        aria-label={`Copy ${label}`}
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-[#4F6A44]" />
            <span className="text-[#4F6A44]">Copied</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5 text-[#6F1D24]" />
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
};

const BankAccountPanel: React.FC = () => (
  <div className="rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] p-4 sm:p-5">
    <div className="flex items-center gap-2 pb-3 border-b border-[#E5DFD5]">
      <Building className="w-4 h-4 text-[#6F1D24] shrink-0" />
      <p className="text-xs uppercase tracking-wider font-semibold text-[#6F1D24]">
        Official Bank Account Details
      </p>
    </div>
    <div className="mt-1">
      <CopyFieldRow
        label="Account Title / Beneficial Owner"
        value={LEAPS_CONTACT.bankAccount.accountTitle}
      />
      <CopyFieldRow
        label="Account Number"
        value={LEAPS_CONTACT.bankAccount.accountNumber}
        mono
      />
      <CopyFieldRow
        label="Account Currency"
        value={LEAPS_CONTACT.bankAccount.currency}
      />
      <CopyFieldRow
        label="IBAN"
        value={LEAPS_CONTACT.bankAccount.iban}
        mono
      />
    </div>
  </div>
);

export const DonatePage: React.FC<DonatePageProps> = ({ initialCauseId }) => {
  const [selectedCauseId, setSelectedCauseId] = useState<string>(
    initialCauseId || DONATION_CAUSES[0].id
  );
  const [currency, setCurrency] = useState<'PKR' | 'USD'>('PKR');
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [amount, setAmount] = useState<number>(15000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [channel, setChannel] = useState<string>('bank');

  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [donorCity, setDonorCity] = useState('');
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const [submittedPledge, setSubmittedPledge] = useState<PledgeRecord | null>(null);
  const [copiedId, setCopiedId] = useState(false);
  const [pledgeHistory, setPledgeHistory] = useState<PledgeRecord[]>([]);

  useEffect(() => {
    if (initialCauseId) {
      setSelectedCauseId(initialCauseId);
    }
  }, [initialCauseId]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setPledgeHistory(JSON.parse(saved));
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const currentCause =
    DONATION_CAUSES.find((c) => c.id === selectedCauseId) || DONATION_CAUSES[0];

  const presets =
    currency === 'PKR'
      ? currentCause.suggestedAmountsPKR
      : currentCause.suggestedAmountsUSD;

  const effectiveAmount = customAmount ? Number(customAmount) || 0 : amount;

  const handleCurrencyChange = (nextCurrency: 'PKR' | 'USD') => {
    setCurrency(nextCurrency);
    setCustomAmount('');
    setAmount(
      nextCurrency === 'PKR'
        ? currentCause.suggestedAmountsPKR[1]
        : currentCause.suggestedAmountsUSD[1]
    );
  };

  const handleCauseSelect = (causeId: string) => {
    setSelectedCauseId(causeId);
    const cause = DONATION_CAUSES.find((c) => c.id === causeId) || DONATION_CAUSES[0];
    setCustomAmount('');
    setAmount(
      currency === 'PKR'
        ? cause.suggestedAmountsPKR[1]
        : cause.suggestedAmountsUSD[1]
    );
  };

  const computeImpactUnits = () => {
    const pkrEquivalent = currency === 'PKR' ? effectiveAmount : effectiveAmount * 278;
    const units = Math.max(1, Math.floor(pkrEquivalent / currentCause.impactPerUnitPKR));
    return units;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (effectiveAmount <= 0 || Number.isNaN(effectiveAmount)) {
      setFormError('Please select or enter a valid contribution amount.');
      return;
    }
    if (donorName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorEmail.trim());
    if (!emailValid) {
      setFormError('Please enter a valid email address for your pledge receipt.');
      return;
    }
    const phoneDigits = donorPhone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      setFormError('Please provide a valid phone or WhatsApp number.');
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const newRecord: PledgeRecord = {
      id: `LEAPS-${new Date().getFullYear()}-${randomCode}`,
      date: new Date().toLocaleDateString('en-PK', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      causeId: currentCause.id,
      causeTitle: currentCause.title,
      currency,
      amount: effectiveAmount,
      frequency,
      channel: CHANNELS.find((c) => c.id === channel)?.label || 'Bank Transfer / IBFT',
      donorName: donorName.trim(),
      donorEmail: donorEmail.trim(),
      donorPhone: donorPhone.trim(),
      donorCity: donorCity.trim() || 'Pakistan',
      note: note.trim(),
    };

    const updatedHistory = [newRecord, ...pledgeHistory].slice(0, 5);
    setPledgeHistory(updatedHistory);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
    } catch {
      // Ignore storage write errors
    }

    setSubmittedPledge(newRecord);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyRef = (id: string) => {
    navigator.clipboard?.writeText(id);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const formatMoney = (val: number, curr: 'PKR' | 'USD') => {
    return curr === 'PKR'
      ? `PKR ${val.toLocaleString('en-US')}`
      : `$${val.toLocaleString('en-US')}`;
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Header Banner */}
      <section className="bg-white border-b border-[#E5DFD5] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs uppercase tracking-widest font-semibold text-[#6F1D24] mb-2">
              Donate Now · LEAPS Pakistan
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold text-[#1C1917] tracking-tight max-w-4xl text-balance leading-[1.08]">
              Invest in a Child’s Future
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#57534E] max-w-xl leading-relaxed">
              Give directly via Bank Transfer (IBAN), JazzCash or Easypaisa.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {submittedPledge ? (
              <motion.div
                key="pledge-receipt"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                className="max-w-3xl mx-auto bg-white border border-[#E5DFD5] rounded-2xl p-6 sm:p-10 shadow-sm space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5DFD5]">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-[#EFF4EC] text-[#4F6A44] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider font-semibold text-[#4F6A44]">
                        Pledge Recorded
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                        Thank You, {submittedPledge.donorName}
                      </h2>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-mono tabular-nums text-xs font-semibold px-3 py-1.5 bg-[#F2EDE6] rounded-md text-[#1C1917]">
                      {submittedPledge.id}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyRef(submittedPledge.id)}
                      className="p-2 rounded-md border border-[#E5DFD5] hover:bg-[#F2EDE6] text-[#1C1917] cursor-pointer"
                      aria-label="Copy reference number"
                    >
                      {copiedId ? <Check className="w-4 h-4 text-[#4F6A44]" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5]">
                    <dt className="text-xs text-[#57534E]">Designated Programme</dt>
                    <dd className="mt-1 font-semibold text-[#1C1917]">
                      {submittedPledge.causeTitle}
                    </dd>
                  </div>
                  <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5]">
                    <dt className="text-xs text-[#57534E]">Contribution Pledge</dt>
                    <dd className="mt-1 font-mono tabular-nums text-lg font-semibold text-[#6F1D24]">
                      {formatMoney(submittedPledge.amount, submittedPledge.currency)}{' '}
                      <span className="text-xs font-sans font-normal text-[#57534E]">
                        ({submittedPledge.frequency === 'monthly' ? 'Monthly' : 'One-Time'})
                      </span>
                    </dd>
                  </div>
                  <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5]">
                    <dt className="text-xs text-[#57534E]">Selected Transfer Method</dt>
                    <dd className="mt-1 font-medium text-[#1C1917]">
                      {submittedPledge.channel}
                    </dd>
                  </div>
                  <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E5DFD5]">
                    <dt className="text-xs text-[#57534E]">Date &amp; Donor Contact</dt>
                    <dd className="mt-1 font-medium text-[#1C1917]">
                      {submittedPledge.date} · {submittedPledge.donorPhone}
                    </dd>
                  </div>
                </dl>

                {/* Show Bank Account or JazzCash / Easypaisa Instructions */}
                {submittedPledge.channel.includes('Bank') ? (
                  <BankAccountPanel />
                ) : (
                  <div className="rounded-xl bg-[#EFF4EC] border border-[#4F6A44]/25 p-5 space-y-2 text-sm text-[#1C1917]">
                    <p className="font-semibold text-[#4F6A44]">
                      {submittedPledge.channel} Transfer Coordination
                    </p>
                    <p className="leading-relaxed">
                      Send via {submittedPledge.channel} and share your transaction slip with reference{' '}
                      <span className="font-mono font-semibold">{submittedPledge.id}</span> to{' '}
                      <strong>0332-5521018 (Atal Rehman Sahibzada)</strong> or{' '}
                      <strong>0324-9835152 (Dr. Nasir Azam)</strong>.
                    </p>
                  </div>
                )}

                <div className="p-4 rounded-xl bg-[#F7ECEE] border border-[#6F1D24]/20 text-sm text-[#292524]">
                  After completing your transfer, send a screenshot with reference{' '}
                  <span className="font-mono font-semibold">{submittedPledge.id}</span> on WhatsApp or email{' '}
                  <strong>{LEAPS_CONTACT.emailOfficial}</strong> for your official receipt.
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`https://wa.me/923325521018?text=${encodeURIComponent(
                        `Assalam-o-Alaikum, I just submitted a LEAPS donation pledge (${submittedPledge.id}) of ${formatMoney(
                          submittedPledge.amount,
                          submittedPledge.currency
                        )} via ${submittedPledge.channel} for ${submittedPledge.causeTitle}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-[#4F6A44] hover:bg-[#3F5636] text-white transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Confirm via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium border border-[#D8D0C3] hover:bg-[#F2EDE6] text-[#1C1917] transition-colors cursor-pointer"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Print Receipt</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedPledge(null)}
                    className="text-sm font-semibold text-[#6F1D24] hover:underline cursor-pointer"
                  >
                    Make Another Pledge
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* Left Column: Donation Configurator + Form */}
                <div className="lg:col-span-7 xl:col-span-8 bg-white border border-[#E5DFD5] rounded-2xl p-5 sm:p-8 lg:p-10">
                  <form onSubmit={handleSubmit} noValidate className="space-y-8">
                    {/* Step 1: Select Cause */}
                    <div>
                      <h2 className="font-display text-2xl font-semibold text-[#1C1917] mb-4">
                        01. Choose an Initiative
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {DONATION_CAUSES.map((cause) => {
                          const active = cause.id === selectedCauseId;
                          return (
                            <button
                              key={cause.id}
                              type="button"
                              onClick={() => handleCauseSelect(cause.id)}
                              className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer ${
                                active
                                  ? 'border-[#6F1D24] bg-[#F7ECEE]/70 ring-1 ring-[#6F1D24]'
                                  : 'border-[#E5DFD5] bg-[#FAF8F5] hover:border-[#C7BBAE]'
                              }`}
                            >
                              <p
                                className={`text-sm sm:text-base font-semibold ${
                                  active ? 'text-[#6F1D24]' : 'text-[#1C1917]'
                                }`}
                              >
                                {cause.shortTitle}
                              </p>
                              <p className="text-xs sm:text-sm text-[#57534E] mt-1 leading-snug">
                                {cause.subtitle}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 2: Currency, Frequency & Amount */}
                    <div className="pt-6 border-t border-[#E5DFD5] space-y-5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                          02. Select Amount
                        </h2>

                        <div className="flex flex-wrap items-center gap-2">
                          <div className="inline-flex p-1 bg-[#F2EDE6] rounded-lg">
                            {(['PKR', 'USD'] as const).map((curr) => (
                              <button
                                key={curr}
                                type="button"
                                onClick={() => handleCurrencyChange(curr)}
                                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                                  currency === curr
                                    ? 'bg-white text-[#1C1917] shadow-xs'
                                    : 'text-[#57534E] hover:text-[#1C1917]'
                                }`}
                              >
                                {curr}
                              </button>
                            ))}
                          </div>

                          <div className="inline-flex p-1 bg-[#F2EDE6] rounded-lg">
                            {(
                              [
                                { id: 'one-time', label: 'One-Time' },
                                { id: 'monthly', label: 'Monthly' },
                              ] as const
                            ).map((freq) => (
                              <button
                                key={freq.id}
                                type="button"
                                onClick={() => setFrequency(freq.id)}
                                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                                  frequency === freq.id
                                    ? 'bg-[#6F1D24] text-white'
                                    : 'text-[#57534E] hover:text-[#1C1917]'
                                }`}
                              >
                                {freq.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {presets.map((preset) => {
                          const isSelected = !customAmount && amount === preset;
                          return (
                            <button
                              key={preset}
                              type="button"
                              onClick={() => {
                                setCustomAmount('');
                                setAmount(preset);
                              }}
                              className={`py-3.5 px-3 rounded-xl border font-mono tabular-nums text-sm font-semibold transition-all duration-150 cursor-pointer ${
                                isSelected
                                  ? 'bg-[#6F1D24] text-white border-[#6F1D24]'
                                  : 'bg-white text-[#1C1917] border-[#D8D0C3] hover:border-[#6F1D24]'
                              }`}
                            >
                              {formatMoney(preset, currency)}
                            </button>
                          );
                        })}
                      </div>

                      <div>
                        <label
                          htmlFor="custom-amount"
                          className="block text-xs font-medium text-[#57534E] mb-1.5"
                        >
                          Custom amount ({currency})
                        </label>
                        <input
                          id="custom-amount"
                          type="number"
                          min={1}
                          placeholder={currency === 'PKR' ? 'e.g. 20000' : 'e.g. 100'}
                          value={customAmount}
                          onChange={(e) => setCustomAmount(e.target.value)}
                          className="w-full sm:max-w-xs px-4 py-2.5 rounded-lg border border-[#D8D0C3] bg-[#FAF8F5] text-sm font-mono tabular-nums text-[#1C1917] focus:outline-none focus:border-[#6F1D24] focus:bg-white"
                        />
                      </div>

                      <div className="p-4 rounded-xl bg-[#EFF4EC] border border-[#4F6A44]/25 flex items-start gap-3">
                        <HeartHandshake className="w-5 h-5 text-[#4F6A44] shrink-0 mt-0.5" />
                        <p className="text-sm sm:text-base text-[#1C1917] leading-relaxed">
                          Your{' '}
                          <strong className="font-mono tabular-nums">
                            {formatMoney(effectiveAmount, currency)}
                          </strong>{' '}
                          {frequency === 'monthly' ? 'monthly ' : ''}
                          gift{' '}
                          {computeImpactUnits() > 1
                            ? `supports ${computeImpactUnits()}× units (${currentCause.impactUnitLabel})`
                            : currentCause.impactUnitLabel}
                          .
                        </p>
                      </div>
                    </div>

                    {/* Step 3: Payment Channel (Bank Account, JazzCash, Easypaisa) */}
                    <div className="pt-6 border-t border-[#E5DFD5] space-y-4">
                      <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                        03. Payment Method
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {CHANNELS.map((ch) => {
                          const Icon = ch.icon;
                          const active = channel === ch.id;
                          return (
                            <button
                              key={ch.id}
                              type="button"
                              onClick={() => setChannel(ch.id)}
                              className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#6F1D24] bg-[#F7ECEE]/60 ring-1 ring-[#6F1D24]'
                                  : 'border-[#E5DFD5] bg-[#FAF8F5] hover:border-[#C7BBAE]'
                              }`}
                            >
                              <Icon
                                className={`w-5 h-5 mb-2 ${
                                  active ? 'text-[#6F1D24]' : 'text-[#4F6A44]'
                                }`}
                              />
                              <p className="text-sm font-semibold text-[#1C1917]">
                                {ch.label}
                              </p>
                              <p className="text-xs text-[#57534E] mt-1 leading-snug">
                                {ch.detail}
                              </p>
                            </button>
                          );
                        })}
                      </div>

                      {channel === 'bank' ? (
                        <BankAccountPanel />
                      ) : (
                        <div className="rounded-xl bg-[#FAF8F5] border border-[#E5DFD5] p-4 sm:p-5 space-y-2">
                          <p className="text-xs uppercase tracking-wider font-semibold text-[#4F6A44]">
                            {channel === 'jazzcash' ? 'JazzCash' : 'Easypaisa'} Account Numbers
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            <CopyFieldRow
                              label="Dr. Nasir Azam (Managing Director)"
                              value="0324-9835152"
                              mono
                            />
                            <CopyFieldRow
                              label="Atal Rehman Sahibzada (Operations)"
                              value="0332-5521018"
                              mono
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Step 4: Donor Details */}
                    <div className="pt-6 border-t border-[#E5DFD5] space-y-4">
                      <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                        04. Donor Details
                      </h2>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="donor-name"
                            className="block text-xs font-medium text-[#44403C] mb-1.5"
                          >
                            Full Name *
                          </label>
                          <input
                            id="donor-name"
                            type="text"
                            required
                            value={donorName}
                            onChange={(e) => setDonorName(e.target.value)}
                            placeholder="e.g. Muhammad Usman"
                            className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D0C3] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#6F1D24]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="donor-email"
                            className="block text-xs font-medium text-[#44403C] mb-1.5"
                          >
                            Email Address *
                          </label>
                          <input
                            id="donor-email"
                            type="email"
                            required
                            value={donorEmail}
                            onChange={(e) => setDonorEmail(e.target.value)}
                            placeholder="name@example.com"
                            className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D0C3] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#6F1D24]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="donor-phone"
                            className="block text-xs font-medium text-[#44403C] mb-1.5"
                          >
                            Phone / WhatsApp *
                          </label>
                          <input
                            id="donor-phone"
                            type="tel"
                            required
                            value={donorPhone}
                            onChange={(e) => setDonorPhone(e.target.value)}
                            placeholder="03XX-XXXXXXX"
                            className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D0C3] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#6F1D24]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="donor-city"
                            className="block text-xs font-medium text-[#44403C] mb-1.5"
                          >
                            City / Country
                          </label>
                          <input
                            id="donor-city"
                            type="text"
                            value={donorCity}
                            onChange={(e) => setDonorCity(e.target.value)}
                            placeholder="e.g. Peshawar, Pakistan"
                            className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D0C3] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#6F1D24]"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="donor-note"
                          className="block text-xs font-medium text-[#44403C] mb-1.5"
                        >
                          Optional Note
                        </label>
                        <textarea
                          id="donor-note"
                          rows={2}
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                          placeholder="Dedication or message for LEAPS"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8D0C3] bg-white text-sm text-[#1C1917] focus:outline-none focus:border-[#6F1D24]"
                        />
                      </div>

                      {formError && (
                        <div
                          role="alert"
                          className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm flex items-center gap-2"
                        >
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{formError}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg text-sm sm:text-base font-semibold bg-[#6F1D24] hover:bg-[#54141A] text-white transition-colors cursor-pointer"
                      >
                        <HeartHandshake className="w-4 h-4" />
                        <span>
                          Complete Pledge · {formatMoney(effectiveAmount, currency)}
                        </span>
                      </button>
                    </div>
                  </form>
                </div>

                {/* Right Column: Instant Bank Details, Mobile Wallets & Accountability */}
                <aside className="lg:col-span-5 xl:col-span-4 space-y-6">
                  <div className="bg-white border border-[#E5DFD5] rounded-2xl p-5 sm:p-6 space-y-4">
                    <div className="flex items-center gap-2.5 text-[#6F1D24]">
                      <Building className="w-5 h-5" />
                      <h3 className="font-display text-xl font-semibold text-[#1C1917]">
                        Direct Bank Transfer
                      </h3>
                    </div>
                    <BankAccountPanel />
                  </div>

                  <div className="bg-white border border-[#E5DFD5] rounded-2xl p-5 sm:p-6 space-y-3">
                    <div className="flex items-center gap-2.5 text-[#4F6A44]">
                      <Smartphone className="w-5 h-5" />
                      <h3 className="font-display text-xl font-semibold text-[#1C1917]">
                        JazzCash &amp; Easypaisa
                      </h3>
                    </div>
                    <p className="text-sm text-[#57534E]">
                      Coordinate mobile wallet transfers directly with our leadership:
                    </p>
                    <CopyFieldRow
                      label="Dr. Nasir Azam"
                      value="0324-9835152"
                      mono
                    />
                    <CopyFieldRow
                      label="Atal Rehman Sahibzada"
                      value="0332-5521018"
                      mono
                    />
                  </div>

                  <div className="bg-white border border-[#E5DFD5] rounded-2xl p-5 sm:p-6 space-y-3">
                    <div className="flex items-center gap-2.5 text-[#4F6A44]">
                      <ShieldCheck className="w-5 h-5" />
                      <h3 className="font-display text-lg font-semibold text-[#1C1917]">
                        Direct Accountability
                      </h3>
                    </div>
                    <p className="text-sm text-[#44403C] leading-relaxed">
                      Official receipts are issued from our Peshawar secretariat at {LEAPS_CONTACT.address}.
                    </p>
                    <p className="text-xs text-[#57534E]">
                      {LEAPS_CONTACT.emailOfficial} · {LEAPS_CONTACT.emailPrimary}
                    </p>
                  </div>

                  {pledgeHistory.length > 0 && (
                    <div className="bg-white border border-[#E5DFD5] rounded-2xl p-5 sm:p-6 space-y-4">
                      <h3 className="font-display text-base font-semibold text-[#1C1917]">
                        Your Recent Pledges
                      </h3>
                      <div className="divide-y divide-[#F2EDE6]">
                        {pledgeHistory.map((item) => (
                          <div key={item.id} className="py-3 first:pt-0 last:pb-0 text-xs space-y-1">
                            <div className="flex items-center justify-between font-mono tabular-nums">
                              <span className="font-semibold text-[#6F1D24]">{item.id}</span>
                              <span className="text-[#57534E]">{item.date}</span>
                            </div>
                            <p className="font-medium text-[#1C1917]">{item.causeTitle}</p>
                            <p className="font-mono tabular-nums text-[#4F6A44] font-semibold">
                              {formatMoney(item.amount, item.currency)} · {item.channel}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </aside>
              </div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
};
