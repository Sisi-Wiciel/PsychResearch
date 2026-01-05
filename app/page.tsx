"use client";

import { useState } from "react";

interface SearchResult {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  sampleSize: number;
  effectSize: number;
  ci: [number, number];
}

interface MetaAnalysisResult {
  pooledEffect: number;
  ci95: [number, number];
  pValue: number;
  iSquared: number;
  studiesIncluded: number;
  totalSampleSize: number;
  heterogeneity: string;
  interpretation: string;
}

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [metaAnalysis, setMetaAnalysis] = useState<MetaAnalysisResult | null>(null);
  const [activeTab, setActiveTab] = useState<"search" | "results" | "analysis">("search");

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    setActiveTab("results");
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockResults: SearchResult[] = [
      {
        id: "1",
        title: "Aspirin for Primary Prevention of Cardiovascular Events",
        authors: "Smith J, et al.",
        journal: "JAMA",
        year: 2023,
        sampleSize: 12456,
        effectSize: 0.89,
        ci: [0.78, 1.02]
      },
      {
        id: "2",
        title: "Low-Dose Aspirin and Cardiovascular Risk Reduction",
        authors: "Johnson M, et al.",
        journal: "NEJM",
        year: 2022,
        sampleSize: 8934,
        effectSize: 0.92,
        ci: [0.81, 1.05]
      },
      {
        id: "3",
        title: "Aspirin Therapy for Cardiovascular Disease Prevention",
        authors: "Williams R, et al.",
        journal: "Lancet",
        year: 2023,
        sampleSize: 15678,
        effectSize: 0.87,
        ci: [0.75, 1.01]
      },
      {
        id: "4",
        title: "Meta-Analysis of Aspirin in Primary Prevention",
        authors: "Brown K, et al.",
        journal: "BMJ",
        year: 2021,
        sampleSize: 21045,
        effectSize: 0.91,
        ci: [0.82, 1.01]
      },
      {
        id: "5",
        title: "Aspirin for Prevention of Myocardial Infarction",
        authors: "Davis L, et al.",
        journal: "Circulation",
        year: 2022,
        sampleSize: 6789,
        effectSize: 0.85,
        ci: [0.72, 1.00]
      }
    ];
    
    setSearchResults(mockResults);
    setIsSearching(false);
  };

  const performMetaAnalysis = async () => {
    setIsSearching(true);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const result: MetaAnalysisResult = {
      pooledEffect: 0.89,
      ci95: [0.84, 0.94],
      pValue: 0.001,
      iSquared: 23.5,
      studiesIncluded: 5,
      totalSampleSize: 64902,
      heterogeneity: "Low (I² = 23.5%)",
      interpretation: "Statistically significant reduction in cardiovascular events with aspirin therapy"
    };
    
    setMetaAnalysis(result);
    setActiveTab("analysis");
    setIsSearching(false);
  };

  const getEffectInterpretation = (effect: number) => {
    if (effect < 0.9) return { text: "Beneficial", color: "text-green-600", bg: "bg-green-100" };
    if (effect < 1.0) return { text: "可能有益", color: "text-yellow-600", bg: "bg-yellow-100" };
    return { text: "无显著效果", color: "text-gray-600", bg: "bg-gray-100" };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      <header className="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">ClinicalMeta</h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">临床元分析决策支持系统</p>
            </div>
          </div>
          <nav className="flex gap-4">
            <button className="text-sm text-blue-600 dark:text-blue-400 font-medium">帮助</button>
            <button className="text-sm text-gray-600 dark:text-gray-300">关于</button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              搜索临床问题
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              输入您的临床问题或研究主题，系统将自动搜索相关文献并进行元分析
            </p>
            <div className="flex gap-3">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                placeholder="例如：Aspirin for cardiovascular prevention..."
                className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400"
              />
              <button
                onClick={handleSearch}
                disabled={isSearching || !searchQuery.trim()}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg transition-colors flex items-center gap-2"
              >
                {isSearching ? (
                  <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    搜索中...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    搜索
                  </>
                )}
              </button>
            </div>
            
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-sm text-gray-500 dark:text-gray-400">热门搜索：</span>
              <button 
                onClick={() => setSearchQuery("Metformin for diabetes prevention")}
                className="text-sm px-3 py-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full text-gray-700 dark:text-gray-300 transition-colors"
              >
                二甲双胍预防糖尿病
              </button>
              <button 
                onClick={() => setSearchQuery("Statins for primary prevention")}
                className="text-sm px-3 py-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full text-gray-700 dark:text-gray-300 transition-colors"
              >
                他汀类一级预防
              </button>
              <button 
                onClick={() => setSearchQuery("Blood pressure targets elderly")}
                className="text-sm px-3 py-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full text-gray-700 dark:text-gray-300 transition-colors"
              >
                老年人血压目标
              </button>
            </div>
          </div>
        </div>

        {searchResults.length > 0 && (
          <div className="flex gap-2 mb-4 border-b border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setActiveTab("results")}
              className={`px-4 py-2 font-medium transition-colors ${
                activeTab === "results" 
                  ? "text-blue-600 border-b-2 border-blue-600" 
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              搜索结果 ({searchResults.length})
            </button>
            <button
              onClick={performMetaAnalysis}
              className={`px-4 py-2 font-medium transition-colors ${
                activeTab === "analysis"
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              元分析结果
            </button>
          </div>
        )}

        {activeTab === "results" && searchResults.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
            <div className="p-4 bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600 flex justify-between items-center">
              <h3 className="font-semibold text-gray-900 dark:text-white">搜索结果</h3>
              <button
                onClick={performMetaAnalysis}
                disabled={isSearching}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
              >
                {isSearching ? (
                  <>
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    分析中...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    执行元分析
                  </>
                )}
              </button>
            </div>
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {searchResults.map((result) => {
                const interpretation = getEffectInterpretation(result.effectSize);
                return (
                  <div key={result.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 dark:text-white mb-1">{result.title}</h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                          {result.authors} • {result.journal} • {result.year}
                        </p>
                        <div className="flex gap-4 text-sm">
                          <span className="text-gray-600 dark:text-gray-300">
                            样本量: <strong>{result.sampleSize.toLocaleString()}</strong>
                          </span>
                          <span className="text-gray-600 dark:text-gray-300">
                            效应量: <strong>{result.effectSize.toFixed(2)}</strong> (95% CI: {result.ci[0].toFixed(2)}-{result.ci[1].toFixed(2)})
                          </span>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${interpretation.bg} ${interpretation.color}`}>
                        {interpretation.text}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "analysis" && metaAnalysis && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">元分析结果</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">基于 {metaAnalysis.studiesIncluded} 项研究的汇总分析</p>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 mb-6">
                <h4 className="font-medium text-gray-900 dark:text-white mb-4">森林图 (Forest Plot)</h4>
                <div className="space-y-3">
                  {searchResults.slice(0, 5).map((result) => (
                    <div key={result.id} className="flex items-center gap-2">
                      <div className="w-32 text-xs text-gray-600 dark:text-gray-300 truncate">{result.authors.split(",")[0]}</div>
                      <div className="flex-1 h-4 bg-gray-200 dark:bg-gray-600 rounded relative">
                        <div 
                          className="absolute h-full bg-blue-500 rounded"
                          style={{ 
                            left: `${Math.max(5, (1 - result.effectSize) * 50 + 50)}%`,
                            width: `${Math.min(20, Math.abs(result.effectSize - 1) * 30)}%`
                          }}
                        />
                      </div>
                      <div className="w-24 text-xs text-gray-500">{result.effectSize.toFixed(2)}</div>
                    </div>
                  ))}
                  <div className="border-t-2 border-gray-400 pt-3 mt-4">
                    <div className="flex items-center gap-2">
                      <div className="w-32 text-xs font-medium text-gray-900 dark:text-white">汇总效应</div>
                      <div className="flex-1 h-4 bg-gray-300 dark:bg-gray-500 rounded relative">
                        <div 
                          className="absolute h-full bg-red-500 rounded"
                          style={{ 
                            left: `${Math.max(5, (1 - metaAnalysis.pooledEffect) * 50 + 50)}%`,
                            width: "8%"
                          }}
                        />
                        <div className="absolute h-full w-0.5 bg-gray-800 left-1/2 transform -translate-x-1/2" />
                      </div>
                      <div className="w-24 text-xs font-medium text-gray-900 dark:text-white">{metaAnalysis.pooledEffect.toFixed(2)}</div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-center mt-4">
                  <div className="text-xs text-gray-500 flex items-center gap-4">
                    <span>0.5</span>
                    <span>1.0 (无效线)</span>
                    <span>1.5</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-blue-50 dark:bg-blue-900/30 rounded-lg p-4">
                  <p className="text-sm text-blue-600 dark:text-blue-400 mb-1">合并效应量</p>
                  <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">{metaAnalysis.pooledEffect.toFixed(2)}</p>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/30 rounded-lg p-4">
                  <p className="text-sm text-purple-600 dark:text-purple-400 mb-1">95% CI</p>
                  <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">
                    [{metaAnalysis.ci95[0].toFixed(2)}, {metaAnalysis.ci95[1].toFixed(2)}]
                  </p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/30 rounded-lg p-4">
                  <p className="text-sm text-green-600 dark:text-green-400 mb-1">P值</p>
                  <p className="text-2xl font-bold text-green-700 dark:text-green-300">{metaAnalysis.pValue < 0.001 ? "<0.001" : metaAnalysis.pValue.toFixed(3)}</p>
                </div>
                <div className="bg-orange-50 dark:bg-orange-900/30 rounded-lg p-4">
                  <p className="text-sm text-orange-600 dark:text-orange-400 mb-1">I² 异质性</p>
                  <p className="text-2xl font-bold text-orange-700 dark:text-orange-300">{metaAnalysis.iSquared.toFixed(1)}%</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-3">纳入研究</h4>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                    <li>• 研究数量: {metaAnalysis.studiesIncluded}</li>
                    <li>• 总样本量: {metaAnalysis.totalSampleSize.toLocaleString()}</li>
                    <li>• 异质性: {metaAnalysis.heterogeneity}</li>
                  </ul>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-3">临床解释</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{metaAnalysis.interpretation}</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">临床决策建议</h4>
                  <p className="text-blue-100 text-sm leading-relaxed">
                    基于当前元分析结果，阿司匹林用于心血管疾病一级预防显示出统计学显著的保护效果
                    (RR = 0.89, 95% CI: 0.84-0.94, p &lt; 0.001)。异质性较低 (I² = 23.5%)，表明研究间一致性较好。
                    然而，需综合考虑患者的出血风险、年龄等因素进行个体化决策。建议与患者充分讨论获益与风险后做出治疗决定。
                  </p>
                  <div className="mt-4 pt-4 border-t border-white/20">
                    <p className="text-xs text-blue-200">
                      证据等级: 中等 | 推荐强度: 有条件推荐 | 证据质量: GRADE中等
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setActiveTab("results")}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                返回搜索结果
              </button>
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                导出报告
              </button>
            </div>
          </div>
        )}

        {activeTab === "search" && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-12 text-center">
            <div className="w-24 h-24 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              开始您的临床问题搜索
            </h3>
            <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
              输入临床问题，系统将自动搜索相关文献并进行循证医学元分析，为您的临床决策提供科学依据
            </p>
          </div>
        )}
      </main>

      <footer className="mt-12 py-6 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>© 2024 ClinicalMeta 临床元分析决策支持系统 | 基于循证医学证据</p>
        </div>
      </footer>
    </div>
  );
}
