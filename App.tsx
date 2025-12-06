import React, { useState, useCallback } from 'react';
import { AppMode, GenerationStatus, Scenario, GeneratedImage } from './types';
import { PORTRAIT_SCENARIOS, TRAVEL_SCENARIOS } from './constants';
import { generateAIPhoto, fileToGenerativePart } from './services/geminiService';
import { Button, Card, FileUpload, Spinner, Input } from './components/UIComponents';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.HOME);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);
  const [customLocation, setCustomLocation] = useState<string>('');
  
  // New state for pagination
  const [travelPage, setTravelPage] = useState<number>(0);
  
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Constants for pagination
  const ITEMS_PER_PAGE = 4;

  // --- Handlers ---

  const handleModeSelect = (newMode: AppMode) => {
    setMode(newMode);
    // Reset state when changing main modes
    setSelectedFile(null);
    setSelectedScenario(null);
    setCustomLocation('');
    setStatus(GenerationStatus.IDLE);
    setResultImage(null);
    setErrorMessage(null);
    setTravelPage(0);
  };

  const handleGenerate = useCallback(async () => {
    if (!selectedFile) return;
    
    // Validate: Either a scenario is selected OR a custom location is entered
    if (!selectedScenario && !customLocation.trim()) return;

    setStatus(GenerationStatus.GENERATING);
    setErrorMessage(null);

    try {
      const base64Data = await fileToGenerativePart(selectedFile);
      const mimeType = selectedFile.type || 'image/jpeg';
      
      // Construct prompt: Use custom location text if provided, otherwise use selected scenario
      let promptText = '';
      if (customLocation.trim()) {
        promptText = `a travel photo at ${customLocation}. Background should vividly represent this location. The person is dressed appropriately for this environment. Photorealistic.`;
      } else if (selectedScenario) {
        promptText = selectedScenario.promptModifier;
      }

      const generatedImageUrl = await generateAIPhoto(base64Data, promptText, mimeType);
      
      setResultImage(generatedImageUrl);
      setStatus(GenerationStatus.SUCCESS);
    } catch (err: any) {
      console.error(err);
      setStatus(GenerationStatus.ERROR);
      setErrorMessage(err.message || "Failed to generate image. Please try again.");
    }
  }, [selectedFile, selectedScenario, customLocation]);

  const handleDownload = () => {
    if (resultImage) {
      const link = document.createElement('a');
      link.href = resultImage;
      link.download = `ai-photo-magic-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleBack = () => {
     if (status === GenerationStatus.SUCCESS || status === GenerationStatus.ERROR) {
       setStatus(GenerationStatus.IDLE);
       setResultImage(null);
     } else if (selectedScenario || customLocation) {
       setSelectedScenario(null);
       setCustomLocation('');
     } else if (selectedFile) {
       setSelectedFile(null);
     } else {
       setMode(AppMode.HOME);
     }
  };

  const handleChangeBatch = () => {
    const totalPages = Math.ceil(TRAVEL_SCENARIOS.length / ITEMS_PER_PAGE);
    setTravelPage((prev) => (prev + 1) % totalPages);
  };

  // --- Views ---

  const renderHome = () => (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 animate-fade-in">
      <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-pink-500 mb-6 text-center">
        AI Photo Magic
      </h1>
      <p className="text-lg text-slate-600 mb-12 text-center max-w-2xl">
        Transform your ordinary photos into extraordinary masterpieces using advanced AI. 
        Choose a studio portrait or a global travel adventure.
      </p>

      <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
        <Card 
          onClick={() => handleModeSelect(AppMode.PORTRAIT)}
          className="group hover:ring-2 hover:ring-indigo-500 transition-all p-6 flex flex-col items-center text-center h-full"
        >
          <div className="w-full h-48 bg-indigo-50 rounded-lg mb-4 overflow-hidden relative">
             {/* Placeholder for visual flair */}
             <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 to-white opacity-80" />
             <div className="absolute inset-0 flex items-center justify-center text-6xl">📸</div>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Portrait Studio</h2>
          <p className="text-slate-500">Professional headshots, wedding photos, and artistic styles.</p>
          <div className="mt-6">
            <span className="text-indigo-600 font-semibold group-hover:underline">Start Creating &rarr;</span>
          </div>
        </Card>

        <Card 
          onClick={() => handleModeSelect(AppMode.TRAVEL)}
          className="group hover:ring-2 hover:ring-pink-500 transition-all p-6 flex flex-col items-center text-center h-full"
        >
          <div className="w-full h-48 bg-pink-50 rounded-lg mb-4 overflow-hidden relative">
             <div className="absolute inset-0 bg-gradient-to-br from-pink-100 to-white opacity-80" />
             <div className="absolute inset-0 flex items-center justify-center text-6xl">✈️</div>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Global Travel</h2>
          <p className="text-slate-500">Teleport yourself to Paris, Tokyo, or New York instantly.</p>
          <div className="mt-6">
             <span className="text-pink-600 font-semibold group-hover:underline">Start Traveling &rarr;</span>
          </div>
        </Card>
      </div>
    </div>
  );

  const renderEditor = () => {
    // Determine scenarios to show based on mode and pagination
    let scenarios: Scenario[] = [];
    let showPagination = false;

    if (mode === AppMode.PORTRAIT) {
      scenarios = PORTRAIT_SCENARIOS;
    } else {
      showPagination = true;
      const start = travelPage * ITEMS_PER_PAGE;
      scenarios = TRAVEL_SCENARIOS.slice(start, start + ITEMS_PER_PAGE);
    }
    
    const modeColor = mode === AppMode.PORTRAIT ? 'text-indigo-600' : 'text-pink-600';

    return (
      <div className="max-w-5xl mx-auto w-full px-4 py-8 animate-fade-in">
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" onClick={handleBack}>&larr; Back</Button>
          <h2 className={`text-2xl font-bold ${modeColor}`}>
            {mode === AppMode.PORTRAIT ? 'AI Portrait Studio' : 'Global Travel Snaps'}
          </h2>
          <div className="w-16" /> {/* Spacer */}
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Column: Upload & Preview */}
          <div className="lg:col-span-4 space-y-6">
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
               <h3 className="font-semibold text-slate-800 mb-4">1. Upload Photo</h3>
               <FileUpload 
                 selectedFile={selectedFile} 
                 onFileSelect={setSelectedFile}
                 label={mode === AppMode.PORTRAIT ? "Upload Selfie" : "Upload Full Body Photo"}
               />
               <p className="text-xs text-slate-400 mt-2 text-center">
                 Supported: JPG, PNG, WEBP (Max 5MB)
               </p>
             </div>
          </div>

          {/* Right Column: Template Selection */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-full flex flex-col">
              <div className="flex justify-between items-center mb-4">
                 <h3 className="font-semibold text-slate-800">2. Choose Location</h3>
                 {showPagination && (
                    <Button 
                      variant="ghost" 
                      onClick={handleChangeBatch}
                      className="text-xs py-1 px-3 h-8 flex items-center gap-1 text-slate-500 hover:text-pink-600"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                      </svg>
                      Change Batch
                    </Button>
                 )}
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 gap-4 mb-4">
                {scenarios.map((scenario) => (
                  <div 
                    key={scenario.id}
                    onClick={() => {
                      setSelectedScenario(scenario);
                      setCustomLocation(''); // Clear custom input when selecting a preset
                    }}
                    className={`
                      cursor-pointer rounded-xl overflow-hidden border-2 transition-all relative group h-48 flex flex-col
                      ${selectedScenario?.id === scenario.id 
                        ? (mode === AppMode.PORTRAIT ? 'border-indigo-500 ring-2 ring-indigo-200' : 'border-pink-500 ring-2 ring-pink-200')
                        : 'border-transparent hover:border-slate-300'}
                    `}
                  >
                    <div className="flex-1 bg-slate-100 relative overflow-hidden">
                      <img src={scenario.thumbnailUrl} alt={scenario.title} className="w-full h-full object-cover" />
                      {/* Overlay for description */}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-2 flex items-center justify-center text-center">
                        <span className="text-white text-xs">{scenario.description}</span>
                      </div>
                    </div>
                    <div className="p-2 bg-slate-50 text-center">
                      <p className={`text-sm font-medium ${selectedScenario?.id === scenario.id ? 'text-slate-900' : 'text-slate-600'}`}>
                        {scenario.title}
                      </p>
                    </div>
                    {/* Checkmark */}
                    {selectedScenario?.id === scenario.id && (
                       <div className={`absolute top-2 right-2 rounded-full p-1 text-white ${mode === AppMode.PORTRAIT ? 'bg-indigo-600' : 'bg-pink-600'}`}>
                         <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path d="M5 13l4 4L19 7" /></svg>
                       </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Custom Input Section */}
              {mode === AppMode.TRAVEL && (
                <div className="mb-6">
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                      <div className="w-full border-t border-slate-200"></div>
                    </div>
                    <div className="relative flex justify-center">
                      <span className="bg-white px-2 text-sm text-slate-500">Or type your own</span>
                    </div>
                  </div>
                  <div className="mt-3">
                    <Input 
                      placeholder="E.g. The Amazon Rainforest, A futuristic space station..." 
                      value={customLocation}
                      onChange={(e) => {
                        setCustomLocation(e.target.value);
                        if (e.target.value) setSelectedScenario(null); // Clear preset selection when typing
                      }}
                      className={customLocation ? "border-pink-500 ring-1 ring-pink-200" : ""}
                    />
                  </div>
                </div>
              )}

              <div className="mt-auto pt-6 border-t border-slate-100 flex justify-end items-center gap-4">
                 {status === GenerationStatus.GENERATING ? (
                   <div className="flex items-center gap-3 text-slate-500">
                     <Spinner />
                     <span>Painting your masterpiece...</span>
                   </div>
                 ) : (
                   <Button 
                     onClick={handleGenerate} 
                     disabled={!selectedFile || (!selectedScenario && !customLocation.trim())}
                     variant={mode === AppMode.PORTRAIT ? 'primary' : 'secondary'}
                     className="px-8 py-3 text-lg"
                   >
                     Generate Photo ✨
                   </Button>
                 )}
              </div>
              
              {errorMessage && (
                <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-lg text-sm border border-red-100">
                  {errorMessage}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderResult = () => (
    <div className="max-w-4xl mx-auto w-full px-4 py-8 animate-fade-in flex flex-col h-[90vh]">
      <div className="flex items-center justify-between mb-6">
        <Button variant="ghost" onClick={handleBack}>&larr; Create Another</Button>
        <Button variant="outline" onClick={handleDownload}>
           Download ⬇️
        </Button>
      </div>

      <div className="flex-1 bg-white rounded-2xl shadow-lg border border-slate-100 p-2 overflow-hidden flex items-center justify-center bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
        {resultImage ? (
           <img src={resultImage} alt="Generated result" className="max-w-full max-h-full rounded-lg shadow-md object-contain" />
        ) : (
          <div className="text-red-500">Error loading image</div>
        )}
      </div>

      <div className="mt-6 text-center">
         <p className="text-slate-500 text-sm">AI generated images may have artifacts.</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-indigo-100">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => handleModeSelect(AppMode.HOME)}
          >
            <div className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-pink-500 rounded-lg shadow-sm" />
            <span className="font-bold text-xl tracking-tight">AI Photo Magic</span>
          </div>
          {mode !== AppMode.HOME && (
             <div className="text-sm font-medium text-slate-500 hidden sm:block">
               {mode === AppMode.PORTRAIT ? 'Portrait Mode' : 'Travel Mode'}
             </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex flex-col">
        {mode === AppMode.HOME && renderHome()}
        {(mode !== AppMode.HOME && status === GenerationStatus.IDLE) && renderEditor()}
        {(mode !== AppMode.HOME && status === GenerationStatus.GENERATING) && renderEditor()} {/* Keep editor visible but locked/loading */}
        {status === GenerationStatus.SUCCESS && renderResult()}
        {status === GenerationStatus.ERROR && renderEditor()}
      </main>
    </div>
  );
};

export default App;