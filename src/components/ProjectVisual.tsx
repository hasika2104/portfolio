import React from 'react';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Database,
  FileSearch,
  Gauge,
  MessageSquare,
  Scale,
  ShoppingBasket,
  Sprout,
  Truck,
} from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

/**
 * Bespoke editorial architectural visuals for each project.
 * Every single metric, query count, model name, and correlation value
 * comes strictly from the uploaded resumes (no invented numbers or fake screenshots).
 */
export const ProjectVisual: React.FC<{ project: ProjectItem }> = ({ project }) => {
  switch (project.visualTheme) {
    case 'causal':
      return (
        <div className="relative h-full min-h-[290px] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B1F1A] via-[#0F2A24] to-[#0B1115] p-6 sm:p-7 text-ivory-50 flex flex-col justify-between">
          <div className="pointer-events-none absolute inset-0 bg-dark-grid opacity-55" />
          <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-emerald-500/20 blur-3xl" />

          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10.5px] text-emerald-300">
              <Scale className="h-3 w-3" />
              Double Machine Learning
            </span>
            <span className="font-mono text-[10.5px] text-ivory-200/60">
              SQLite · Streamlit
            </span>
          </div>

          <div className="relative my-5 space-y-3">
            {/* Pipeline Flow */}
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                <p className="font-mono text-[10px] text-emerald-300/80">INPUT</p>
                <p className="mt-1 text-lg font-bold tracking-tight">73,100</p>
                <p className="text-[11px] text-ivory-200/70">retail rows</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                <p className="font-mono text-[10px] text-emerald-300/80">SQL LAYER</p>
                <p className="mt-1 text-lg font-bold tracking-tight">18</p>
                <p className="text-[11px] text-ivory-200/70">SQL queries</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm">
                <p className="font-mono text-[10px] text-emerald-300/80">VALIDATION</p>
                <p className="mt-1 text-lg font-bold tracking-tight">18</p>
                <p className="text-[11px] text-ivory-200/70">checks run</p>
              </div>
            </div>

            {/* Honest Finding Banner */}
            <div className="rounded-xl border border-emerald-400/25 bg-emerald-950/60 px-4 py-3 flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <div className="text-[12px] leading-snug text-ivory-100/90">
                <span className="font-semibold text-white">Causal verdict:</span> No significant
                price effect detected — data gaps documented before dynamic pricing.
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-between font-mono text-[10.5px] text-ivory-200/60 border-t border-white/10 pt-3">
            <span>6-page Streamlit Dashboard</span>
            <span className="text-emerald-300">Inventory-capped scenarios</span>
          </div>
        </div>
      );

    case 'agro':
      return (
        <div className="relative h-full min-h-[290px] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#ECFDF5] via-[#F7FBF8] to-[#E6F4EE] p-6 sm:p-7 text-ink-900 border border-emerald-200/80 flex flex-col justify-between">
          <div className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 rounded-full bg-emerald-400/20 blur-2xl" />

          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-3 py-1 font-mono text-[10.5px] text-white">
              <Sprout className="h-3 w-3" />
              MERN + n8n AI
            </span>
            <span className="font-mono text-[10.5px] text-emerald-800/70">
              Direct Trade Flow
            </span>
          </div>

          {/* Interactive Architecture Cards */}
          <div className="relative my-5 space-y-2.5">
            <div className="flex items-center justify-between gap-2 rounded-2xl bg-white p-3.5 border border-emerald-200/80 shadow-soft">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                  <ShoppingBasket className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[13px] font-bold text-ink-950">Marketplace UI</p>
                  <p className="text-[11px] text-ink-500">Listings · Cart · Order tracking</p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-emerald-600 shrink-0" />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl bg-white p-3.5 border border-emerald-200/70 shadow-soft">
                <div className="flex items-center gap-2 text-emerald-800">
                  <Database className="h-4 w-4" />
                  <span className="text-[12px] font-bold">REST + MongoDB</span>
                </div>
                <p className="mt-1 font-mono text-[10px] text-ink-500">
                  Users · Products · Orders · Profiles
                </p>
              </div>
              <div className="rounded-2xl bg-ink-950 p-3.5 text-ivory-50 shadow-soft">
                <div className="flex items-center gap-2 text-emerald-400">
                  <Bot className="h-4 w-4" />
                  <span className="text-[12px] font-bold">n8n AI Chatbot</span>
                </div>
                <p className="mt-1 font-mono text-[10px] text-ivory-200/75">
                  Farming recommendations
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-between font-mono text-[10.5px] text-emerald-900/65 border-t border-emerald-200/70 pt-3">
            <span>React.js · Node.js · Express</span>
            <span className="font-semibold text-emerald-800">Buyer &amp; Seller Dashboards</span>
          </div>
        </div>
      );

    case 'resume':
      return (
        <div className="relative h-full min-h-[290px] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#F4F6FF] via-[#FFFFFF] to-[#EEF2FF] p-6 sm:p-7 text-ink-900 border border-indigo-200/80 flex flex-col justify-between">
          <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-indigo-400/15 blur-2xl" />

          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 font-mono text-[10.5px] text-white">
              <FileSearch className="h-3 w-3" />
              NLP · RAG · OpenAI GPT
            </span>
            <span className="font-mono text-[10.5px] text-indigo-700/80">
              FastAPI + PostgreSQL
            </span>
          </div>

          <div className="relative my-5 space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-white p-3.5 border border-indigo-200/70 shadow-soft">
                <p className="font-mono text-[10px] text-indigo-600 font-semibold">MODULE 01</p>
                <p className="mt-1 text-[13px] font-bold text-ink-950">ATS Scoring</p>
                <p className="mt-0.5 text-[11px] text-ink-500">Role prediction &amp; skill gaps</p>
              </div>
              <div className="rounded-xl bg-white p-3.5 border border-indigo-200/70 shadow-soft">
                <p className="font-mono text-[10px] text-indigo-600 font-semibold">MODULE 02</p>
                <p className="mt-1 text-[13px] font-bold text-ink-950">GPT Writer</p>
                <p className="mt-0.5 text-[11px] text-ink-500">Enhancement &amp; cover letters</p>
              </div>
            </div>

            <div className="rounded-2xl border border-indigo-200/80 bg-white px-4 py-3 shadow-soft flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <MessageSquare className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[12.5px] font-bold text-ink-950">RAG Career Copilot Chatbot</p>
                <p className="text-[11px] text-ink-500">
                  Resume-aware career guidance &amp; interview preparation
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-between font-mono text-[10.5px] text-indigo-900/65 border-t border-indigo-200/70 pt-3">
            <span>Python · FastAPI · NLP</span>
            <span className="font-semibold text-indigo-700">PostgreSQL Storage</span>
          </div>
        </div>
      );

    case 'churn':
      return (
        <div className="relative h-full min-h-[290px] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#F0F9FF] via-[#FFFFFF] to-[#E0F2FE] p-6 sm:p-7 text-ink-900 border border-sky-200/80 flex flex-col justify-between">
          <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-sky-400/20 blur-3xl" />

          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-700 px-3 py-1 font-mono text-[10.5px] text-white">
              <Gauge className="h-3 w-3" />
              Random Forest · 7,043 Rows
            </span>
            <span className="font-mono text-[10.5px] text-sky-900/70">IBM Telco</span>
          </div>

          {/* Real Resume Comparison Bars */}
          <div className="relative my-5 rounded-2xl bg-white p-4 border border-sky-200/80 shadow-soft space-y-3.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-ink-400">
              Verified Churn Rate by Contract Type
            </p>
            <div>
              <div className="flex justify-between text-[12px] font-semibold mb-1.5">
                <span className="text-ink-800">Month-to-month contract</span>
                <span className="font-mono text-rose-600">42.7%</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-ivory-200 overflow-hidden">
                <div className="h-full w-[42.7%] rounded-full bg-gradient-to-r from-rose-500 to-amber-500" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[12px] font-semibold mb-1.5">
                <span className="text-ink-800">Two-year contract</span>
                <span className="font-mono text-emerald-700">2.8%</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-ivory-200 overflow-hidden">
                <div className="h-full w-[4%] rounded-full bg-emerald-500" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1.5 border-t border-ivory-200 font-mono text-[11px]">
              <div>
                <span className="text-ink-400">ROC-AUC </span>
                <span className="font-bold text-ink-950">0.842</span>
              </div>
              <div className="text-right">
                <span className="text-ink-400">Recall </span>
                <span className="font-bold text-sky-700">77.8%</span>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-between font-mono text-[10.5px] text-sky-900/70 border-t border-sky-200/70 pt-3">
            <span>18 SQL Queries · 4 Models</span>
            <span className="font-semibold text-sky-800">9-page Streamlit BI</span>
          </div>
        </div>
      );

    case 'swiggy':
    default:
      return (
        <div className="relative h-full min-h-[290px] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#FFFBEB] via-[#FFFFFF] to-[#FEF3C7]/70 p-6 sm:p-7 text-ink-900 border border-amber-200/90 flex flex-col justify-between">
          <div className="pointer-events-none absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-amber-400/20 blur-2xl" />

          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-600 px-3 py-1 font-mono text-[10.5px] text-white">
              <Truck className="h-3 w-3" />
              Delivery Operations EDA
            </span>
            <span className="font-mono text-[10.5px] text-amber-900/70">5,500+ records</span>
          </div>

          <div className="relative my-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white p-4 border border-amber-200/80 shadow-soft">
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-400">
                High vs Low Traffic
              </p>
              <p className="mt-2 text-3xl font-bold tracking-tight text-amber-600">+76%</p>
              <p className="mt-1 text-[11.5px] text-ink-600 leading-snug">
                longer transit time observed
              </p>
            </div>
            <div className="rounded-2xl bg-white p-4 border border-amber-200/80 shadow-soft">
              <p className="font-mono text-[10px] uppercase tracking-wider text-ink-400">
                Distance ↔ Transit
              </p>
              <p className="mt-2 text-3xl font-bold tracking-tight text-ink-950">0.81</p>
              <p className="mt-1 text-[11.5px] text-ink-600 leading-snug">
                positive correlation strength
              </p>
            </div>
            <div className="col-span-2 rounded-xl bg-white/90 px-3.5 py-2.5 border border-amber-200/70 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] text-ink-600">
              <span>Heatmaps</span>
              <span>·</span>
              <span>Boxplots</span>
              <span>·</span>
              <span>Scatter</span>
              <span>·</span>
              <span>Pie &amp; Bar</span>
            </div>
          </div>

          <div className="relative flex items-center justify-between font-mono text-[10.5px] text-amber-900/70 border-t border-amber-200/70 pt-3">
            <span>Pandas · NumPy · Seaborn</span>
            <span className="font-semibold text-amber-800">Synthetic case study</span>
          </div>
        </div>
      );
  }
};
