import React, { useState } from 'react';
import { 
  Activity, 
  CheckCircle, 
  AlertTriangle, 
  Info, 
  ArrowRight, 
  RotateCcw, 
  Calendar, 
  Sparkles, 
  Stethoscope,
  Heart,
  Scale
} from 'lucide-react';
import { PageView } from '../types';

interface RiskAssessmentProps {
  onNavigateToBooking: () => void;
}

export const DiabetesRiskAssessment: React.FC<RiskAssessmentProps> = ({ onNavigateToBooking }) => {
  const [activeTool, setActiveTool] = useState<'quiz' | 'converter'>('quiz');

  // Quiz State
  const [ageScore, setAgeScore] = useState<number>(0);
  const [genderScore, setGenderScore] = useState<number>(0);
  const [activityScore, setActivityScore] = useState<number>(0);
  const [familyScore, setFamilyScore] = useState<number>(0);
  const [bmiScore, setBmiScore] = useState<number>(0);
  const [symptomScore, setSymptomScore] = useState<number>(0);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Converter State
  const [hba1cValue, setHba1cValue] = useState<number>(7.2);

  // Calculate eAG: Estimated Average Glucose (mg/dL) = 28.7 * A1C - 46.7
  const calculateEAG = (a1c: number) => {
    return Math.round(28.7 * a1c - 46.7);
  };

  const totalScore = ageScore + genderScore + activityScore + familyScore + bmiScore + symptomScore;

  const getRiskLevel = (score: number) => {
    if (score <= 3) {
      return {
        level: 'Low Risk',
        color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
        badge: 'bg-emerald-500',
        desc: 'Your risk score is currently low. Continue maintaining an active lifestyle, whole foods, and annual preventative check-ups with Dr. Prattay Ghosh.',
        action: 'Routine Check-up'
      };
    } else if (score <= 6) {
      return {
        level: 'Moderate Risk (Prediabetes Warning)',
        color: 'text-amber-800 bg-amber-50 border-amber-200',
        badge: 'bg-amber-500',
        desc: 'You have risk factors suggesting possible insulin resistance or prediabetes. Early intervention through CGM and low-GI nutrition can prevent full-blown Type 2 diabetes.',
        action: 'Recommended HbA1c Screening'
      };
    } else {
      return {
        level: 'High Risk (Immediate Evaluation Advised)',
        color: 'text-rose-800 bg-rose-50 border-rose-200',
        badge: 'bg-rose-500',
        desc: 'Your profile indicates a strong likelihood of elevated blood sugar or undiagnosed diabetes. A clinical consultation with Dr. Prattay Ghosh and an Ambulatory Glucose Profile is strongly recommended.',
        action: 'Schedule Priority Diabetologist Consultation'
      };
    }
  };

  const getHba1cCategory = (val: number) => {
    if (val < 5.7) {
      return { label: 'Normal / Healthy Range', status: 'Optimal', color: 'text-emerald-600' };
    } else if (val <= 6.4) {
      return { label: 'Prediabetes Range', status: 'Action Needed', color: 'text-amber-600' };
    } else if (val <= 7.0) {
      return { label: 'Diabetic (Standard Target Control)', status: 'Controlled', color: 'text-blue-600' };
    } else if (val <= 8.5) {
      return { label: 'Diabetic (Sub-optimal Control)', status: 'Elevated Risk', color: 'text-orange-600' };
    } else {
      return { label: 'Diabetic (High Risk of Microvascular Damage)', status: 'Urgent Attention', color: 'text-rose-600' };
    }
  };

  const riskResult = getRiskLevel(totalScore);
  const hba1cCategory = getHba1cCategory(hba1cValue);

  const resetQuiz = () => {
    setAgeScore(0);
    setGenderScore(0);
    setActivityScore(0);
    setFamilyScore(0);
    setBmiScore(0);
    setSymptomScore(0);
    setQuizSubmitted(false);
  };

  return (
    <section className="py-16 bg-gradient-to-b from-slate-50 via-white to-slate-50 border-y border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-950 text-xs font-bold mb-3 border border-blue-200">
            <Activity className="w-3.5 h-3.5 text-amber-500" />
            Interactive Health Tools
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display text-slate-900 tracking-tight">
            Know Your Numbers: Free Diabetes Risk & HbA1c Evaluator
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Scientifically validated tools curated by Dr. Prattay Ghosh to assess insulin resistance risk and convert lab metrics instantly.
          </p>

          {/* Tool Switcher */}
          <div className="inline-flex p-1 bg-slate-200/80 rounded-xl mt-6 border border-slate-300">
            <button
              id="tool-tab-quiz"
              onClick={() => setActiveTool('quiz')}
              className={`px-5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                activeTool === 'quiz'
                  ? 'bg-white text-blue-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              5-Step Diabetes Risk Test
            </button>
            <button
              id="tool-tab-converter"
              onClick={() => setActiveTool('converter')}
              className={`px-5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                activeTool === 'converter'
                  ? 'bg-white text-blue-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              HbA1c to Average Sugar Converter
            </button>
          </div>
        </div>

        {/* Tab 1: Risk Assessment Quiz */}
        {activeTool === 'quiz' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-200">
            {!quizSubmitted ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Q1: Age */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      1. Your Age Group
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: 'Under 40', val: 0 },
                        { label: '40 – 49', val: 1 },
                        { label: '50+ years', val: 2 },
                      ].map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => setAgeScore(item.val)}
                          className={`py-2 px-2 text-xs font-semibold rounded-lg border text-center transition-all ${
                            ageScore === item.val
                              ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Q2: Body Build / BMI */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      2. Body Build & Abdominal Fat
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: 'Slim / Normal', val: 0 },
                        { label: 'Mild Belly Fat', val: 1 },
                        { label: 'Heavy / Overweight', val: 2 },
                      ].map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => setBmiScore(item.val)}
                          className={`py-2 px-2 text-xs font-semibold rounded-lg border text-center transition-all ${
                            bmiScore === item.val
                              ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Q3: Physical Activity */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      3. Weekly Physical Activity
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: '30+ min daily', val: 0 },
                        { label: '1-2 days/wk', val: 1 },
                        { label: 'Mostly Sedentary', val: 2 },
                      ].map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => setActivityScore(item.val)}
                          className={`py-2 px-2 text-xs font-semibold rounded-lg border text-center transition-all ${
                            activityScore === item.val
                              ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Q4: Family History */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      4. Family History of Diabetes
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: 'No History', val: 0 },
                        { label: '1 Parent/Sibling', val: 1 },
                        { label: 'Both Parents', val: 2 },
                      ].map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => setFamilyScore(item.val)}
                          className={`py-2 px-2 text-xs font-semibold rounded-lg border text-center transition-all ${
                            familyScore === item.val
                              ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Q5: Symptoms (Frequent Urination, Thirst, Fatigue) */}
                  <div className="md:col-span-2 p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      5. Noticeable Symptoms (Frequent night urination, excess thirst, foot burning, post-meal fatigue)
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { label: 'None / Normal', val: 0 },
                        { label: '1-2 Mild Symptoms', val: 1 },
                        { label: 'Multiple Noticeable Symptoms', val: 2 },
                      ].map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => setSymptomScore(item.val)}
                          className={`py-2.5 px-3 text-xs font-semibold rounded-lg border text-center transition-all ${
                            symptomScore === item.val
                              ? 'bg-blue-900 text-white border-blue-900 shadow-xs'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-blue-300'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Calculate Score CTA */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
                  <p className="text-xs text-slate-500 flex items-center gap-1.5">
                    <Info className="w-4 h-4 text-blue-800" />
                    Based on standardized ADA Indian metabolic phenotype parameters.
                  </p>
                  <button
                    id="calculate-risk-score-btn"
                    onClick={() => setQuizSubmitted(true)}
                    className="w-full sm:w-auto px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 border border-amber-600/30"
                  >
                    <span>Calculate My Risk Score</span>
                    <ArrowRight className="w-4 h-4 text-slate-950" />
                  </button>
                </div>
              </div>
            ) : (
              /* Quiz Result Display */
              <div className="space-y-6 animate-fadeIn">
                <div className={`p-6 rounded-2xl border ${riskResult.color}`}>
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Your Calculated Score: {totalScore} / 10</span>
                      <h3 className="text-2xl sm:text-3xl font-bold font-display mt-1">
                        {riskResult.level}
                      </h3>
                    </div>
                    <span className={`px-4 py-1.5 rounded-full text-white text-xs font-bold ${riskResult.badge}`}>
                      {riskResult.action}
                    </span>
                  </div>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-700">
                    {riskResult.desc}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-xs font-bold text-blue-900 block mb-1">Recommended Next Step</span>
                    <p className="text-xs text-slate-600">Get a fasting glucose and 3-month HbA1c test done at our Kolkata clinic lab.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-xs font-bold text-blue-900 block mb-1">Continuous Glucose Sensor</span>
                    <p className="text-xs text-slate-600">Consider a 14-day CGM sensor to detect hidden post-meal blood sugar surges.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <span className="text-xs font-bold text-blue-900 block mb-1">Bengali Diet Optimization</span>
                    <p className="text-xs text-slate-600">Adopt scientific food sequencing (fiber first, protein second, carbs last).</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-200">
                  <button
                    onClick={resetQuiz}
                    className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 py-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Retake Assessment</span>
                  </button>

                  <button
                    onClick={onNavigateToBooking}
                    className="w-full sm:w-auto px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 border border-amber-600/30"
                  >
                    <Calendar className="w-4 h-4 text-slate-950" />
                    <span>Book Dr. Prattay Ghosh Consultation</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: HbA1c to eAG Converter */}
        {activeTool === 'converter' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-200">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Select or Slide Your HbA1c Percentage (%):
                </label>
                
                <div className="flex items-center gap-4 mb-4">
                  <input
                    type="range"
                    min="5.0"
                    max="14.0"
                    step="0.1"
                    value={hba1cValue}
                    onChange={(e) => setHba1cValue(parseFloat(e.target.value))}
                    className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-900"
                  />
                  <div className="w-20 text-center px-3 py-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-950 font-extrabold text-lg">
                    {hba1cValue.toFixed(1)}%
                  </div>
                </div>

                {/* Quick Selection Buttons */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {[5.6, 6.2, 7.0, 8.5, 10.0, 11.5].map((val) => (
                    <button
                      key={val}
                      onClick={() => setHba1cValue(val)}
                      className={`px-3 py-1 text-xs font-semibold rounded-lg border transition-all ${
                        hba1cValue === val
                          ? 'bg-blue-900 text-white border-blue-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {val}%
                    </button>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-1.5">
                  <p className="font-bold text-slate-800">What is eAG (Estimated Average Glucose)?</p>
                  <p>
                    While HbA1c is reported as a percentage, eAG translates that value into the familiar <strong>mg/dL</strong> units you see on home glucometers.
                  </p>
                </div>
              </div>

              {/* Conversion Result Card */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-950 to-blue-950 text-white border border-blue-900 shadow-xl space-y-5">
                <div>
                  <span className="text-xs text-amber-400 uppercase tracking-widest font-bold">Estimated Average Blood Sugar (eAG)</span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-4xl sm:text-5xl font-extrabold font-display text-white">
                      {calculateEAG(hba1cValue)}
                    </span>
                    <span className="text-lg text-amber-400 font-semibold">mg/dL</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/10 backdrop-blur-xs border border-white/10">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-300">Clinical Interpretation</span>
                    <span className="text-xs font-bold text-amber-400">{hba1cCategory.status}</span>
                  </div>
                  <p className="text-sm font-bold text-white">
                    {hba1cCategory.label}
                  </p>
                </div>

                <button
                  onClick={onNavigateToBooking}
                  className="w-full py-3.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 border border-amber-600/30"
                >
                  <Calendar className="w-4 h-4 text-slate-950" />
                  <span>Consult Dr. Prattay Ghosh on Normalizing HbA1c</span>
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
