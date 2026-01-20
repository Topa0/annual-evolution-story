import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { StepType, UserData } from './types';
import { STEPS, THEME_COLORS, SKILL_OPTIONS, CATALYST_OPTIONS, NOISE_TEXTURE } from './constants';
import Button from './components/Button';
import { TextInput, TextArea } from './components/Input';
import { generateEvolutionArt } from './services/geminiService';
import { 
  ArrowRight, 
  Check, 
  Upload, 
  Sparkles, 
  RefreshCcw, 
  ChevronLeft,
  Camera,
  Music
} from 'lucide-react';

const App: React.FC = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [userData, setUserData] = useState<UserData>({
    themeColor: '',
    skills: [],
    catalyst: '',
    messageToSelf: '',
    keywords: '',
    momentDescription: '',
    momentImage: null,
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const currentStep = STEPS[currentStepIndex];

  const handleNext = () => {
    if (currentStepIndex < STEPS.length - 1) {
      setDirection(1);
      setCurrentStepIndex(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStepIndex > 0) {
      setDirection(-1);
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const updateData = (key: keyof UserData, value: any) => {
    setUserData(prev => ({ ...prev, [key]: value }));
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const img = await generateEvolutionArt(userData);
      setGeneratedImage(img);
    } catch (e) {
      setError("AI生成似乎遇到了一点小插曲，请重试。");
    } finally {
      setIsGenerating(false);
    }
  };

  // Step Renders
  const renderIntro = () => (
    <div className="flex flex-col items-center justify-center h-full text-center px-6">
      <div className="mb-8 p-4 border-2 border-vintage-gold/50 rounded-full animate-float">
         <Sparkles className="w-12 h-12 text-vintage-gold" />
      </div>
      <h1 className="text-4xl md:text-5xl font-serif font-bold text-vintage-paper mb-6 leading-tight">
        我的2025<br/><span className="text-vintage-gold">进化图谱</span>
      </h1>
      <p className="text-vintage-paper/80 font-serif text-lg leading-relaxed max-w-md mb-12">
        嘿，亲爱的伙伴！<br/>
        这份小小的‘进化图谱’，不是考核，<br/>
        而是帮你我一起，温柔地打捞那些<br/>
        可能被忙碌淹没的‘成长瞬间’。
      </p>
      <Button onClick={handleNext}>开始绘制轨迹 <ArrowRight className="ml-2 w-4 h-4" /></Button>
    </div>
  );

  const renderThemeColor = () => (
    <div className="flex flex-col h-full px-6 py-8">
      <h2 className="text-2xl font-serif font-bold text-vintage-paper mb-2">01. 年度成长主题色</h2>
      <p className="text-vintage-paper/60 font-serif text-sm mb-8">如果为你2025年的成长故事选一种主题色，它会是什么？</p>
      
      <div className="flex-1 overflow-y-auto no-scrollbar space-y-4 pb-20">
        {THEME_COLORS.map((option) => (
          <div 
            key={option.id}
            onClick={() => updateData('themeColor', option.id)}
            className={`p-4 rounded-xl border transition-all cursor-pointer flex items-center group
              ${userData.themeColor === option.id 
                ? 'bg-vintage-paper text-vintage-dark border-vintage-paper' 
                : 'bg-black/20 border-vintage-gold/30 text-vintage-paper hover:bg-black/30'}`}
          >
            <div 
              className="w-10 h-10 rounded-full mr-4 border border-white/20 shadow-inner flex-shrink-0" 
              style={{ backgroundColor: option.color }}
            />
            <div className="flex-1">
              <div className="font-bold text-lg">{option.label}</div>
              <div className={`text-sm ${userData.themeColor === option.id ? 'text-vintage-dark/70' : 'text-vintage-paper/60'}`}>
                {option.description}
              </div>
            </div>
            {userData.themeColor === option.id && <Check className="w-5 h-5 ml-2" />}
          </div>
        ))}
        
        {userData.themeColor === 'E' && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
             <TextInput 
                placeholder="自定义颜色名称" 
                value={userData.customThemeColor || ''}
                onChange={(e) => updateData('customThemeColor', e.target.value)}
                className="mb-3"
             />
             <TextArea 
                placeholder="为什么选择这个颜色？"
                value={userData.themeReason || ''}
                onChange={(e) => updateData('themeReason', e.target.value)}
             />
          </motion.div>
        )}
      </div>
    </div>
  );

  const renderSkills = () => {
    const toggleSkill = (id: string) => {
      const current = userData.skills;
      if (current.includes(id)) {
        updateData('skills', current.filter(s => s !== id));
      } else {
        updateData('skills', [...current, id]);
      }
    };

    return (
      <div className="flex flex-col h-full px-6 py-8">
        <h2 className="text-2xl font-serif font-bold text-vintage-paper mb-2">02. 技能进化方向</h2>
        <p className="text-vintage-paper/60 font-serif text-sm mb-8">今年，你感觉自己哪方面的“技能树”点亮了最惊喜的新枝？(可多选)</p>
        
        <div className="flex-1 overflow-y-auto no-scrollbar space-y-4 pb-20">
          {SKILL_OPTIONS.map((option) => (
            <div 
              key={option.id}
              onClick={() => toggleSkill(option.id)}
              className={`p-5 rounded-xl border transition-all cursor-pointer relative overflow-hidden
                ${userData.skills.includes(option.id)
                  ? 'bg-vintage-paper text-vintage-dark border-vintage-paper' 
                  : 'bg-black/20 border-vintage-gold/30 text-vintage-paper hover:bg-black/30'}`}
            >
              <div className="relative z-10">
                <div className="font-bold text-lg mb-1">{option.label}</div>
                <div className={`text-sm ${userData.skills.includes(option.id) ? 'text-vintage-dark/70' : 'text-vintage-paper/60'}`}>
                  {option.description}
                </div>
              </div>
              {userData.skills.includes(option.id) && (
                <div className="absolute top-0 right-0 p-3">
                  <Check className="w-5 h-5 text-vintage-dark" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderCatalyst = () => (
    <div className="flex flex-col h-full px-6 py-8">
      <h2 className="text-2xl font-serif font-bold text-vintage-paper mb-2">03. 年度成长催化剂</h2>
      <p className="text-vintage-paper/60 font-serif text-sm mb-8">是什么最能激发你的成长状态？</p>
      
      <div className="flex-1 overflow-y-auto no-scrollbar grid grid-cols-1 gap-4 content-start pb-20">
        {CATALYST_OPTIONS.map((option) => (
          <div 
            key={option.id}
            onClick={() => updateData('catalyst', option.id)}
            className={`p-6 rounded-xl border transition-all cursor-pointer text-center flex flex-col justify-center items-center aspect-[2/1]
              ${userData.catalyst === option.id 
                ? 'bg-vintage-paper text-vintage-dark border-vintage-paper shadow-lg scale-105' 
                : 'bg-black/20 border-vintage-gold/30 text-vintage-paper hover:bg-black/30'}`}
          >
            <div className="font-bold text-xl mb-2">{option.label}</div>
            <div className={`text-sm ${userData.catalyst === option.id ? 'text-vintage-dark/70' : 'text-vintage-paper/60'}`}>
              {option.description}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMessage = () => (
    <div className="flex flex-col h-full px-6 py-8">
      <h2 className="text-2xl font-serif font-bold text-vintage-dark mb-2">04. 对话与注脚</h2>
      <p className="text-vintage-dark/60 font-serif text-sm mb-8">穿越时空，与自己对话。</p>
      
      <div className="flex-1 overflow-y-auto no-scrollbar space-y-8 pb-20">
        <div className="bg-white/50 p-6 rounded-xl backdrop-blur-sm border border-vintage-brown/10">
          <label className="block text-vintage-dark font-bold font-serif mb-3">
            送给2025年1月1日的自己：
          </label>
          <TextArea 
            placeholder="别怕那个新项目，你会做得超乎想象！"
            value={userData.messageToSelf}
            onChange={(e) => updateData('messageToSelf', e.target.value)}
            className="bg-white/80 text-vintage-dark placeholder-vintage-dark/30 border-vintage-brown/20 focus:border-vintage-brown"
          />
        </div>

        <div className="bg-white/50 p-6 rounded-xl backdrop-blur-sm border border-vintage-brown/10">
          <label className="block text-vintage-dark font-bold font-serif mb-3">
            你的年度成长关键词 (1-3个)：
          </label>
          <TextInput 
            placeholder="示例：韧性、共创、破界"
            value={userData.keywords}
            onChange={(e) => updateData('keywords', e.target.value)}
            className="bg-white/80 text-vintage-dark placeholder-vintage-dark/30 border-vintage-brown/20 focus:border-vintage-brown"
          />
        </div>
      </div>
    </div>
  );

  const renderMoment = () => (
    <div className="flex flex-col h-full px-6 py-8">
      <h2 className="text-2xl font-serif font-bold text-vintage-paper mb-2">05. 难忘瞬间</h2>
      <p className="text-vintage-paper/60 font-serif text-sm mb-8">一张照片，一段描述，定格2025。</p>
      
      <div className="flex-1 overflow-y-auto no-scrollbar flex flex-col pb-20">
        <div className="relative group w-full aspect-square bg-black/20 border-2 border-dashed border-vintage-gold/40 rounded-2xl mb-6 flex items-center justify-center overflow-hidden">
          <input 
            type="file" 
            accept="image/*"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                updateData('momentImage', e.target.files[0]);
              }
            }}
          />
          {userData.momentImage ? (
            <img 
              src={URL.createObjectURL(userData.momentImage)} 
              alt="Moment" 
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-center p-4">
              <Camera className="w-12 h-12 text-vintage-gold/50 mx-auto mb-2" />
              <p className="text-vintage-paper/50 text-sm">点击上传照片</p>
            </div>
          )}
        </div>

        <TextArea 
          placeholder="描述这个瞬间..."
          value={userData.momentDescription}
          onChange={(e) => updateData('momentDescription', e.target.value)}
          label="瞬间描述"
        />
      </div>
    </div>
  );

  const renderResult = () => (
    <div className="flex flex-col h-full px-6 py-8">
      <h2 className="text-2xl font-serif font-bold text-vintage-paper mb-2 text-center">我的2025进化图谱</h2>
      <p className="text-vintage-paper/60 font-serif text-sm mb-6 text-center">致敬成长，星光熠熠</p>
      
      <div className="flex-1 overflow-y-auto no-scrollbar flex flex-col items-center">
        {generatedImage ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full bg-vintage-paper p-4 pb-12 rounded-lg shadow-2xl relative mb-8"
          >
            <div className="aspect-[3/4] w-full bg-black/10 overflow-hidden rounded mb-4">
               <img src={generatedImage} alt="AI Art" className="w-full h-full object-cover" />
            </div>
            <div className="text-center font-serif text-vintage-dark">
              <div className="text-xs uppercase tracking-widest opacity-60 mb-1">2025 Evolution Map</div>
              <div className="text-xl font-bold">{userData.keywords || "未命名"}</div>
              <div className="text-xs mt-2 italic opacity-80">Generated with Gemini</div>
            </div>
          </motion.div>
        ) : (
           <div className="w-full bg-white/10 p-6 rounded-xl border border-white/10 mb-8 backdrop-blur text-center">
              <div className="text-vintage-gold font-bold text-lg mb-2">准备好了吗？</div>
              <p className="text-vintage-paper/80 text-sm mb-4">AI将根据你的回答和照片，为你绘制一张独一无二的艺术图谱。</p>
              
              {userData.momentImage && (
                <div className="w-20 h-20 rounded-lg overflow-hidden mx-auto mb-4 border-2 border-vintage-gold/50">
                   <img src={URL.createObjectURL(userData.momentImage)} className="w-full h-full object-cover" />
                </div>
              )}
           </div>
        )}

        {error && (
          <div className="text-red-300 text-sm mb-4 bg-red-900/50 p-3 rounded">{error}</div>
        )}

        {!generatedImage && (
           <Button onClick={handleGenerate} isLoading={isGenerating} className="w-full max-w-xs shadow-vintage-gold/20 shadow-lg">
              <Sparkles className="w-5 h-5 mr-2" /> 生成我的进化图谱
           </Button>
        )}
        
        {generatedImage && (
           <Button onClick={() => window.location.reload()} variant="outline" className="w-full max-w-xs">
              <RefreshCcw className="w-4 h-4 mr-2" /> 再试一次
           </Button>
        )}
      </div>
    </div>
  );

  const getStepContent = (step: StepType) => {
    switch (step) {
      case StepType.INTRO: return renderIntro();
      case StepType.THEME_COLOR: return renderThemeColor();
      case StepType.SKILLS: return renderSkills();
      case StepType.CATALYST: return renderCatalyst();
      case StepType.MESSAGE: return renderMessage();
      case StepType.MOMENT: return renderMoment();
      case StepType.RESULT: return renderResult();
      default: return null;
    }
  };

  // Validation logic
  const isStepValid = () => {
    if (currentStep.id === StepType.INTRO) return true;
    if (currentStep.id === StepType.THEME_COLOR) return !!userData.themeColor;
    if (currentStep.id === StepType.SKILLS) return userData.skills.length > 0;
    if (currentStep.id === StepType.CATALYST) return !!userData.catalyst;
    if (currentStep.id === StepType.MESSAGE) return !!userData.messageToSelf && !!userData.keywords;
    if (currentStep.id === StepType.MOMENT) return !!userData.momentImage && !!userData.momentDescription;
    return true;
  };

  return (
    <div 
      className={`relative w-full h-[100dvh] transition-colors duration-700 overflow-hidden ${currentStep.bgStyle}`}
    >
      {/* Background Texture Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none mix-blend-overlay z-0" 
        style={{ 
          backgroundImage: NOISE_TEXTURE, 
          opacity: currentStep.textureOpacity 
        }} 
      />

      {/* Main Content Area */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentStepIndex}
          custom={direction}
          variants={{
            enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
            center: { x: 0, opacity: 1 },
            exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="absolute inset-0 z-10 flex flex-col"
        >
          {getStepContent(currentStep.id)}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls (Sticky Bottom) */}
      <div className="absolute bottom-6 left-0 right-0 z-20 px-6 flex justify-between items-center pointer-events-none">
        {currentStepIndex > 0 && currentStepIndex < STEPS.length - 1 && (
          <button 
            onClick={handleBack}
            className="pointer-events-auto bg-black/20 text-vintage-paper p-3 rounded-full backdrop-blur hover:bg-black/30 transition"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}
        
        {/* Spacer if no back button */}
        {currentStepIndex === 0 && <div />} 

        {currentStepIndex > 0 && currentStepIndex < STEPS.length - 1 && (
          <button 
            onClick={handleNext}
            disabled={!isStepValid()}
            className={`pointer-events-auto flex items-center px-6 py-3 rounded-full font-serif font-bold transition-all shadow-lg
              ${isStepValid() 
                ? 'bg-vintage-gold text-vintage-dark hover:bg-[#E5C070]' 
                : 'bg-gray-500/50 text-gray-300 cursor-not-allowed'}`}
          >
            下一步 <ArrowRight className="ml-2 w-4 h-4" />
          </button>
        )}
      </div>

      {/* Audio toggle hint (visual only) */}
      <div className="absolute top-4 right-4 z-20 opacity-50">
        <Music className="w-5 h-5 text-vintage-paper animate-pulse" />
      </div>
    </div>
  );
};

export default App;
