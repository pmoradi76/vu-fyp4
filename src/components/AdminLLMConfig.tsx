import { GraduationCap, ArrowLeft, Save, CheckCircle, Key, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

interface AdminLLMConfigProps {
  onBack: () => void;
}

export function AdminLLMConfig({ onBack }: AdminLLMConfigProps) {
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success'>('idle');
  const [showApiKey, setShowApiKey] = useState(false);
  
  const [config, setConfig] = useState({
    provider: 'openai',
    model: 'gpt-4',
    temperature: 0.7,
    maxTokens: 1500,
    topP: 0.9,
    apiKey: 'sk-proj-abc123def456...',
  });

  const handleSave = () => {
    setSaveStatus('saving');
    setTimeout(() => {
      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 1000);
  };

  const models = {
    'openai': [
      'gpt-4-turbo',
      'gpt-4',
      'gpt-3.5-turbo',
      'gpt-4o'
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900">LLM Configuration</h1>
              <p className="text-sm text-gray-600">Victoria University - Admin</p>
            </div>
          </div>
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-8">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Key className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h2 className="text-gray-900">Configure AI Model</h2>
              <p className="text-sm text-gray-600">Set up the LLM provider and model parameters</p>
            </div>
          </div>

          <div className="space-y-6">
            {/* Provider Selection */}
            <div>
              <label className="text-sm text-gray-700 mb-2 block">LLM Provider</label>
              <div className="grid grid-cols-3 gap-3">
                {(['openai'] as const).map((provider) => (
                  <button
                    key={provider}
                    onClick={() => setConfig({ ...config, provider, model: models[provider][0] })}
                    className={`px-4 py-3 rounded-lg border-2 transition-all ${
                      config.provider === provider
                        ? 'border-orange-600 bg-orange-50 text-orange-700'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <p className="text-sm capitalize">{provider.replace('-', ' ')}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Model Selection */}
            <div>
              <label htmlFor="model" className="text-sm text-gray-700 mb-2 block">
                Model
              </label>
              <select
                id="model"
                value={config.model}
                onChange={(e) => setConfig({ ...config, model: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                {models[config.provider].map((model) => (
                  <option key={model} value={model}>{model}</option>
                ))}
              </select>
              <p className="text-xs text-gray-600 mt-1">
                Select the AI model for generating feedback
              </p>
            </div>

            {/* API Key */}
            <div>
              <label htmlFor="apiKey" className="text-sm text-gray-700 mb-2 block">
                API Key
              </label>
              <div className="relative">
                <input
                  id="apiKey"
                  type={showApiKey ? "text" : "password"}
                  value={config.apiKey}
                  onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  onClick={() => setShowApiKey(!showApiKey)}
                >
                  {showApiKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Model Parameters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="maxTokens" className="text-sm text-gray-700 mb-2 block">
                  Max Tokens
                </label>
                <input
                  id="maxTokens"
                  type="number"
                  value={config.maxTokens}
                  onChange={(e) => setConfig({ ...config, maxTokens: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-600 mt-1">Maximum response length</p>
              </div>

              <div>
                <label htmlFor="temperature" className="text-sm text-gray-700 mb-2 block">
                  Temperature
                </label>
                <input
                  id="temperature"
                  type="number"
                  step="0.1"
                  min="0"
                  max="1"
                  value={config.temperature}
                  onChange={(e) => setConfig({ ...config, temperature: parseFloat(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-600 mt-1">Creativity level (0-1)</p>
              </div>

              <div>
                <label htmlFor="topP" className="text-sm text-gray-700 mb-2 block">
                  Top P
                </label>
                <input
                  id="topP"
                  type="number"
                  step="0.1"
                  min="0"
                  max="1"
                  value={config.topP}
                  onChange={(e) => setConfig({ ...config, topP: parseFloat(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-600 mt-1">Nucleus sampling probability</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                onClick={handleSave}
                disabled={saveStatus === 'saving'}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition-colors ${
                  saveStatus === 'success'
                    ? 'bg-green-600 text-white'
                    : saveStatus === 'saving'
                    ? 'bg-gray-400 text-white cursor-not-allowed'
                    : 'bg-orange-600 text-white hover:bg-orange-700'
                }`}
              >
                {saveStatus === 'saving' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : saveStatus === 'success' ? (
                  <>
                    <Save className="w-5 h-5" />
                    <span>Configuration Saved!</span>
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    <span>Save Configuration</span>
                  </>
                )}
              </button>
              <button
                onClick={onBack}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>

        {/* Current Configuration Summary */}
        <div className="mt-6 bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-gray-900 mb-4">Current Configuration Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gray-50 border border-gray-200 rounded p-3">
              <p className="text-xs text-gray-600 mb-1">Provider</p>
              <p className="text-sm text-gray-900 capitalize">{config.provider.replace('-', ' ')}</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded p-3">
              <p className="text-xs text-gray-600 mb-1">Model</p>
              <p className="text-sm text-gray-900">{config.model}</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded p-3">
              <p className="text-xs text-gray-600 mb-1">Max Tokens</p>
              <p className="text-sm text-gray-900">{config.maxTokens.toLocaleString()}</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded p-3">
              <p className="text-xs text-gray-600 mb-1">Temperature</p>
              <p className="text-sm text-gray-900">{config.temperature}</p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded p-3">
              <p className="text-xs text-gray-600 mb-1">Top P</p>
              <p className="text-sm text-gray-900">{config.topP}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}